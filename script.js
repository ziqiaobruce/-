const ZODIAC_MAP = {
  aries: { name: "白羊座", trait: "行动力强，遇事直接，喜欢快速推进", career: "适合开创型、节奏快的领域" },
  taurus: { name: "金牛座", trait: "稳定务实，重视安全感和长期价值", career: "在财富管理、产品打磨上有耐力优势" },
  gemini: { name: "双子座", trait: "思维灵活，信息处理快，表达能力佳", career: "适合传播、策划、跨界沟通类岗位" },
  cancer: { name: "巨蟹座", trait: "情感细腻，责任意识强，重视关系经营", career: "在服务、教育、管理支持方向表现稳健" },
  leo: { name: "狮子座", trait: "自我驱动强，具有号召力和表现欲", career: "适合领导、品牌、公关等对外影响角色" },
  virgo: { name: "处女座", trait: "注重细节与逻辑，善于优化流程", career: "适合分析、质量、系统化工作场景" },
  libra: { name: "天秤座", trait: "协调力好，重公平与平衡，审美感突出", career: "在人际协同、设计、商务谈判中有优势" },
  scorpio: { name: "天蝎座", trait: "洞察力深，意志集中，擅长长期布局", career: "适合研究、战略、金融和深度项目" },
  sagittarius: { name: "射手座", trait: "视野开阔，追求成长，学习迁移能力强", career: "适合探索型、国际化或变化快的行业" },
  capricorn: { name: "摩羯座", trait: "目标导向，执行稳，擅长长期规划", career: "在管理、工程、组织建设方面易出成绩" },
  aquarius: { name: "水瓶座", trait: "独立创新，重理念，擅长非传统思考", career: "适合创新、科技、内容与新模式探索" },
  pisces: { name: "双鱼座", trait: "共情能力强，想象力丰富，感受敏锐", career: "适合创作、疗愈、用户洞察类方向" }
};

const DAY_PILLAR_MAP = {
  "甲子": "起点意识强，逢变局往往能先觉先行。",
  "乙丑": "做事沉稳，重积累，越到后期越见实力。",
  "丙寅": "个人气场外放，适合主动争取机会。",
  "丁卯": "思路细腻，擅长在关系与资源中达成平衡。",
  "戊辰": "抗压性强，具备整合复杂事务的能力。",
  "己巳": "反应敏捷，行动与判断往往同步推进。",
  "庚午": "决断力突出，擅长在竞争环境中突围。",
  "辛未": "原则性高，重细节，利于精密型工作。",
  "壬申": "学习与迁移能力强，适应变化速度快。",
  "癸酉": "审美和判断兼具，擅长优化和修正。",
  "甲戌": "有担当意识，做事讲结构和稳定性。",
  "乙亥": "思维柔韧，善于曲线达成目标。"
};

const STEMS = "甲乙丙丁戊己庚辛壬癸";
const BRANCHES = "子丑寅卯辰巳午未申酉戌亥";
const MBTI_TYPES = [
  "INTJ", "INTP", "ENTJ", "ENTP",
  "INFJ", "INFP", "ENFJ", "ENFP",
  "ISTJ", "ISFJ", "ESTJ", "ESFJ",
  "ISTP", "ISFP", "ESTP", "ESFP"
];

function generateDayPillars() {
  const pillars = [];
  for (let i = 0; i < 60; i += 1) {
    pillars.push(`${STEMS[i % 10]}${BRANCHES[i % 12]}`);
  }
  return pillars;
}

const DAY_PILLARS = generateDayPillars();

function normalizeMbti(raw) {
  return raw.trim().toUpperCase();
}

function isValidMbti(mbti) {
  return MBTI_TYPES.includes(mbti);
}

function isValidDayPillar(dayPillar) {
  return DAY_PILLARS.includes(dayPillar);
}

function mbtiTraits(mbti) {
  const [ei, sn, tf, jp] = mbti.split("");
  const words = [];
  words.push(ei === "E" ? "外向表达与资源连接能力较强" : "内在专注与深度思考能力较强");
  words.push(sn === "S" ? "偏向现实经验和可执行细节" : "偏向趋势洞察和抽象想象");
  words.push(tf === "T" ? "决策注重逻辑与标准" : "决策注重价值感与人际影响");
  words.push(jp === "J" ? "做事有计划、节奏可控" : "做事灵活、适应变化速度快");
  return words;
}

function calcScore(mbti, zodiacKey, dayPillar, gender) {
  const seed =
    mbti.charCodeAt(0) +
    mbti.charCodeAt(1) +
    mbti.charCodeAt(2) +
    mbti.charCodeAt(3) +
    zodiacKey.charCodeAt(0) +
    dayPillar.charCodeAt(0) +
    dayPillar.charCodeAt(1) +
    gender.charCodeAt(0);
  return {
    career: 65 + (seed % 31),
    wealth: 60 + ((seed * 3) % 36),
    relation: 58 + ((seed * 5) % 38),
    growth: 62 + ((seed * 7) % 34)
  };
}

function renderResult(formData) {
  const { gender, zodiac, mbti, dayPillar } = formData;
  const zodiacInfo = ZODIAC_MAP[zodiac];
  const dayText = DAY_PILLAR_MAP[dayPillar] || "你的日柱结构偏向中和，关键在于后天选择与节奏把控。";
  const scores = calcScore(mbti, zodiac, dayPillar, gender);
  const mbtiTraitList = mbtiTraits(mbti);
  const mbtiLines = mbtiTraitList.map((t) => `<li>${t}</li>`).join("");

  const genderText =
    gender === "male" ? "阳性能量表达较直接" : gender === "female" ? "阴性能量表达较细腻" : "性别表达更自由，优势在灵活切换角色";
  const corePattern = scores.growth >= 80 ? "高成长驱动型" : scores.career >= 80 ? "目标推进型" : scores.relation >= 80 ? "关系协同型" : "稳健进阶型";
  const careerAdvice =
    scores.career >= 85
      ? "你在关键节点有较强的主导能力，适合承担负责人或项目 owner 角色。建议主动拿结果导向的任务。"
      : scores.career >= 72
        ? "你的事业节奏偏稳步升级，适合在一个赛道持续累积专业壁垒。建议每季度做一次能力盘点。"
        : "你的事业运更依赖环境匹配，先找“适配团队+适配节奏”比盲目冲刺更重要。建议缩小目标，先稳后快。";
  const wealthAdvice =
    scores.wealth >= 85
      ? "财富倾向偏开源型，适合在主业外拓展第二增长点。注意控制高风险尝试比例。"
      : scores.wealth >= 72
        ? "财富倾向偏积累型，通过持续储蓄、稳健理财和技能增值更容易看到复利。"
        : "财富波动可能较明显，建议先建立 6-12 个月应急储备，再配置中低风险资产。";
  const relationAdvice =
    scores.relation >= 82
      ? "你在人际与亲密关系中具备较强连接能力，关键是建立边界，避免过度承担他人情绪。"
      : scores.relation >= 68
        ? "关系模式偏长期主义，重信任与兑现。建议保持稳定沟通频率，少用猜测代替确认。"
        : "关系维度更需要刻意经营，建议练习“需求表达 + 冲突复盘”，减少冷处理。";
  const riskWarning =
    mbti.includes("N") && mbti.endsWith("P")
      ? "你可能会在“灵感很多但收口不足”上消耗精力，建议建立每周固定复盘和交付清单。"
      : mbti.includes("S") && mbti.endsWith("J")
        ? "你可能在“过度追求确定性”时错过窗口期，建议为探索预留 10%-15% 的试错空间。"
        : "你的风险点主要在节奏失衡，建议保持“高强度输出后必有恢复”的循环。";

  const explainMbti = `MBTI（${mbti}）提供你的决策与行为底层结构：${mbtiTraitList.join("；")}。因此你在报告里会看到“节奏管理、决策方式、关系互动”的结论更偏向这一组特征。`;
  const explainZodiac = `星座（${zodiacInfo.name}）用于补充外显风格与职业偏好：${zodiacInfo.trait}，并对应“${zodiacInfo.career}”这一发展倾向。`;
  const explainDayPillar = `日柱（${dayPillar}）用于补充稳定的命理倾向：${dayText}。因此报告中的“长期走势、风险盲区”会参考这一维度。`;
  const explainGender =
    gender === "male"
      ? "性别（男）作为表达风格修正项，倾向把相同特质表现为更直接的行动和竞争表达。"
      : gender === "female"
        ? "性别（女）作为表达风格修正项，倾向把相同特质表现为更细腻的关系感知和节奏拿捏。"
        : "性别（其他/不设限）作为表达风格修正项，倾向在不同场景灵活切换表达方式。";

  return `
    <h2>你的综合画像</h2>
    <p><strong>核心气质：</strong>${zodiacInfo.trait}，结合 ${mbti} 的结构，呈现出“${genderText}”的行为风格。你整体更接近 <strong>${corePattern}</strong>，即在关键选择上倾向先建立内在判断，再决定行动方式。</p>
    <p><strong>八字日柱提示：</strong>${dayText}</p>
    <p><strong>天赋落点：</strong>${zodiacInfo.career}。当你把“天赋优势”放到长期场景中，成长速度通常明显高于短期冲刺型路线。</p>

    <h3>你的输入如何影响结论（可追溯说明）</h3>
    <ul>
      <li><strong>MBTI（约 40% 权重）：</strong>${explainMbti}</li>
      <li><strong>星座（约 30% 权重）：</strong>${explainZodiac}</li>
      <li><strong>八字日柱（约 25% 权重）：</strong>${explainDayPillar}</li>
      <li><strong>性别表达修正（约 5% 权重）：</strong>${explainGender}</li>
    </ul>
    <p>换句话说：你看到的结论不是随机文案，而是由“MBTI 定结构、星座定外显、日柱定长期倾向、性别定表达方式”叠加得出。</p>

    <h3>关键结论与证据链</h3>
    <ul>
      <li><strong>结论 1（行为模式）：</strong>${corePattern}。<br />证据：${mbti} 的决策结构 + ${zodiacInfo.name} 的外显风格 + ${dayPillar} 的节奏倾向。</li>
      <li><strong>结论 2（职业发展）：</strong>${careerAdvice}<br />证据：星座职业偏好“${zodiacInfo.career}”叠加事业评分 ${scores.career}。</li>
      <li><strong>结论 3（关系经营）：</strong>${relationAdvice}<br />证据：MBTI 人际处理维度 + 感情评分 ${scores.relation} + 日柱对稳定性的修正。</li>
      <li><strong>结论 4（财富策略）：</strong>${wealthAdvice}<br />证据：财富评分 ${scores.wealth} + 你的执行风格（${mbti}）对风险偏好的影响。</li>
    </ul>

    <h3>一、性格结构（MBTI 细化）</h3>
    <ul>${mbtiLines}</ul>
    <p>这意味着你在决策时通常会先看自己“最看重什么”，再去安排执行顺序。若能把目标拆解为月度里程碑，你的稳定产出会更突出。</p>

    <h3>二、关系与情感模式</h3>
    <p>${relationAdvice}</p>
    <p>你更适合“高质量、可持续”的关系经营方式：重承诺、重回应、重共识。关键不是讨好，而是边界清晰后的深度连接。</p>

    <h3>三、事业路径与发展节奏</h3>
    <p>${careerAdvice}</p>
    <p>适配你的职业关键词是：长期积累、可验证成果、阶段性复盘。每当你能把抽象能力转为可量化成绩，职业势能会显著提升。</p>

    <h3>四、财富风格与资源管理</h3>
    <p>${wealthAdvice}</p>
    <p>你的财务策略应遵循“先防守、再进攻”：先保证现金流安全，再去追求增量收益，这样整体波动更可控。</p>

    <h3>五、风险盲区与修正建议</h3>
    <p>${riskWarning}</p>
    <p>建议你给自己设置一个固定的“校准动作”：每周 30 分钟复盘目标、投入与结果，避免努力方向偏移。</p>

    <h3>六、未来 90 天行动清单</h3>
    <ul>
      <li>选一个最重要目标，拆解成 3 个可执行阶段并设置截止日期。</li>
      <li>建立“优势放大”任务：每周至少做 1 件最能体现你强项的事。</li>
      <li>关系上执行“及时表达 + 及时确认”，避免误解累积。</li>
      <li>财务上完成一次预算重排，确保储蓄与成长投入并行。</li>
    </ul>

    <h3>命数倾向评分（娱乐参考）</h3>
    <ul>
      <li>事业运：${scores.career} / 100</li>
      <li>财运：${scores.wealth} / 100</li>
      <li>感情运：${scores.relation} / 100</li>
      <li>成长运：${scores.growth} / 100</li>
    </ul>
    <p class="tip">提示：该分析属于性格与命理融合的轻量模型，适合做自我观察，不替代专业命理咨询。</p>
  `;
}

const form = document.getElementById("analyze-form");
const result = document.getElementById("result");
const mbtiSelect = document.getElementById("mbti");
const dayPillarSelect = document.getElementById("day-pillar");
const birthDatetimeInput = document.getElementById("birth-datetime");
const calcDayPillarBtn = document.getElementById("calc-day-pillar");
const calcHint = document.getElementById("calc-hint");

function fillSelectOptions() {
  MBTI_TYPES.forEach((type) => {
    const option = document.createElement("option");
    option.value = type;
    option.textContent = type;
    mbtiSelect.appendChild(option);
  });

  DAY_PILLARS.forEach((pillar) => {
    const option = document.createElement("option");
    option.value = pillar;
    option.textContent = pillar;
    dayPillarSelect.appendChild(option);
  });
}

fillSelectOptions();

function mod(n, m) {
  return ((n % m) + m) % m;
}

function parseDatetimeLocal(datetimeText) {
  if (!datetimeText) return null;
  const [datePart, timePart] = datetimeText.split("T");
  if (!datePart || !timePart) return null;
  const d = datePart.split("-").map(Number);
  const t = timePart.split(":").map(Number);
  if (d.length !== 3 || t.length < 2) return null;
  const [year, month, day] = d;
  const [hour, minute] = t;
  if (!year || !month || !day || Number.isNaN(hour) || Number.isNaN(minute)) return null;
  return { year, month, day, hour, minute };
}

function shiftToNextDay(year, month, day) {
  const temp = new Date(year, month - 1, day);
  temp.setDate(temp.getDate() + 1);
  return { year: temp.getFullYear(), month: temp.getMonth() + 1, day: temp.getDate() };
}

function getDayPillarByBirthday(datetimeText) {
  const parsed = parseDatetimeLocal(datetimeText);
  if (!parsed) return null;

  let { year, month, day, hour } = parsed;
  // Common Bazi convention: late Zi hour (23:00-23:59) counts as next day.
  if (hour >= 23) {
    const shifted = shiftToNextDay(year, month, day);
    year = shifted.year;
    month = shifted.month;
    day = shifted.day;
  }

  const targetUTC = Date.UTC(year, month - 1, day);
  // Commonly used reference: 1984-02-02 as a JiaZi day.
  const baseUTC = Date.UTC(1984, 1, 2);
  const dayDiff = Math.floor((targetUTC - baseUTC) / 86400000);
  const idx = mod(dayDiff, 60);
  return DAY_PILLARS[idx];
}

calcDayPillarBtn.addEventListener("click", () => {
  const birthday = birthDatetimeInput.value;
  const pillar = getDayPillarByBirthday(birthday);
  if (!pillar) {
    calcHint.textContent = "请先输入有效出生时间（公历，精确到时分）。";
    return;
  }

  dayPillarSelect.value = pillar;
  calcHint.textContent = `已计算：${birthday.replace("T", " ")} 对应日柱为 ${pillar}（可手动修改）。`;
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const gender = document.getElementById("gender").value;
  const zodiac = document.getElementById("zodiac").value;
  const mbti = normalizeMbti(document.getElementById("mbti").value);
  const dayPillar = document.getElementById("day-pillar").value;

  if (!ZODIAC_MAP[zodiac]) {
    alert("请选择有效星座。");
    return;
  }
  if (!isValidMbti(mbti)) {
    alert("请选择有效 MBTI 类型。");
    return;
  }
  if (!isValidDayPillar(dayPillar)) {
    alert("请选择有效八字日柱。");
    return;
  }

  result.innerHTML = renderResult({ gender, zodiac, mbti, dayPillar });
  result.classList.remove("hidden");
});
