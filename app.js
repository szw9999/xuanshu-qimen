(function () {
  "use strict";
  const $ = id => document.getElementById(id);
  const form = $("chart-form");
  const grid = $("palace-grid");
  const storageKey = "xuanshu.qimen.records.v1";
  let currentChart = null;
  let toastTimer = null;

  function nowInChina() {
    return new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 16);
  }

  function showToast(message) {
    const toast = $("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  function centerCell(chart) {
    return `<div class="palace-center" aria-label="中五宫，${chart.dun}${chart.ju}局">
      <div class="center-emblem"><span>中</span></div>
      <div class="center-ju">${chart.dun} · ${chart.ju} 局</div>
      <div class="center-term">${chart.term} ${chart.yuan}</div>
      <div class="center-stem">中宫地盘 ${chart.palaces[5].earthStem} · 旬首 ${chart.xunShou}</div>
    </div>`;
  }

  function palaceCell(p) {
    const flags = p.flags.map(f => `<span class="flag${["马星", "干格"].includes(f) ? " neutral" : ""}">${f}</span>`).join("");
    return `<article class="palace${p.isVoid ? " is-void" : ""}" aria-label="${p.name}，${p.god}，${p.star}，${p.door}，天盘${p.heavenStem}，地盘${p.earthStem}${p.flags.length ? "，" + p.flags.join("、") : ""}">
      <div class="palace-head"><span class="palace-position">${p.name}<br>${p.direction}</span><span class="god">${p.god}</span></div>
      <div class="palace-main">
        <div><div class="star">${p.star}${p.auxiliaryStar ? `<small> · ${p.auxiliaryStar}</small>` : ""}</div><div class="palace-foot"><span class="door">${p.door}</span><span class="earth-caption">${p.element}宫</span></div></div>
        <div class="stems"><span class="stem-pair heaven"><small>天盘</small><b>${p.heavenStem}</b></span><span class="stem-pair earth"><small>地盘</small><b>${p.earthStem}</b></span></div>
        ${p.combination ? `<p class="combination">${p.combination}</p>` : ""}
      </div>
      <div class="flags">${flags}</div>
    </article>`;
  }

  function renderChart(chart) {
    currentChart = chart;
    $("chart-meta").innerHTML = [
      `<span>公历 <strong>${chart.input}</strong></span>`,
      `<span>四柱 <strong>${chart.pillars.year} / ${chart.pillars.month} / ${chart.pillars.day} / ${chart.pillars.hour}</strong></span>`,
      `<span>节气 <strong>${chart.term}</strong>（${chart.termTime} 交节）</span>`,
      `<span>旬首 <strong>${chart.xunShou} · ${chart.xunInstrument}</strong></span>`,
      `<span>值符 <strong>${chart.valueStar} 落 ${chart.valueStarPalace} 宫</strong></span>`,
      `<span>值使 <strong>${chart.valueDoor} 落 ${chart.valueDoorPalace} 宫</strong></span>`,
      `<span>旬空 <strong>${chart.emptyBranches.join("、")}</strong> · 马星 <strong>${chart.horseBranch}</strong></span>`
    ].join("");

    const cells = { 5: centerCell(chart) };
    QimenCore.RING.forEach(n => { cells[n] = palaceCell(chart.palaces[n]); });
    grid.innerHTML = [4, 9, 2, 3, 5, 7, 8, 1, 6].map(n => cells[n]).join("");

    $("tendency").innerHTML = `${chart.analysis.tendency}<small>${chart.analysis.topic} · 综合用神落宫所得倾向</small>`;
    $("question-echo").textContent = chart.question ? `所问：${chart.question}` : "";
    $("relation").textContent = chart.analysis.relation;
    $("entity-list").innerHTML = chart.analysis.entities.map(e => `<section class="entity"><h3>${e.entity} · ${e.role}</h3><p>${e.text}</p><p class="entity-tone">${e.interpretation}</p></section>`).join("");
    $("global-notes").innerHTML = chart.analysis.notes.map(n => `<li>${n}</li>`).join("");
    $("advice").textContent = chart.analysis.advice;
    const result = $("result");
    result.classList.remove("reveal");
    void result.offsetWidth;
    result.classList.add("reveal");
  }

  function buildChart(event) {
    if (event) event.preventDefault();
    $("form-error").textContent = "";
    try {
      const chart = QimenCore.createChart($("datetime").value, $("topic").value, $("question").value);
      renderChart(chart);
    } catch (error) {
      $("form-error").textContent = error.message || "排盘失败，请检查输入。";
    }
  }

  function getRecords() {
    try {
      const records = JSON.parse(localStorage.getItem(storageKey) || "[]");
      return Array.isArray(records) ? records : [];
    } catch (_) { return []; }
  }

  function renderRecords() {
    const records = getRecords();
    $("history-count").textContent = `${records.length} 条记录 · 仅保存在当前浏览器`;
    $("history-list").innerHTML = "";
    if (!records.length) {
      const empty = document.createElement("p");
      empty.className = "history-empty";
      empty.textContent = "暂无留档。排盘后点击“保存此局”，可在此快速回看。";
      $("history-list").appendChild(empty);
      return;
    }
    records.forEach(record => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "history-item";
      const title = document.createElement("strong");
      title.textContent = `${record.input} · ${record.topicLabel}`;
      const question = document.createElement("span");
      question.textContent = record.question || `${record.dun}${record.ju}局 · ${record.pillars.day}日 ${record.pillars.hour}时`;
      button.append(title, question);
      button.addEventListener("click", () => {
        $("datetime").value = record.input;
        $("topic").value = record.topicKey;
        $("question").value = record.question || "";
        buildChart();
        $("chart-title").scrollIntoView({ behavior: "smooth", block: "start" });
      });
      $("history-list").appendChild(button);
    });
  }

  function saveCurrent() {
    if (!currentChart) return;
    const records = getRecords();
    const duplicate = records.some(r => r.input === currentChart.input && r.topicKey === currentChart.topicKey && r.question === currentChart.question);
    if (duplicate) { showToast("这局已经保存在本机"); return; }
    records.unshift({
      input: currentChart.input, topicKey: currentChart.topicKey, topicLabel: currentChart.analysis.topic,
      question: currentChart.question, dun: currentChart.dun, ju: currentChart.ju, pillars: currentChart.pillars
    });
    try {
      localStorage.setItem(storageKey, JSON.stringify(records.slice(0, 12)));
      renderRecords();
      showToast("已保存到当前浏览器");
    } catch (_) { showToast("浏览器未允许本机存储"); }
  }

  async function copyCurrent() {
    if (!currentChart) return;
    const text = QimenCore.toPlainText(currentChart);
    try {
      await navigator.clipboard.writeText(text);
      showToast("断语已复制");
    } catch (_) {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const success = document.execCommand("copy");
      area.remove();
      showToast(success ? "断语已复制" : "复制失败，请使用打印功能保存");
    }
  }

  form.addEventListener("submit", buildChart);
  $("now-button").addEventListener("click", () => { $("datetime").value = nowInChina(); buildChart(); });
  $("save-button").addEventListener("click", saveCurrent);
  $("copy-button").addEventListener("click", copyCurrent);
  $("print-button").addEventListener("click", () => window.print());
  $("datetime").value = nowInChina();
  renderRecords();
  buildChart();
})();
