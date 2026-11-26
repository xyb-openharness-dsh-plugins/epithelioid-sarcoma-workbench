# 开发计划（DEV-PLAN · 小皮宝 EpiPal）

| 里程碑 | 目标 | 核心交付物 | 验收标准 |
| --- | --- | --- | --- |
| M1 | 医学调研与全套文档 | `PROGRESS.md`、`docs/SPEC.md`、`docs/DEV-REQUIREMENTS*.md`、`docs/CLINICAL-DATA.md`、`docs/signoffs/G1-自动签认.md` | 医学主线完整、默认值落盘、B 级阻塞清零 |
| M2 | 两栏交互原型与疾病概要 | `prototypes/v0.2/`（含 `es-a`、`es-b` 示例档案、一图秀、3D 翻转卡、32 号折叠卡、疾病概要四段） | `check-frontend-syntax`、`check-css-classes`（0 缺失）、`check-derivative-leftovers`（0 命中）全绿 |
| M3 | 数据模型与冻结契约 | `schema/0001_initial.sql`（17 表）、`schema/freeze-contract.md`、`docs/signoffs/G3-自动签认.md` | `check-schema-words` 通过、sha256 锁定 |
| M4 | 临床试验真实快照 | `scripts/fetch-epithelioid-sarcoma-trials-2026.mjs`、`research/epithelioid-sarcoma/` 四件套 | `check-trial-snapshot`（无 `--if-present`）与 `check-trial-chain` 通过 |
| M5 | 全栈后端、MinerU 与单测 | `dsh/`、`lib/`、`src/client.js`、`test/*.test.mjs` | `npm run build`、`npm run check`、`npm run audit`（44/45 通过、0 失败）全绿 |
| M6 | 探针、截图与装机推送 | `scripts/probe-epithelioid-sarcoma-m2.mjs`、`docs/screenshots/*.png`、`.tgz` 装机、Git 推送 | 8/8 路由 + 390px 0 溢出、4 张截图自查无遮挡、装机与远程推送成功 |
