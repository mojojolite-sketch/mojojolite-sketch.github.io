# RoboKrunch

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 核心定位与说明：专注具身机器人硬件拆解、扭矩曲线与 BOM 经济性分析
- 关联账号与官方入口：
  - Official Website（RoboKrunch）：[机构／作者主页](https://robokrunch.com/) · 登记对象 `digest-publisher-45f0d255393e3909ea363e77` — 专注具身机器人硬件拆解、扭矩曲线与 BOM 经济性分析

<!-- curated-profile:begin -->
## 背景与核心定位
- 机构概况：RoboKrunch（官网 [robokrunch.com](https://robokrunch.com/)）是一家专注于 AI、具身机器人与物理 AI 硬件供应链拆解的独立研究出版平台，围绕关节执行器扭矩曲线、灵巧手传动拓扑及 BOM 成本结构发布工程师向深度分析。
- 研究覆盖：核心专题涵盖宇树 Dex5-S（¥39,900 / 22 主动 DoF）与 Linker Hand L20 对比拆解、AGILINK OmniHand 3 Ultra-M 掌内 20 路微行星减速器热饱和折减分析，以及高负载关节离轴冲击断裂剖析，其判断通常附带明确的操作包络限制与未解验证窗口。
<!-- curated-profile:end -->

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Unitree's \$6,500 Dexterous Hand Brings Humanoid Manipulation to the Masses](../../blogs/Unitree%27s%20%246%2C500%20Dexterous%20Hand%20Brings%20Humanoid%20Manipulation%20to%20the%20Masses.md)

2026-09-27 · 来源：RoboKrunch · Unitree Dex5-S 官网规格 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Unitree%27s%20%246%2C500%20Dexterous%20Hand%20Brings%20Humanoid%20Manipulation%20to%20the%20Masses.md) · [微信原件](../../../../raw/1035e6c0fc005c84e88825dd2d9cf19386871fc71a9c99a9facb4128e854da50) · 固定版本 `digest-material-1035e6c0fc005c84e88825dd2d9cf19386871fc71a9c99a9facb4128e854da50@1`

> Unitree built the Dex5-S at approximately one-to-one human hand scale, packing 22 degrees of freedom into a shell weighing roughly 620 grams. Every one of those 22 joints is an active degree of freedom — not a passive hinge dressed up in marketing language. The distinction matters. Passive joints follow; active joints decide.

> The engineering headline is full back-drive capability across all 22 joints. When external force is applied, the fingers yield naturally rather than locking into rigid resistance. It is the mechanical equivalent of a handshake that gives slightly instead of fighting back — and it is precisely the behavior that separates a tool from a liability in unstructured environments.

关联一手材料：

- Unitree's \$6,500 Dexterous Hand Brings Humanoid Manipulation to the Masses（RoboKrunch）· [原站](https://robokrunch.com/post/unitree-dex5-s-dexterous-hand-pricing) · [本地原件](../../../../raw/1035e6c0fc005c84e88825dd2d9cf19386871fc71a9c99a9facb4128e854da50) · 版本 `digest-material-1035e6c0fc005c84e88825dd2d9cf19386871fc71a9c99a9facb4128e854da50@1`
  > Unitree built the Dex5-S at approximately one-to-one human hand scale, packing 22 degrees of freedom into a shell weighing roughly 620 grams. Every one of those 22 joints is an active degree of freedom — not a passive hinge dressed up in marketing language. The distinction matters. Passive joints follow; active joints decide. — 原文提取


## 2. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：正面回应未决问题 q-thesis-dex5s-microgear-thermal-300k-cycle-tco：RoboKrunch 原文与宇树官网（unitree.com/dex5-s）均未披露 Dex5-S 在空载或 1 kg 额定连续带载下的量化抓握循环寿命次数（官网仅定性表述「超长弯折耐久测试」，RoboKrunch 亦直言其为「unproven duty cycle」），尚无法证实能否突破 Wuji Hand 30 万次微齿轮疲劳寿命瓶颈。 [线索](https://www.unitree.com/dex5-s)（关联：[《Unitree's \$6,500 Dexterous Hand Brings Humanoid Manipulation to the Masses》](../../blogs/Unitree%27s%20%246%2C500%20Dexterous%20Hand%20Brings%20Humanoid%20Manipulation%20to%20the%20Masses.md)）
- `not_disclosed`：Dex5-S Pro 选配触觉传感阵列的独立售价、税费/运费外溢及连续 6 小时工作下的绕组温升与扭矩降额曲线均未在公开规格中量化披露；RoboKrunch 对「Linker Hand 千台级量产」与「Source 1 / Source 2 / Head Tech」引语亦未附可公开审计的原出处链接。 [线索](https://robokrunch.com/post/unitree-dex5-s-dexterous-hand-pricing)（关联：[《Unitree's \$6,500 Dexterous Hand Brings Humanoid Manipulation to the Masses》](../../blogs/Unitree%27s%20%246%2C500%20Dexterous%20Hand%20Brings%20Humanoid%20Manipulation%20to%20the%20Masses.md)）

- [《Unitree's \$6,500 Dexterous Hand Brings Humanoid Manipulation to the Masses》](../../blogs/Unitree%27s%20%246%2C500%20Dexterous%20Hand%20Brings%20Humanoid%20Manipulation%20to%20the%20Masses.md)：基于 RoboKrunch 拆解原文并穿透宇树科技官网（unitree.com/dex5-s）及库内既有 Dex5-S 与 Wuji Hand 档案：核对 22 主动 DoF、620 g、全关节反向驱动与冲击力矩保护、1 kg 持续 / 2 kg 峰值负载、1,000 Hz 控频及 ¥39,900（约 \$6,500 不含税运）价格；与 Linker Hand L20（¥49,900 / 21 DoF / 10 kg）及 Wuji Hand 2（\$14,600–\$16,000 / 20 DoF / 30 万次空载寿命）量化对照，并正面回应未决问题 q-thesis-dex5s-microgear-thermal-300k-cycle-tco 的循环寿命缺口。
