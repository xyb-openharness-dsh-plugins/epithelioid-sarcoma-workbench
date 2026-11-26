/* 36 号 · 疾病概要数据（小皮宝 EpiPal · 上皮样肉瘤） */
(function (global) {
  'use strict';

  global.DISEASE_PRIMER = {
    title: '上皮样肉瘤（Epithelioid Sarcoma）',
    subtitle: '第 ② 层患者向解释 · 不构成诊断或治疗选择 · 具体方案请以肉瘤 MDT 与主诊医生评估为准',
    disclaimer: '本页仅用于帮助患者与照护者理解公开医学资料与就诊沟通背景；「选哪个方案 / 是否适合某项靶向或手术」固定出口：这一句需要问你的医生。',
    sections: [
      {
        id: 'definition',
        title: '定义',
        intro: '上皮样肉瘤（Epithelioid Sarcoma，ES，中国《第二批罕见病目录》第 24 号）是一种罕见软组织恶性肿瘤，特征性分子标志为 22q11.2 染色体上的 SMARCB1（INI1）基因缺失或免疫组化核表达缺失，导致 SWI/SNF 染色质重塑复合体功能丧失。',
        points: [
          '临床主要分为两型：远端经典型（多见于青年手、腕、前臂或足踝浅表组织，常表现为无痛性缓慢生长结节或经久不愈溃疡，初诊易被误认为腱鞘囊肿或慢性肉芽肿）与近端型（多见于骨盆、会阴、臀部或躯干深部软组织，细胞呈横纹肌样特征，侵袭性更强）。',
          '超过 90% 的上皮样肉瘤存在 INI1（SMARCB1）免疫组化核表达缺失，是病理确诊与鉴别诊断的关键线索，也促使表观遗传调控因子 EZH2 活性异常升高。',
          '本工作台仅记录已确认的病理免疫组化、手术切缘、影像与血象化验事实，不替代肉瘤专科团队的临床诊断。'
        ],
        sources: [
          {
            org: 'Orphanet',
            doc: 'Epithelioid sarcoma (ORPHA:293199)',
            version: '官方罕见病知识库条目',
            url: 'https://www.orpha.net/en/disease/detail/293199',
            entry: true,
            kind: 'hub',
            note: 'Orphanet 公开罕见病知识库条目'
          },
          {
            org: 'OMIM',
            doc: 'SMARCB1 / INI1 (#601607)',
            version: 'Online Mendelian Inheritance in Man',
            url: 'https://omim.org/entry/601607',
            entry: true,
            kind: 'hub',
            note: 'SMARCB1 基因与 SWI/SNF 通路公开数据库'
          }
        ]
      },
      {
        id: 'evidence',
        title: '医学资料规范和指南情况',
        intro: 'NCCN 与 ESMO 软组织肉瘤临床实践指南均对上皮样肉瘤的规范活检、广泛切除切缘、区域淋巴结评估及系统治疗监测提出明确建议。',
        points: [
          'NCCN 软组织肉瘤指南与 ESMO-EURACAN-GENTURIS 指南强调：怀疑软组织肉瘤时应先行规范穿刺/切取活检及 INI1 免疫组化，避免非计划「囊肿剥除」；若已行非计划切除，通常需评估二次广泛切除以争取 R0 阴性切缘。',
          '与其他软组织肉瘤相比，上皮样肉瘤具有较高的区域淋巴结转移与肺转移倾向，指南建议常规行区域淋巴结超声或前哨淋巴结活检（SLNB）评估，并定期复查胸部薄层 CT。',
          '中国《第二批罕见病目录》（2023 年公布）第 24 号正式纳入「上皮样肉瘤」，推动国内肉瘤多学科（MDT）规范化诊疗与靶向药物可及性。'
        ],
        sources: [
          {
            org: 'NCCN',
            doc: 'NCCN Clinical Practice Guidelines in Oncology: Soft Tissue Sarcoma',
            version: 'NCCN 官方指南入口',
            url: 'https://www.nccn.org/guidelines/guidelines-detail?category=1&id=1464',
            entry: true,
            kind: 'hub',
            note: 'NCCN 软组织肉瘤指南官方发布页'
          },
          {
            org: 'ESMO',
            doc: 'ESMO-EURACAN-GENTURIS Clinical Practice Guidelines: Soft tissue and visceral sarcomas',
            version: 'ESMO 官方指南入口',
            url: 'https://www.esmo.org/guidelines/guidelines-by-topic/sarcoma-and-gist',
            entry: true,
            kind: 'hub',
            note: '欧洲肿瘤内科学会肉瘤指南官方入口'
          }
        ]
      },
      {
        id: 'landscape',
        title: '目前治疗全景概要',
        ordering: {
          mode: 'source-order',
          sourceUrl: 'https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-tazemetostat-advanced-epithelioid-sarcoma',
          rationale: '按局限期局部控制（手术/放疗）、晚期系统治疗与靶向药物的公开指南顺序呈现，不作方案优劣排序'
        },
        intro: '上皮样肉瘤的治疗需根据分期、原发部位与切缘状态，在肉瘤 MDT 评估下采取「广泛切除 + 围手术期放疗 + 靶向/化疗系统管理」综合策略。',
        points: [
          '局限期局部控制：根治性广泛切除（争取 R0 阴性切缘）是核心基石，必要时结合术前或术后放疗降低局部复发风险，并同步评估区域淋巴结。',
          '靶向治疗（EZH2 抑制剂）：他泽司他（Tazemetostat，Tazverik，口服 800 mg 每日两次）已获 FDA 加速批准用于 ≥16 岁转移性或局部晚期不适合根治性切除的上皮样肉瘤患者；用药期间需规律监测血常规（Hb、ANC、PLT）及肝功能（ALT、AST、TBIL）。',
          '传统系统化疗：多柔比星单药或联合异环磷酰胺、吉西他滨联合多西他滨等方案仍用于部分进展期患者。以上全景仅列公开医学路径，不代表任何一项适合你，具体「是否适合某种手术或药物」，这一句需要问你的医生。'
        ],
        table: {
          head: ['临床阶段', '公开常见路径（不替代个体化医嘱）'],
          rows: [
            ['局限期 / 可切除', '规范活检 + 根治性广泛切除（R0 切缘）± 围手术期放疗 + 区域淋巴结评估'],
            ['局部晚期 / 转移性靶向', '口服 EZH2 抑制剂他泽司他（Tazemetostat，800 mg BID）及血象/肝酶监测'],
            ['系统化疗与随访', '蒽环类/异环磷酰胺/吉西他滨方案；定期胸部 CT 与区域淋巴结超声随访']
          ]
        },
        sources: [
          {
            org: 'FDA',
            doc: 'FDA approves tazemetostat for advanced epithelioid sarcoma',
            version: '2020-01 官方批准公告',
            url: 'https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-tazemetostat-advanced-epithelioid-sarcoma',
            entry: true,
            kind: 'hub',
            note: 'FDA 他泽司他获批上皮样肉瘤官方页面'
          }
        ]
      },
      {
        id: 'trend',
        title: '发展趋势',
        intro: '以下仅列已发表或已公开登记的客观临床研究与药物研发事实，不作疗效推荐或预后推断。',
        points: [
          '2020 年：Gounder 等人在《The Lancet Oncology》发表 II 期篮子研究（PMID 33035459），报道他泽司他（Tazemetostat）在 INI1/SMARCB1 缺失晚期上皮样肉瘤队列中的客观缓解与安全性数据。',
          '联合治疗探索：EZH2 抑制剂联合多柔比星（如 EZ-Dox III 期随机对照研究）以及联合免疫检查点抑制剂、新型表观遗传靶向药物的多中心试验正在持续推进。',
          '分子分型精细化：围绕 SWI/SNF 复合体合成致死靶点、循环肿瘤 DNA（ctDNA）动态监测微小残留病灶的研究正逐步开展。'
        ],
        sources: [
          {
            org: 'The Lancet Oncology / PubMed',
            doc: 'Tazemetostat in advanced epithelioid sarcoma with loss of INI1/SMARCB1: an international, open-label, phase 2 basket study (PMID 33035459)',
            version: '2020 · PMID 33035459',
            url: 'https://pubmed.ncbi.nlm.nih.gov/33035459/',
            original: true,
            kind: 'fulltext',
            note: 'PubMed 官方题录与摘要页'
          }
        ]
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
