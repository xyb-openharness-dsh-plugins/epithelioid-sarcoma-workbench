# 项目规格说明书 v0.1（小皮宝 EpiPal）

状态：已自动签认（M1 阶段）。适用包：`@xyb-community/epithelioid-sarcoma-workbench`。

## 1. 设计目标与角色边界

- **目标用户**：上皮样肉瘤（Epithelioid Sarcoma，远端经典型 / 近端型）患者及照护者。
- **核心痛点**：初诊易被误作良性囊肿或慢性溃疡导致非计划切除、INI1/SMARCB1 免疫组化与 22q11.2 基因报告分散、广泛切除切缘（R0/R1）与区域淋巴结/胸部 CT 随访周期长易遗漏、他泽司他（Tazemetostat）口服期间血常规与肝酶监测记录零散、罕见肉瘤临床试验检索门槛高。
- **原则**：只整理患者与照护者掌握的客观事实，不自动下诊断、不替代肉瘤 MDT 决策、不做临床试验入排资格裁定。

## 2. 布局与信息架构

采用经典两栏工作台布局（`business-first`，默认业务区 65%）：
- **左侧固定导航栏（`.sidebar`）**：品牌标识「皮 · 小皮宝 EpiPal」、可点击切换/新建的档案卡片（`.profile.profile-btn`）、8 个带线性 SVG 图标的一级导航项（`.nav-btn`）、底部家族暖心标语与使用说明入口。
- **右侧工作区（`.work-area`）**：
  - 顶栏（`.topbar`）：面包屑、资料目录状态胶囊、设置、大字 `Aa` 切换、橙色「AI 对话」触发按钮、版本徽标、疾病概要 `?` 触发按钮。
  - 主视图区（`.main-shell`）：
    1. `dashboard`（今日看板）：当前档案关键概览、INI1 状态与最近影像/血象提醒、快速记一笔、待核对报告候选。
    2. `genetics`（病理与基因）：INI1 / SMARCB1（22q11.2）免疫组化核表达缺失记录、亚型（远端经典型 / 近端型）病理要素、广切切缘（R0/R1）与分子检测位点。
    3. `metrics`（指标与一图秀）：含 `<nav class="subnav" role="tablist">` 二级页签（趋势一图秀 / 3D 翻转指标卡 / 症状与随访记录），展示血红蛋白 Hb、中性粒细胞 ANC、血小板 PLT、ALT、AST、TBIL、目标病灶/肺结节最大径、LDH 等 8 项核心指标。
    4. `treatments`（治疗与随访）：采用 32 号折叠卡（`.fold-card`）记录广泛切除手术与切缘、辅助/新辅助放化疗、他泽司他（Tazemetostat）靶向用药周期与不良反应、区域淋巴结与胸部 CT 复查计划。
    5. `timeline`（病程时间线）：按时间倒序汇总病理活检、手术切缘、影像评估（胸部 CT / 淋巴结超声）、血象肝酶与用药调整事件。
    6. `trials`（临床研究）：本地 SQLite 临床研究检索、关键词快捷筛选（Tazemetostat / EZH2 / SMARCB1 / INI1）与就诊提问清单。
    7. `reports`（报告与数据）：MinerU 文档解析上传、结构化候选核对入库、资料目录挂载与 JSON 导出。
    8. `primer`（疾病概要）：整页四段式科普（定义与分子机制、指南与资料规范、治疗全景、发展趋势），链接全部指向 NCCN / ESMO / Orphanet / FDA / PubMed 官方入口。

## 3. 数据与 API 契约

- 底层采用 SQLite（`node:sqlite`）存储 17 张核心表，严格禁止 `diagnosis`、`risk_level`、`eligible` 等判读列。
- 后端提供 `/bootstrap`、`/trials`、`/data-dir`、`/profiles`、`/profiles/:pk/:kind`、`/privacy`、`/export`、`/mineru/*`、`/health` 等 REST 端点，同时支持独立服务与 DSH 宿主挂载。
- `lib/client.js` 实现 DSH 原生 AI 对话面板 14 条标准契约（状态同步、草稿桥接、宽度持久化等）。

## 4. 外部信息与临床试验快照合同

- 临床试验快照通过 `scripts/fetch-epithelioid-sarcoma-trials-2026.mjs` 生成，包含 `manifest.json`、`trials-2026.jsonl`、`epithelioid-sarcoma_trials_2026.sqlite` 与 `README.md`。
- 疾病概要外部链接仅引用 NCCN、ESMO、Orphanet、FDA、PubMed 等权威公开来源。
