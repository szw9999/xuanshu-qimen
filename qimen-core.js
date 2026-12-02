(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.QimenCore = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const STEMS = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];
  const BRANCHES = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];
  const JIAZI = Array.from({ length: 60 }, (_, i) => STEMS[i % 10] + BRANCHES[i % 12]);
  const TERMS = ["冬至", "小寒", "大寒", "立春", "雨水", "惊蛰", "春分", "清明", "谷雨", "立夏", "小满", "芒种", "夏至", "小暑", "大暑", "立秋", "处暑", "白露", "秋分", "寒露", "霜降", "立冬", "小雪", "大雪"];
  const TERM_MONTH = [12, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12];
  const TERM_DAY = [21, 5, 20, 4, 19, 5, 20, 4, 20, 5, 21, 5, 21, 6, 22, 7, 23, 7, 23, 8, 23, 7, 22, 7];
  const JU_TABLE = [
    [1, 7, 4], [2, 8, 5], [3, 9, 6], [8, 5, 2], [9, 6, 3], [1, 7, 4],
    [3, 9, 6], [4, 1, 7], [5, 2, 8], [4, 1, 7], [5, 2, 8], [6, 3, 9],
    [9, 3, 6], [8, 2, 5], [7, 1, 4], [2, 5, 8], [1, 4, 7], [9, 3, 6],
    [7, 1, 4], [6, 9, 3], [5, 8, 2], [6, 9, 3], [5, 8, 2], [4, 7, 1]
  ];
  const RING = [1, 8, 3, 4, 9, 2, 7, 6];
  const INSTRUMENTS = ["戊", "己", "庚", "辛", "壬", "癸", "丁", "丙", "乙"];
  const GODS = ["值符", "螣蛇", "太阴", "六合", "白虎", "玄武", "九地", "九天"];
  const PALACE_INFO = {
    1: { name: "坎一宫", short: "坎", direction: "正北", element: "水", branches: ["子"] },
    2: { name: "坤二宫", short: "坤", direction: "西南", element: "土", branches: ["未", "申"] },
    3: { name: "震三宫", short: "震", direction: "正东", element: "木", branches: ["卯"] },
    4: { name: "巽四宫", short: "巽", direction: "东南", element: "木", branches: ["辰", "巳"] },
    5: { name: "中五宫", short: "中", direction: "中宫", element: "土", branches: [] },
    6: { name: "乾六宫", short: "乾", direction: "西北", element: "金", branches: ["戌", "亥"] },
    7: { name: "兑七宫", short: "兑", direction: "正西", element: "金", branches: ["酉"] },
    8: { name: "艮八宫", short: "艮", direction: "东北", element: "土", branches: ["丑", "寅"] },
    9: { name: "离九宫", short: "离", direction: "正南", element: "火", branches: ["午"] }
  };
  const STAR_INFO = {
    1: { name: "天蓬", element: "水", tone: "胆识、欲望，也主风险与暗中消耗" },
    2: { name: "天芮", element: "土", tone: "问题、病象与细节，宜检查修正" },
    3: { name: "天冲", element: "木", tone: "行动、冲刺与直率，忌操之过急" },
    4: { name: "天辅", element: "木", tone: "文教、贵人、策划与辅助" },
    6: { name: "天心", element: "金", tone: "谋略、管理、医药与专业判断" },
    7: { name: "天柱", element: "金", tone: "口舌、阻力与破坏，也主坚持" },
    8: { name: "天任", element: "土", tone: "担当、稳定、积累与执行" },
    9: { name: "天英", element: "火", tone: "名声、展示与急躁，宜防虚浮" }
  };
  const DOOR_INFO = {
    1: { name: "休门", element: "水", quality: 2, tone: "休养、人和、贵人，宜协调蓄势" },
    2: { name: "死门", element: "土", quality: -2, tone: "停滞、终结、旧事，不宜强行求快" },
    3: { name: "伤门", element: "木", quality: -1, tone: "竞争、损伤与变动，行动须留余地" },
    4: { name: "杜门", element: "木", quality: 0, tone: "闭塞、保密、技术，宜守不宜张扬" },
    6: { name: "开门", element: "金", quality: 2, tone: "开启、事业、公开与机会" },
    7: { name: "惊门", element: "金", quality: -2, tone: "惊扰、口舌、担忧，宜核实信息" },
    8: { name: "生门", element: "土", quality: 2, tone: "生机、财利、恢复与增长" },
    9: { name: "景门", element: "火", quality: 1, tone: "文书、展示、考试与名声，防表面化" }
  };
  const GOD_TONE = {
    "值符": "贵人、权威与主导，宜正道推进", "螣蛇": "缠绕、疑虑与虚惊，忌猜疑拖延",
    "太阴": "暗中助力、谋划与庇护", "六合": "合作、感情、中介与多方协调",
    "白虎": "压力、竞争与刚性冲突", "玄武": "隐情、欺瞒与遗失，务必核实",
    "九地": "稳定、守成与长期积累", "九天": "高远、出行、扩张与主动"
  };
  const STEM_ELEMENT = { 甲: "木", 乙: "木", 丙: "火", 丁: "火", 戊: "土", 己: "土", 庚: "金", 辛: "金", 壬: "水", 癸: "水" };
  const GENERATES = { 木: "火", 火: "土", 土: "金", 金: "水", 水: "木" };
  const CONTROLS = { 木: "土", 土: "水", 水: "火", 火: "金", 金: "木" };
  const OPPOSITE = { 1: 9, 9: 1, 2: 8, 8: 2, 3: 7, 7: 3, 4: 6, 6: 4 };
  const JI_XING = { 戊: 3, 己: 2, 庚: 8, 辛: 9, 壬: 4, 癸: 4 };
  const RU_MU = { 乙: 6, 丙: 6, 戊: 6, 丁: 8, 己: 8, 庚: 8, 辛: 4, 壬: 4, 癸: 2 };
  const COMBINATIONS = {
    "乙辛": "青龙逃走，主退让、离散，宜保全实力", "辛乙": "白虎猖狂，主冲突受制，忌硬碰硬",
    "丙庚": "荧入太白，主事情反复，宜守势察变", "庚丙": "太白入荧，主动来犯，防竞争与争执",
    "癸丁": "螣蛇夭矫，主文书口舌、虚惊纠缠", "丁癸": "朱雀投江，主信息受阻、文书失误",
    "庚癸": "大格，多主阻隔与变动", "庚壬": "移荡格，主流动不定，计划易改",
    "庚戊": "天乙伏宫，主贵人受制，不宜强攻", "戊庚": "值符飞宫，主人事转换、场所变动",
    "丙戊": "飞鸟跌穴，为常见吉格，利于谋为", "戊丙": "青龙返首，为常见吉格，多得助力",
    "丁乙": "玉女奇生，有人情与助力", "乙丁": "奇仪相佐，利文书与合作"
  };
  const TOPICS = {
    general: { label: "综合问事", entities: [["值使门", "doorValue", "事情的主要通道"]], advice: "先抓主要矛盾，按宫位提示调整节奏；重要事项仍应结合现实证据。" },
    career: { label: "事业工作", entities: [["开门", "door", "工作、职位与公开机会"], ["值符", "god", "领导、平台与关键贵人"]], advice: "重点看开门与日干的关系；门星受阻时，先补能力、流程或人际短板。" },
    wealth: { label: "求财经营", entities: [["生门", "door", "财利与增长空间"], ["戊", "stem", "资金、本钱与投入"]], advice: "生门虽吉也要防空亡、门迫；涉及投资须独立核算风险，不以术数代替决策。" },
    love: { label: "感情婚姻", entities: [["乙", "stem", "传统取象中的女方"], ["庚", "stem", "传统取象中的男方"], ["六合", "god", "关系、合作与婚约"]], advice: "兼看双方用神与六合；克战、玄武或螣蛇偏重时，宜坦诚沟通、核实事实。" },
    health: { label: "疾病健康", entities: [["天芮", "star", "传统取象中的病象"], ["天心", "star", "医生、诊疗与专业方案"], ["乙", "stem", "医药与调养"]], advice: "此页不构成医疗判断；身体不适请及时就医，检查、诊断与用药以专业医生为准。" },
    exam: { label: "考试文书", entities: [["景门", "door", "文章、试卷与表现"], ["丁", "stem", "文思、细节与文书"], ["天辅", "star", "学习、师长与辅导"]], advice: "重点落实复习和材料检查；景门受克或空亡时，尤其要防粗心与程序疏漏。" },
    travel: { label: "出行远行", entities: [["开门", "door", "道路与通行"], ["九天", "god", "远行、高处与扩张"]], advice: "结合日干看本人状态；惊门、白虎、玄武偏重时，应核对行程、天气和证件。" },
    lost: { label: "失物寻找", entities: [["玄武", "god", "隐匿、遗失与疑点"]], advice: "先按时干与相关用神宫位的五行、方位回忆排查；涉及财物或纠纷应保留证据。" }
  };

  function mod(n, m) { return ((n % m) + m) % m; }
  function pad(n) { return String(n).padStart(2, "0"); }
  function rad(deg) { return deg * Math.PI / 180; }
  function angleDiff(a, b) { return mod(a - b + 180, 360) - 180; }

  function parseDateTime(value) {
    if (value instanceof Date) {
      if (Number.isNaN(value.getTime())) throw new Error("日期时间无效");
      return value.getTime();
    }
    const match = /^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})$/.exec(String(value || ""));
    if (!match) throw new Error("请输入完整的日期和时间");
    const [, ys, ms, ds, hs, mins] = match;
    const y = Number(ys), m = Number(ms), d = Number(ds), h = Number(hs), min = Number(mins);
    if (y < 1900 || y > 2100 || m < 1 || m > 12 || h > 23 || min > 59) throw new Error("支持 1900—2100 年间的有效时间");
    const utc = Date.UTC(y, m - 1, d);
    const check = new Date(utc);
    if (check.getUTCMonth() !== m - 1 || check.getUTCDate() !== d) throw new Error("日期不存在，请重新选择");
    return Date.UTC(y, m - 1, d, h - 8, min);
  }

  function chinaParts(timestamp) {
    const d = new Date(timestamp + 8 * 3600000);
    return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(), hour: d.getUTCHours(), minute: d.getUTCMinutes() };
  }

  function solarLongitude(timestamp) {
    const jd = timestamp / 86400000 + 2440587.5;
    const t = (jd - 2451545) / 36525;
    const l0 = mod(280.46646 + 36000.76983 * t + 0.0003032 * t * t, 360);
    const m = 357.52911 + 35999.05029 * t - 0.0001537 * t * t;
    const c = (1.914602 - 0.004817 * t - 0.000014 * t * t) * Math.sin(rad(m))
      + (0.019993 - 0.000101 * t) * Math.sin(rad(2 * m)) + 0.000289 * Math.sin(rad(3 * m));
    const omega = 125.04 - 1934.136 * t;
    return mod(l0 + c - 0.00569 - 0.00478 * Math.sin(rad(omega)), 360);
  }

  function solarTermTime(year, index) {
    const target = mod(270 + index * 15, 360);
    const guess = Date.UTC(year, TERM_MONTH[index] - 1, TERM_DAY[index], -8);
    let a = guess - 5 * 86400000, b = guess + 5 * 86400000;
    let da = angleDiff(solarLongitude(a), target), db = angleDiff(solarLongitude(b), target);
    if (da > 0 || db < 0) throw new Error("节气计算区间异常");
    for (let i = 0; i < 42; i++) {
      const mid = (a + b) / 2;
      const dm = angleDiff(solarLongitude(mid), target);
      if (dm < 0) a = mid; else b = mid;
    }
    return Math.round((a + b) / 2);
  }

  function getSolarTerms(year) {
    return TERMS.map((name, index) => ({ name, index, time: solarTermTime(year, index) }));
  }

  function findTermContext(timestamp) {
    const { year } = chinaParts(timestamp);
    const all = [year - 1, year, year + 1].flatMap(getSolarTerms).sort((a, b) => a.time - b.time);
    let current = all[0], next = all[all.length - 1];
    for (let i = 0; i < all.length; i++) {
      if (all[i].time <= timestamp) current = all[i];
      if (all[i].time > timestamp) { next = all[i]; break; }
    }
    return { current, next, all };
  }

  function dayIndexAt(parts) {
    let date = Date.UTC(parts.year, parts.month - 1, parts.day);
    if (parts.hour >= 23) date += 86400000;
    return mod(Math.round((date - Date.UTC(2024, 0, 1)) / 86400000), 60);
  }

  function sexagenaryIndex(stem, branch) {
    for (let i = 0; i < 60; i++) if (i % 10 === stem && i % 12 === branch) return i;
    throw new Error("干支组合异常");
  }

  function formatTermTime(timestamp) {
    const p = chinaParts(timestamp);
    return `${p.year}-${pad(p.month)}-${pad(p.day)} ${pad(p.hour)}:${pad(p.minute)}`;
  }

  function rotateRing(origin, target) {
    return mod(RING.indexOf(target) - RING.indexOf(origin), 8);
  }

  function shiftedPalace(origin, shift) {
    return RING[mod(RING.indexOf(origin) + shift, 8)];
  }

  function createChart(value, topicKey, question) {
    const timestamp = parseDateTime(value);
    const parts = chinaParts(timestamp);
    const termContext = findTermContext(timestamp);
    const term = termContext.current;
    const dayIndex = dayIndexAt(parts);
    const dayStem = dayIndex % 10;
    const hourBranch = mod(Math.floor((parts.hour + 1) / 2), 12);
    const hourStem = mod(dayStem * 2 + hourBranch, 10);
    const hourIndex = sexagenaryIndex(hourStem, hourBranch);

    const liChun = solarTermTime(parts.year, 3);
    const ganzhiYear = timestamp < liChun ? parts.year - 1 : parts.year;
    const yearIndex = mod(ganzhiYear - 4, 60);
    const monthBranchByTerm = { 1: 1, 3: 2, 5: 3, 7: 4, 9: 5, 11: 6, 13: 7, 15: 8, 17: 9, 19: 10, 21: 11, 23: 0 };
    const monthTerm = termContext.all.filter(t => t.time <= timestamp && t.index % 2 === 1).pop();
    const monthBranch = monthBranchByTerm[monthTerm.index];
    const firstMonthStem = mod((yearIndex % 10 % 5) * 2 + 2, 10);
    const monthStem = mod(firstMonthStem + mod(monthBranch - 2, 12), 10);
    const monthIndex = sexagenaryIndex(monthStem, monthBranch);

    const yuanIndex = Math.floor((dayIndex % 15) / 5);
    const yuan = ["上元", "中元", "下元"][yuanIndex];
    const dun = term.index >= 11 ? "阴遁" : "阳遁";
    const ju = JU_TABLE[term.index][yuanIndex];
    const earth = {};
    for (let i = 0; i < 9; i++) {
      const step = dun === "阳遁" ? i : -i;
      const palace = mod(ju - 1 + step, 9) + 1;
      earth[palace] = INSTRUMENTS[i];
    }

    const palaces = {};
    for (let n = 1; n <= 9; n++) {
      palaces[n] = { number: n, ...PALACE_INFO[n], earthStem: earth[n], heavenStem: "", star: "", door: "", god: "", flags: [] };
    }
    const xunIndex = Math.floor(hourIndex / 10);
    const xunShou = JIAZI[hourIndex - hourIndex % 10];
    const xunInstrument = INSTRUMENTS[xunIndex];
    const earthPalaceOf = stem => Number(Object.keys(earth).find(p => earth[p] === stem));
    const starOriginRaw = earthPalaceOf(xunInstrument);
    const starOrigin = starOriginRaw === 5 ? 2 : starOriginRaw;
    const doorOrigin = starOrigin;
    const valueStar = STAR_INFO[starOrigin].name;
    const valueDoor = DOOR_INFO[doorOrigin].name;
    const hourStemForSearch = STEMS[hourStem] === "甲" ? xunInstrument : STEMS[hourStem];
    const starTargetRaw = earthPalaceOf(hourStemForSearch);
    const starTarget = starTargetRaw === 5 ? 2 : starTargetRaw;

    const starShift = rotateRing(starOrigin, starTarget);
    for (const origin of RING) {
      const target = shiftedPalace(origin, starShift);
      palaces[target].star = STAR_INFO[origin].name;
      palaces[target].starElement = STAR_INFO[origin].element;
      palaces[target].starTone = STAR_INFO[origin].tone;
      palaces[target].heavenStem = earth[origin];
      if (origin === 2) palaces[target].auxiliaryStar = "天禽";
    }

    const offsetInXun = hourIndex % 10;
    const doorTargetRaw = mod(doorOrigin - 1 + (dun === "阳遁" ? offsetInXun : -offsetInXun), 9) + 1;
    const doorTarget = doorTargetRaw === 5 ? 2 : doorTargetRaw;
    const doorShift = rotateRing(doorOrigin, doorTarget);
    for (const origin of RING) {
      const target = shiftedPalace(origin, doorShift);
      palaces[target].door = DOOR_INFO[origin].name;
      palaces[target].doorElement = DOOR_INFO[origin].element;
      palaces[target].doorTone = DOOR_INFO[origin].tone;
      palaces[target].doorQuality = DOOR_INFO[origin].quality;
    }

    for (let i = 0; i < 8; i++) {
      const target = RING[mod(RING.indexOf(starTarget) + (dun === "阳遁" ? i : -i), 8)];
      palaces[target].god = GODS[i];
      palaces[target].godTone = GOD_TONE[GODS[i]];
    }

    const emptyStart = BRANCHES.indexOf(xunShou[1]);
    const emptyBranches = [mod(emptyStart + 10, 12), mod(emptyStart + 11, 12)].map(i => BRANCHES[i]);
    const horseByHour = { 0: 2, 1: 11, 2: 8, 3: 5, 4: 2, 5: 11, 6: 8, 7: 5, 8: 2, 9: 11, 10: 8, 11: 5 };
    const horseBranch = BRANCHES[horseByHour[hourBranch]];

    for (const n of RING) {
      const p = palaces[n];
      p.isVoid = p.branches.some(b => emptyBranches.includes(b));
      p.isHorse = p.branches.includes(horseBranch);
      if (p.isVoid) p.flags.push("空亡");
      if (p.isHorse) p.flags.push("马星");
      if (p.door && CONTROLS[p.doorElement] === p.element) {
        p.doorPressure = true;
        p.flags.push("门迫");
      }
      if (JI_XING[p.heavenStem] === n) p.flags.push("击刑");
      if (RU_MU[p.heavenStem] === n) p.flags.push("入墓");
      const combination = COMBINATIONS[p.heavenStem + p.earthStem];
      if (combination) {
        p.combination = combination;
        p.flags.push("干格");
      }
    }
    const starFuyin = starTarget === starOrigin;
    const doorFuyin = doorTarget === doorOrigin;
    const starFanyin = OPPOSITE[starOrigin] === starTarget;
    const doorFanyin = OPPOSITE[doorOrigin] === doorTarget;
    if (starFuyin) palaces[starTarget].flags.push("星伏吟");
    if (doorFuyin) palaces[doorTarget].flags.push("门伏吟");
    if (starFanyin) palaces[starTarget].flags.push("星反吟");
    if (doorFanyin) palaces[doorTarget].flags.push("门反吟");

    const chart = {
      timestamp, input: formatTermTime(timestamp), parts,
      pillars: { year: JIAZI[yearIndex], month: JIAZI[monthIndex], day: JIAZI[dayIndex], hour: JIAZI[hourIndex] },
      dayIndex, hourIndex, dayStem: STEMS[dayStem], hourStem: STEMS[hourStem],
      term: term.name, termIndex: term.index, termTime: formatTermTime(term.time), nextTerm: termContext.next.name, nextTermTime: formatTermTime(termContext.next.time),
      yuan, yuanIndex, dun, ju, palaces, xunShou, xunInstrument, emptyBranches, horseBranch,
      valueStar, valueDoor, valueStarPalace: starTarget, valueDoorPalace: doorTarget,
      starFuyin, doorFuyin, starFanyin, doorFanyin,
      topicKey: TOPICS[topicKey] ? topicKey : "general", question: String(question || "").trim()
    };
    chart.analysis = analyze(chart);
    return chart;
  }

  function findEntity(chart, type, name) {
    if (type === "doorValue") { type = "door"; name = chart.valueDoor; }
    if (type === "stem" && name === "甲") {
      const p = chart.palaces[chart.valueStarPalace];
      return { palace: p.number, entity: "甲（看值符）", role: "", type: "stem" };
    }
    for (const n of RING) {
      const p = chart.palaces[n];
      const hit = (type === "stem" && (p.heavenStem === name || p.earthStem === name))
        || (type === "door" && p.door === name) || (type === "star" && (p.star === name || p.auxiliaryStar === name))
        || (type === "god" && p.god === name);
      if (hit) return { palace: n, entity: name, role: "", type };
    }
    if (type === "stem" && chart.palaces[5].earthStem === name) return { palace: 2, entity: `${name}（中宫寄坤）`, role: "", type };
    return null;
  }

  function relationText(chart, self, matter) {
    if (!self || !matter) return "以值符、值使和具体用神的落宫状态综合参看。";
    const a = chart.palaces[self.palace].element, b = chart.palaces[matter.palace].element;
    if (a === b) return `日干落${a}宫，时干亦落${b}宫，两宫比和：人与事的节奏较一致，但仍须看门、星、神是否配合。`;
    if (GENERATES[a] === b) return `日干宫${a}生时干宫${b}：我生事，多需自己投入时间、精力或资源，宜控制付出。`;
    if (GENERATES[b] === a) return `时干宫${b}生日干宫${a}：事来生我，外部条件相对有助力，可顺势推进。`;
    if (CONTROLS[a] === b) return `日干宫${a}克时干宫${b}：我克事，有掌控空间，但成事更依赖主动与执行力。`;
    return `时干宫${b}克日干宫${a}：事来克我，现实阻力或约束较明显，不宜只凭意愿硬推。`;
  }

  function analyze(chart) {
    const topic = TOPICS[chart.topicKey];
    const self = findEntity(chart, "stem", chart.dayStem);
    const matter = findEntity(chart, "stem", chart.hourStem);
    const entities = [
      { ...self, entity: `日干 ${chart.dayStem}`, role: "问事人、自身状态" },
      { ...matter, entity: `时干 ${chart.hourStem}`, role: "所问之事、事体发展趋势" }
    ];
    for (const [name, type, role] of topic.entities) {
      const found = findEntity(chart, type, name);
      if (found) entities.push({ ...found, entity: type === "doorValue" ? `${name} ${chart.valueDoor}` : name, role });
    }
    const unique = [];
    const seen = new Set();
    for (const e of entities) {
      if (!e || !e.palace) continue;
      const key = e.entity + e.role;
      if (!seen.has(key)) { seen.add(key); unique.push(e); }
    }

    let score = 0, usefulCount = 0;
    const details = unique.map(e => {
      const p = chart.palaces[e.palace];
      let localScore = p.doorQuality || 0;
      if (["天心", "天任", "天辅", "天冲"].includes(p.star)) localScore += 1;
      if (["天蓬", "天芮", "天柱"].includes(p.star)) localScore -= 1;
      if (["值符", "太阴", "六合", "九地", "九天"].includes(p.god)) localScore += 1;
      if (["螣蛇", "白虎", "玄武"].includes(p.god)) localScore -= 1;
      if (p.isVoid) localScore -= 2;
      if (p.doorPressure) localScore -= 1;
      if (p.flags.includes("击刑") || p.flags.includes("入墓")) localScore -= 1;
      if (!e.entity.startsWith("日干") && !e.entity.startsWith("时干")) { score += localScore; usefulCount++; }
      const state = p.flags.length ? `，见${p.flags.join("、")}` : "";
      return {
        ...e,
        text: `${e.entity}主${e.role}，落${p.name}（${p.direction}），临${p.star}${p.auxiliaryStar ? "·" + p.auxiliaryStar : ""}、${p.door}、${p.god}，天盘${p.heavenStem}、地盘${p.earthStem}${state}。`,
        interpretation: `${p.doorTone}；${p.starTone}；${p.godTone}。`,
        palace: p
      };
    });
    const average = usefulCount ? score / usefulCount : 0;
    const tendency = average >= 1.5 ? "偏顺，仍须落实" : average >= 0 ? "有机会，重在经营" : "阻力偏重，宜缓图";
    const globalNotes = [];
    if (chart.starFuyin || chart.doorFuyin) globalNotes.push("盘见伏吟，多主迟滞、重复或维持原状，不宜只求速度。");
    if (chart.starFanyin || chart.doorFanyin) globalNotes.push("盘见反吟，多主变动、反复或方向调整，计划宜留备选。");
    if (details.some(d => d.palace.isVoid)) globalNotes.push(`本局旬空为${chart.emptyBranches.join("、")}；相关用神落空时，多主事情未落实、信息不足或时机未到。`);
    if (details.some(d => d.palace.combination)) globalNotes.push(...details.filter(d => d.palace.combination).map(d => `${d.palace.name}：${d.palace.combination}。`));
    globalNotes.push(`马星在${chart.horseBranch}，可结合对应宫位观察变动、移动与应快之象。`);
    const relation = relationText(chart, self, matter);
    const summary = `${topic.label}：${tendency}。${relation}`;
    return { topic: topic.label, entities: details, relation, tendency, score: average, summary, notes: globalNotes, advice: topic.advice };
  }

  function toPlainText(chart) {
    const lines = [
      `【奇门遁甲断事参考】${chart.input}（东八区）`,
      `四柱：${chart.pillars.year}年 ${chart.pillars.month}月 ${chart.pillars.day}日 ${chart.pillars.hour}时`,
      `${chart.term}${chart.yuan}，${chart.dun}${chart.ju}局；旬首${chart.xunShou}（${chart.xunInstrument}），值符${chart.valueStar}落${chart.valueStarPalace}宫，值使${chart.valueDoor}落${chart.valueDoorPalace}宫。`,
      `旬空：${chart.emptyBranches.join("、")}；马星：${chart.horseBranch}。`
    ];
    if (chart.question) lines.push(`所问：${chart.question}`);
    lines.push("", chart.analysis.summary, "");
    chart.analysis.entities.forEach(e => lines.push(`◆ ${e.text}\n${e.interpretation}`));
    lines.push("", ...chart.analysis.notes.map(n => "• " + n), "", `建议：${chart.analysis.advice}`, "仅供传统术数文化学习与娱乐参考，不构成专业意见或确定性预测。");
    return lines.join("\n");
  }

  return { STEMS, BRANCHES, JIAZI, TERMS, RING, PALACE_INFO, TOPICS, parseDateTime, chinaParts, solarLongitude, solarTermTime, getSolarTerms, findTermContext, createChart, findEntity, toPlainText };
});
