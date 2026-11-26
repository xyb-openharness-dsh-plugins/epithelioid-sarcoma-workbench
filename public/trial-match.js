/* 35 号 · 临床试验展示层粗筛纯函数（小皮宝 EpiPal · 上皮样肉瘤）
 * 规则：
 * 1. 可被 Node new Function 直接加载（无 ESM import/export 语法）；
 * 2. 函数签名不接收靶点参数，仅从患者已确认档案字段与试验快照真实字段（title/studyType）对照；
 * 3. 待确认字段按 0 计（不送分），可对照项 < 2 不给百分数（返回 pct: null）；
 * 4. 证据链三态（match / mismatch / unknown），mismatch(✕) 与 unknown(?) 排在前面。
 */
(function (global) {
  'use strict';

  var ES_TITLE_RE = /(epithelioid sarcoma|tazemetostat|ezh2|smarcb1|ini1|swi\/snf|soft tissue sarcoma|上皮样肉瘤|他泽司他|软组织肉瘤)/i;
  var STRICT_ES_RE = /(epithelioid sarcoma|tazemetostat|smarcb1|ini1|上皮样肉瘤|他泽司他)/i;
  var INTERVENTIONAL_RE = /interventional|干预/i;
  var OBSERVATIONAL_RE = /observational|观察/i;

  function normText(v) {
    return String(v == null ? '' : v).trim();
  }

  function statusRank(s) {
    if (s === 'mismatch') return 0;
    if (s === 'unknown') return 1;
    return 2;
  }

  function matchTrial(profileFacts, trial) {
    var facts = profileFacts && typeof profileFacts === 'object' ? profileFacts : {};
    var title = normText(trial && trial.title);
    var studyType = normText(trial && trial.studyType);
    var evidence = [];

    // 1. 疾病/瘤种关联对照（读 title）
    var conditionNote = normText(facts.conditionNote);
    if (!conditionNote) {
      evidence.push({
        label: '疾病范围对照',
        status: 'unknown',
        patientValue: '档案未填写已确认病理描述（条目无法结构化）',
        requirement: title || '研究标题未标明',
        source: '档案基础字段 · 待确认'
      });
    } else if (STRICT_ES_RE.test(title) || (ES_TITLE_RE.test(title) && /上皮样肉瘤|epithelioid|INI1|SMARCB1/i.test(conditionNote))) {
      evidence.push({
        label: '疾病范围对照',
        status: 'match',
        patientValue: conditionNote,
        requirement: '标题命中上皮样肉瘤 / SMARCB1 / EZH2 研究范围',
        source: '已确认病理记录'
      });
    } else {
      evidence.push({
        label: '疾病范围对照',
        status: 'mismatch',
        patientValue: conditionNote,
        requirement: title ? ('标题「' + title.slice(0, 48) + '」未见上皮样肉瘤关键词') : '研究标题缺失',
        source: '已确认病理记录'
      });
    }

    // 2. 研究类型对照（读 studyType）
    var preferInterventional = facts.preferInterventional;
    if (preferInterventional === undefined || preferInterventional === null || !studyType) {
      evidence.push({
        label: '研究类型对照',
        status: 'unknown',
        patientValue: preferInterventional == null ? '未设定是否优先干预性研究' : String(preferInterventional),
        requirement: studyType || '研究类型字段缺失（条目无法结构化）',
        source: '患者偏好 / 快照 studyType'
      });
    } else if ((preferInterventional && INTERVENTIONAL_RE.test(studyType)) || (!preferInterventional && OBSERVATIONAL_RE.test(studyType))) {
      evidence.push({
        label: '研究类型对照',
        status: 'match',
        patientValue: preferInterventional ? '关注干预性治疗研究' : '关注观察性/随访研究',
        requirement: studyType,
        source: '快照 studyType'
      });
    } else {
      evidence.push({
        label: '研究类型对照',
        status: 'mismatch',
        patientValue: preferInterventional ? '关注干预性治疗研究' : '关注观察性/随访研究',
        requirement: studyType,
        source: '快照 studyType'
      });
    }

    // 3. INI1/SMARCB1 分子病理已确认状态对照
    var genomicStatus = normText(facts.genomicStatus);
    if (!genomicStatus) {
      evidence.push({
        label: 'INI1/SMARCB1 检测状态',
        status: 'unknown',
        patientValue: '待确认（尚未登记已确认 INI1/SMARCB1 报告）',
        requirement: '上皮样肉瘤试验常需明确的 INI1/SMARCB1 缺失病理证据',
        source: '病理与基因记录 · 待确认'
      });
    } else if (/已确认|缺失|SMARCB1|INI1|22q11\.2/i.test(genomicStatus)) {
      evidence.push({
        label: 'INI1/SMARCB1 检测状态',
        status: 'match',
        patientValue: genomicStatus,
        requirement: '已具备 INI1 / SMARCB1 分子病理记录（具体入排以研究方案为准）',
        source: '病理与基因记录'
      });
    } else {
      evidence.push({
        label: 'INI1/SMARCB1 检测状态',
        status: 'mismatch',
        patientValue: genomicStatus,
        requirement: '需明确 SMARCB1/INI1 病理依据',
        source: '病理与基因记录'
      });
    }

    var sorted = evidence.slice().sort(function (a, b) {
      return statusRank(a.status) - statusRank(b.status);
    });

    var comparable = 0;
    var matched = 0;
    var unknownCount = 0;
    for (var i = 0; i < sorted.length; i++) {
      if (sorted[i].status !== 'unknown') comparable++;
      else unknownCount++;
      if (sorted[i].status === 'match') matched++;
    }

    var pct = comparable < 2 ? null : Math.round((matched / comparable) * 100);
    var tier = 'insufficient';
    var tierLabel = '待补充';
    if (pct !== null) {
      if (pct >= 75) { tier = 'high'; tierLabel = '字段都对得上'; }
      else if (pct >= 50) { tier = 'medium'; tierLabel = '部分对得上'; }
      else { tier = 'low'; tierLabel = '仅少量对得上'; }
    }

    return {
      pct: pct,
      matched: matched,
      comparable: comparable,
      unknownCount: unknownCount,
      totalCriteria: sorted.length,
      tier: tier,
      tierLabel: tierLabel,
      denomText: matched + ' / ' + comparable + ' 项对得上 · ' + unknownCount + ' 项待确认',
      disclaimer: '不是入组资格：仅按已登记字段粗筛，未核对完整入排标准，需问你的医生并核对官方登记原文。',
      evidence: sorted
    };
  }

  global.TrialMatch = {
    matchTrial: matchTrial
  };
  global.EPIPAL_TRIAL_MATCH = global.TrialMatch;
})(typeof window !== 'undefined' ? window : globalThis);
