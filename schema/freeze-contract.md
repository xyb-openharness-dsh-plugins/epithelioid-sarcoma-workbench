# 数据契约冻结声明（epithelioid-sarcoma-workbench）

- **冻结基准**：`schema/0001_initial.sql`
- **SHA-256**：`8ca896bf0a01636e749b5657620c4af3dcf5a443f1e771e4150d4189236356dd`
- **迁移纪律**：只增不改，所有结构变更均以增量迁移文件追加；严禁出现 `diagnosis`、`risk_level`、`eligible` 等判读类列名。
