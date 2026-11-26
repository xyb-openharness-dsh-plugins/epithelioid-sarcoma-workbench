/* 小皮宝（EpiPal）· 上皮样肉瘤工作台 · 唯一演示数据源（合成示例） */
(function (global) {
  'use strict';

  var APP_INFO = {
    slug: 'epithelioid-sarcoma',
    brandZh: '小皮宝',
    brandEn: 'EpiPal',
    title: '小皮宝 · 上皮样肉瘤工作台',
    version: '0.1.0',
    notice: '以下「合成示例」档案仅供界面演示，不代表真实病例；所有指标参考范围与研究对照均需肉瘤专科医生核对。'
  };

  var METRIC_GROUPS = [
    { key: 'hematology', title: '血常规安全监测（Hb / ANC / PLT）', order: 1, desc: '口服 Tazemetostat 或化疗期间常规监测骨髓抑制趋势' },
    { key: 'hepatic', title: '肝酶与胆红素监测（ALT / AST / TBIL）', order: 2, desc: '靶向与系统治疗期间肝脏代谢耐受性随访' },
    { key: 'burden', title: '影像靶病灶与 LDH 趋势', order: 3, desc: '胸部 CT 肺结节/靶病灶最大径（mm）与血清 LDH 变化' },
    { key: 'symptom', title: '局部症状与疼痛评分（离散节点）', order: 4, desc: '主观疼痛视觉模拟评分（0–10 分），仅画离散节点，不作连线插值' }
  ];

  var METRIC_DEFS = [
    { code: 'hb', title: '血红蛋白 Hb', unit: 'g/L', group: 'hematology', kind: 'numeric', refRange: '115–175' },
    { code: 'anc', title: '中性粒细胞 ANC', unit: '×10⁹/L', group: 'hematology', kind: 'numeric', refRange: '1.8–6.3' },
    { code: 'plt', title: '血小板计数 PLT', unit: '×10⁹/L', group: 'hematology', kind: 'numeric', refRange: '125–350' },
    { code: 'alt', title: '谷丙转氨酶 ALT', unit: 'U/L', group: 'hepatic', kind: 'numeric', refRange: '7–40' },
    { code: 'ast', title: '谷草转氨酶 AST', unit: 'U/L', group: 'hepatic', kind: 'numeric', refRange: '13–35' },
    { code: 'tbil', title: '总胆红素 TBIL', unit: 'μmol/L', group: 'hepatic', kind: 'numeric', refRange: '3.4–20.5' },
    { code: 'lesion_mm', title: '肺部/靶病灶最大径', unit: 'mm', group: 'burden', kind: 'numeric', refRange: '基线动态对照' },
    { code: 'ldh', title: '乳酸脱氢酶 LDH', unit: 'U/L', group: 'burden', kind: 'numeric', refRange: '120–250' },
    { code: 'pain_vas', title: '局部疼痛评分 VAS', unit: '分', group: 'symptom', kind: 'categorical', refRange: '0–10（越低越轻）' }
  ];

  var PROFILES = {
    'es-a': {
      profileKey: 'es-a',
      name: '林小远（合成示例 · 远端型术后 INI1 缺失确认期）',
      tag: '合成示例 · 切缘与分期评估期',
      is_demo: 1,
      createdOn: '2026-10-18',
      meta: {
        stageLabel: '26 岁 · 右手掌远端经典型非计划切除术后第 18 天（合成示例）',
        subtypeNote: '远端经典型（右手掌鱼际浅表结节，外院初诊按腱鞘囊肿局部切除，会诊病理确认 INI1 核表达缺失）',
        conditionNote: '上皮样肉瘤（远端经典型 · INI1/SMARCB1 缺失）',
        geneSymbol: 'SMARCB1 (INI1) 核表达缺失',
        genomicStatus: '免疫组化 INI1 (SMARCB1) 核表达完全缺失，22q11.2 FISH 确认杂合/纯合缺失',
        preferInterventional: true
      },
      actionPlan: [
        '携带原病理蜡块与会诊报告至肉瘤 MDT 门诊，评估二次广泛切除范围与 R0 切缘方案',
        '完成右腋窝/滑车上区域淋巴结超声及前哨淋巴结活检（SLNB）术前评估',
        '核对基线胸部薄层 CT 结果，确认肺部无明确转移结节'
      ],
      genetics: [
        { id: 'ga-1', date: '2026-10-12', gene: 'SMARCB1 (INI1)', variant: 'IHC 核表达缺失（肿瘤细胞阴性，内对照阳性）', zygosity: '22q11.2 缺失', acmg: '病理特征性缺失', pathway: 'SWI/SNF 染色质重塑复合体', status: '已确认', source: '示例肿瘤中心病理会诊' },
        { id: 'ga-2', date: '2026-10-16', gene: 'SMARCB1 FISH', variant: '22q11.2 探针信号缺失', zygosity: '双等位缺失', acmg: '已确认', pathway: 'EZH2 异常激活', status: '已确认', source: '示例分子病理实验室' }
      ],
      labs: [
        { id: 'la-1', code: 'hb', value: 136, unit: 'g/L', date: '2026-10-14', org: '示例肿瘤中心', method: '静脉血常规', refRange: '115–175', source: '术前基线' },
        { id: 'la-2', code: 'anc', value: 3.9, unit: '×10⁹/L', date: '2026-10-14', org: '示例肿瘤中心', method: '静脉血常规', refRange: '1.8–6.3', source: '术前基线' },
        { id: 'la-3', code: 'plt', value: 248, unit: '×10⁹/L', date: '2026-10-14', org: '示例肿瘤中心', method: '静脉血常规', refRange: '125–350', source: '术前基线' },
        { id: 'la-4', code: 'alt', value: 22, unit: 'U/L', date: '2026-10-14', org: '示例肿瘤中心', method: '生化全项', refRange: '7–40', source: '术前基线' },
        { id: 'la-5', code: 'ast', value: 20, unit: 'U/L', date: '2026-10-14', org: '示例肿瘤中心', method: '生化全项', refRange: '13–35', source: '术前基线' },
        { id: 'la-6', code: 'tbil', value: 11.4, unit: 'μmol/L', date: '2026-10-14', org: '示例肿瘤中心', method: '生化全项', refRange: '3.4–20.5', source: '术前基线' },
        { id: 'la-7', code: 'ldh', value: 182, unit: 'U/L', date: '2026-10-14', org: '示例肿瘤中心', method: '生化全项', refRange: '120–250', source: '术前基线' },
        { id: 'la-8', code: 'pain_vas', value: 2, unit: '分', date: '2026-10-17', org: '患者居家自评', method: 'VAS 疼痛评分', refRange: '0–10', source: '术后伤口恢复' }
      ],
      treatments: [
        { id: 'ta-1', kind: 'surgery', date: '2026-09-30', endDate: '2026-09-30', title: '右手掌结节局部切除术（外院非计划切除）', category: '手术记录', detail: '外院按良性肿物行局部剥除，术后切缘镜下阳性（R1），转诊肉瘤中心拟行二次扩大切除', status: '已完成', org: '外院骨科（已转诊）', adverseNote: '切口愈合良好，待二次广切' },
        { id: 'ta-2', kind: 'followup', date: '2026-10-15', endDate: '', title: '区域淋巴结超声与胸部薄层 CT 基线评估', category: '影像随访', detail: '右腋窝淋巴结未见明确肿大，胸部 CT 未见明确肺转移结节', status: '进行中', org: '示例肿瘤中心影像科', adverseNote: '建议每 3 个月复查' }
      ],
      questions: [
        { id: 'qa-1', date: '2026-10-18', text: '右手掌二次广泛切除后是否需要游离皮瓣修复？术前或术后是否需要辅助放疗？', status: '待问医生', is_private: false },
        { id: 'qa-2', date: '2026-10-18', text: '是否建议在二次广切同期行右腋窝前哨淋巴结活检（SLNB）？', status: '待问医生', is_private: false }
      ],
      hospitals: [
        { id: 'ha-1', name: '示例肿瘤中心（骨与软组织肉瘤科）', role: 'MDT 主诊中心', note: '已完成病理会诊与 INI1 复核' }
      ],
      reports: [
        { id: 'ra-1', title: '右手掌肿物病理会诊报告（INI1 缺失）', date: '2026-10-12', type: '病理报告', status: '已整理', source: '手工录入（合成示例）' }
      ],
      mind: [
        { id: 'ma-1', kind: 'burden', role: '患者本人', date: '2026-10-16', text: '原本以为只是手掌小囊肿，突然变成罕见肉瘤要做二次扩切，很担心右手以后抓握功能受影响。', impact: '手部功能与手术焦虑', is_private: false }
      ],
      savedTrials: []
    },
    'es-b': {
      profileKey: 'es-b',
      name: '陈景行（合成示例 · 近端型 Tazemetostat 靶向随访期）',
      tag: '合成示例 · 靶向随访期',
      is_demo: 1,
      createdOn: '2026-04-10',
      meta: {
        stageLabel: '38 岁 · 近端型术后淋巴结与肺转移 Tazemetostat 治疗第 24 周（合成示例）',
        subtypeNote: '近端型（左臀部/骨盆深部原发，横纹肌样特征，INI1 核表达缺失；术后 11 个月出现腹股沟淋巴结及双肺微小结节转移）',
        conditionNote: '上皮样肉瘤（近端型 · 转移期 · INI1/SMARCB1 缺失）',
        geneSymbol: 'SMARCB1 (INI1) 纯合缺失',
        genomicStatus: '已确认 SMARCB1 双等位基因缺失（NGS + IHC INI1 核表达缺失）',
        preferInterventional: true
      },
      actionPlan: [
        '第 24 周复查血常规（Hb、ANC、PLT）与肝功能（ALT、AST、TBIL），核对他泽司他 800 mg BID 耐受性',
        '对比基线与第 24 周胸部 CT 肺结节最大径（由 24 mm 缩小至 15 mm）与左腹股沟淋巴结超声',
        '记录日常乏力与轻度恶心情况，就诊前携带近 6 次连续化验单'
      ],
      genetics: [
        { id: 'gb-1', date: '2026-04-12', gene: 'SMARCB1 (INI1)', variant: '外显子 1-9 纯合缺失 / IHC 核表达缺失', zygosity: '纯合缺失', acmg: '致病性缺失', pathway: 'SWI/SNF - EZH2 依赖', status: '已确认', source: '示例肉瘤中心分子病理科' }
      ],
      labs: [
        { id: 'lb-1', code: 'lesion_mm', value: 24.0, unit: 'mm', date: '2026-04-20', org: '示例肉瘤中心', method: '胸部薄层 CT', refRange: '基线对照', source: '治疗基线' },
        { id: 'lb-2', code: 'lesion_mm', value: 21.0, unit: 'mm', date: '2026-06-18', org: '示例肉瘤中心', method: '胸部薄层 CT', refRange: '基线对照', source: '8周评估' },
        { id: 'lb-3', code: 'lesion_mm', value: 17.5, unit: 'mm', date: '2026-08-15', org: '示例肉瘤中心', method: '胸部薄层 CT', refRange: '基线对照', source: '16周评估' },
        { id: 'lb-4', code: 'lesion_mm', value: 15.0, unit: 'mm', date: '2026-10-14', org: '示例肉瘤中心', method: '胸部薄层 CT', refRange: '基线对照', source: '24周评估' },

        { id: 'lb-5', code: 'hb', value: 128, unit: 'g/L', date: '2026-04-20', org: '示例肉瘤中心', method: '静脉血常规', refRange: '115–175', source: '基线' },
        { id: 'lb-6', code: 'hb', value: 118, unit: 'g/L', date: '2026-06-18', org: '示例肉瘤中心', method: '静脉血常规', refRange: '115–175', source: '8周' },
        { id: 'lb-7', code: 'hb', value: 114, unit: 'g/L', date: '2026-08-15', org: '示例肉瘤中心', method: '静脉血常规', refRange: '115–175', source: '16周' },
        { id: 'lb-8', code: 'hb', value: 119, unit: 'g/L', date: '2026-10-14', org: '示例肉瘤中心', method: '静脉血常规', refRange: '115–175', source: '24周' },

        { id: 'lb-9', code: 'anc', value: 4.2, unit: '×10⁹/L', date: '2026-04-20', org: '示例肉瘤中心', method: '静脉血常规', refRange: '1.8–6.3', source: '基线' },
        { id: 'lb-10', code: 'anc', value: 3.1, unit: '×10⁹/L', date: '2026-06-18', org: '示例肉瘤中心', method: '静脉血常规', refRange: '1.8–6.3', source: '8周' },
        { id: 'lb-11', code: 'anc', value: 2.6, unit: '×10⁹/L', date: '2026-08-15', org: '示例肉瘤中心', method: '静脉血常规', refRange: '1.8–6.3', source: '16周' },
        { id: 'lb-12', code: 'anc', value: 2.9, unit: '×10⁹/L', date: '2026-10-14', org: '示例肉瘤中心', method: '静脉血常规', refRange: '1.8–6.3', source: '24周' },

        { id: 'lb-13', code: 'plt', value: 224, unit: '×10⁹/L', date: '2026-04-20', org: '示例肉瘤中心', method: '静脉血常规', refRange: '125–350', source: '基线' },
        { id: 'lb-14', code: 'plt', value: 186, unit: '×10⁹/L', date: '2026-06-18', org: '示例肉瘤中心', method: '静脉血常规', refRange: '125–350', source: '8周' },
        { id: 'lb-15', code: 'plt', value: 172, unit: '×10⁹/L', date: '2026-08-15', org: '示例肉瘤中心', method: '静脉血常规', refRange: '125–350', source: '16周' },
        { id: 'lb-16', code: 'plt', value: 189, unit: '×10⁹/L', date: '2026-10-14', org: '示例肉瘤中心', method: '静脉血常规', refRange: '125–350', source: '24周' },

        { id: 'lb-17', code: 'alt', value: 26, unit: 'U/L', date: '2026-04-20', org: '示例肉瘤中心', method: '肝功能', refRange: '7–40', source: '基线' },
        { id: 'lb-18', code: 'alt', value: 38, unit: 'U/L', date: '2026-06-18', org: '示例肉瘤中心', method: '肝功能', refRange: '7–40', source: '8周' },
        { id: 'lb-19', code: 'alt', value: 44, unit: 'U/L', date: '2026-08-15', org: '示例肉瘤中心', method: '肝功能', refRange: '7–40', source: '16周' },
        { id: 'lb-20', code: 'alt', value: 31, unit: 'U/L', date: '2026-10-14', org: '示例肉瘤中心', method: '肝功能', refRange: '7–40', source: '24周' },

        { id: 'lb-21', code: 'ast', value: 24, unit: 'U/L', date: '2026-04-20', org: '示例肉瘤中心', method: '肝功能', refRange: '13–35', source: '基线' },
        { id: 'lb-22', code: 'ast', value: 33, unit: 'U/L', date: '2026-08-15', org: '示例肉瘤中心', method: '肝功能', refRange: '13–35', source: '16周' },
        { id: 'lb-23', code: 'ast', value: 28, unit: 'U/L', date: '2026-10-14', org: '示例肉瘤中心', method: '肝功能', refRange: '13–35', source: '24周' },

        { id: 'lb-24', code: 'tbil', value: 12.6, unit: 'μmol/L', date: '2026-04-20', org: '示例肉瘤中心', method: '肝功能', refRange: '3.4–20.5', source: '基线' },
        { id: 'lb-25', code: 'tbil', value: 14.2, unit: 'μmol/L', date: '2026-10-14', org: '示例肉瘤中心', method: '肝功能', refRange: '3.4–20.5', source: '24周' },

        { id: 'lb-26', code: 'ldh', value: 268, unit: 'U/L', date: '2026-04-20', org: '示例肉瘤中心', method: '生化全项', refRange: '120–250', source: '基线' },
        { id: 'lb-27', code: 'ldh', value: 214, unit: 'U/L', date: '2026-08-15', org: '示例肉瘤中心', method: '生化全项', refRange: '120–250', source: '16周' },
        { id: 'lb-28', code: 'ldh', value: 196, unit: 'U/L', date: '2026-10-14', org: '示例肉瘤中心', method: '生化全项', refRange: '120–250', source: '24周' },

        { id: 'lb-29', code: 'pain_vas', value: 4, unit: '分', date: '2026-04-20', org: '居家记录', method: 'VAS 疼痛评分', refRange: '0–10', source: '基线' },
        { id: 'lb-30', code: 'pain_vas', value: 2, unit: '分', date: '2026-10-14', org: '居家记录', method: 'VAS 疼痛评分', refRange: '0–10', source: '24周' }
      ],
      treatments: [
        { id: 'tb-1', kind: 'surgery', date: '2025-05-10', endDate: '2025-05-10', title: '左臀部深部肿瘤广泛切除术（R0 切缘）', category: '手术记录', detail: '近端型上皮样肉瘤广泛切除，病理切缘阴性（R0），术后辅以局部放疗 60 Gy', status: '已完成', org: '示例肉瘤中心骨软组织科', adverseNote: '局部皮肤轻度纤维化' },
        { id: 'tb-2', kind: 'targeted', date: '2026-04-22', endDate: '', title: 'Tazemetostat（他泽司他）800 mg 口服 BID', category: 'EZH2 靶向治疗', detail: 'INI1 缺失转移期启动口服 EZH2 抑制剂治疗，第 16 周 ALT 轻度升至 44 U/L，经保肝支持后回落至 31 U/L', status: '进行中', org: '示例肉瘤中心肿瘤内科', adverseNote: '轻度乏力、1 级转氨酶升高（已恢复）' },
        { id: 'tb-3', kind: 'followup', date: '2026-10-14', endDate: '', title: '第 24 周胸部 CT 与左腹股沟淋巴结超声复查', category: '影像随访', detail: '右肺下叶靶病灶由 24 mm 退缩至 15 mm，腹股沟淋巴结短径由 14 mm 缩至 9 mm', status: '已完成', org: '示例肉瘤中心影像科', adverseNote: '继续原剂量随访' }
      ],
      questions: [
        { id: 'qb-1', date: '2026-10-14', text: '目前胸部 CT 肺结节持续退缩，下一阶段是否仍维持每 8 周一次影像复查？', status: '待问医生', is_private: false },
        { id: 'qb-2', date: '2026-10-14', text: 'Hb 维持在 114–119 g/L 区间，是否需要补充铁剂或继续观察即可？', status: '待问医生', is_private: false }
      ],
      hospitals: [
        { id: 'hb-1', name: '示例肉瘤中心（软组织肿瘤内科 & 骨软外科）', role: '主诊与随访中心', note: '已纳入 MDT 长期随访档案' }
      ],
      reports: [
        { id: 'rb-1', title: '第 24 周胸部薄层 CT 与血象肝酶化验汇总', date: '2026-10-14', type: '影像/检验报告', status: '已整理', source: '手工录入（合成示例）' }
      ],
      mind: [
        { id: 'mb-1', kind: 'support', role: '照护者（配偶）', date: '2026-10-12', text: '每次复查 CT 前一周都很紧张，但看到肺结节从 24 mm 降到 15 mm、肝酶也稳住了，心里踏实很多。', impact: '照护情绪支持', is_private: false }
      ],
      savedTrials: []
    }
  };

  var FICTIONAL_TRIALS = [
    {
      trialKey: 'FICTIONAL-ES-01',
      fictional: true,
      title: '【虚构示例】INI1/SMARCB1 缺失晚期上皮样肉瘤 Tazemetostat 联合方案多中心研究',
      studyType: 'Interventional',
      phase: 'Phase 2',
      status: 'RECRUITING',
      country: 'China',
      sponsor: '示例肉瘤协作组（虚构）',
      registryNumbers: [],
      sourceUrl: '',
      note: '仅用于演示匹配卡片结构，不含真实临床登记号。'
    },
    {
      trialKey: 'FICTIONAL-ES-02',
      fictional: true,
      title: '【虚构示例】上皮样肉瘤广泛切除切缘（R0/R1）与区域淋巴结转移自然史观察队列',
      studyType: 'Observational',
      phase: 'N/A',
      status: 'RECRUITING',
      country: 'Global',
      sponsor: '示例罕见肿瘤登记网络（虚构）',
      registryNumbers: [],
      sourceUrl: '',
      note: '仅用于演示观察性研究对照差异，不含真实临床登记号。'
    }
  ];

  var SNAPSHOT_META = {
    snapshotDate: '2026-11-26',
    recordCount: 48,
    relevant: 21,
    channels: [
      { sourceId: 'ctv', state: 'SUCCESS' }
    ]
  };

  var REAL_SAMPLE_TRIALS = [];

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  global.DEMO_DATA = {
    APP_INFO: APP_INFO,
    METRIC_GROUPS: METRIC_GROUPS,
    METRIC_DEFS: METRIC_DEFS,
    PROFILES: PROFILES,
    FICTIONAL_TRIALS: FICTIONAL_TRIALS,
    REAL_SAMPLE_TRIALS: REAL_SAMPLE_TRIALS,
    SNAPSHOT_META: SNAPSHOT_META,
    clone: clone
  };
  global.EPIPAL_DEMO = global.DEMO_DATA;
})(typeof window !== 'undefined' ? window : globalThis);
