# 交互设计规范（INTERACTION-DESIGN · 小皮宝 EpiPal）

## 1. 整体布局（Classic Two-Column · Business-First）

- **左侧栏（`.sidebar`）**：宽 `240px`，包含品牌角标（「皮 · 小皮宝 EpiPal」）、可点击切换与新建的档案卡片（`.profile.profile-btn`）、8 项带线性 SVG 图标的垂直导航（`.nav-btn`）、底部家族暖心标语与使用说明入口。
- **右侧工作区（`.work-area`）**：
  - 顶栏（`.topbar`）：面包屑、资料目录胶囊（触发真目录选择或校验）、设置、大字 `Aa` 切换、橙色「AI 对话」主按钮、版本徽标、疾病概要 `?` 按钮。
  - 主内容区（`.main-shell`）：承载 8 个一级视图。

## 2. 关键交互模式

- **二级页签（`role="tablist"`）**：在「指标与一图秀」等包含子视图的页面使用 `<nav class="subnav" role="tablist">`，每个页签带 `role="tab"` 与 `aria-selected`。
- **3D 翻转指标卡**：正面展示指标名称、最新数值、单位、采集日期及状态标签；点击卡片触发 `is-flipped` 3D 翻转，背面展示参考区间与上皮样肉瘤随访语境说明（严禁使用诊断/判定结论词汇）。
- **一图秀（`svg.chart`）**：采用 Fritsch–Carlson 单调三次平滑曲线 + 白边数据节点 + **内置 `placedLabels` 末点标签垂直防碰撞避让** + 顶部独立治疗/Tazemetostat 泳道；切换治疗泳道显示开关时，数值曲线 `path[d]` 坐标保持绝对不变。
- **32 号折叠卡（`.fold-card`）**：治疗方案、手术切缘与随访计划采用折叠卡展示摘要与展开详情，支持隐私开关与不可恢复删除二次确认。
- **AI 对话面板**：通过 `lib/client.js` 与宿主原生 conversation 面板桥接，支持草稿注入与宽度持久化，不自建重复聊天框。
