# Li Chen

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：源策未来联合创始人及项目负责人。
- 关联账号与官方入口：
  - arXiv（Li Chen）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Chen%2C+Li) · 登记对象 `digest-publisher-a4c0d58cc88704e37df6a76e` — 源策未来联合创始人及项目负责人。

<!-- curated-profile:begin -->
## 背景与核心定位
- 创业身份与职务：陈立，具身智能创业公司源策未来（Archon Robotics）联合创始人兼项目负责人（Project Lead），所在核心团队成员（包括李弘扬 Hongyang Li、李天羽 Tianyu Li、乔宇 Yu Qiao 及 VLA 集成成员 Modi Shi 等）具备端到端自动驾驶框架 UniAD 与华为 ADS 4.0 研发背景。
- 核心研发工作：作为项目负责人与第一联络作者主导发表源策未来全身控制（WBI）基础模型论文《Anchor 1》（arXiv:2611.00193，32 页技术报告与官网研究页于 2026 年 10 月底发布）。
- 技术贡献：针对人形机器人在弯腰取物、半跪与移动搬运中在线全关节重定向易漂移失稳的问题，提出「T-pose 尺度校准 5 部位稀疏人体参考 + 离线筛选轨迹分布 + 编解码器显式误差反馈解耦」架构，基于 1,081.37 小时混合动捕与遥操语料在 Unitree G1 实机以 50 Hz 频率实现 0.06 秒低前瞻精准控制。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Archon Robotics](../companies/Archon%20Robotics.md) · 任职 / 隶属 · Co-Founder & Project Lead（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [源策未来发布 Anchor 1：以 5 部位稀疏参考与误差解耦重构人形全身控制，全局与真机口径差异核查](../../blogs/%E6%BA%90%E7%AD%96%E6%9C%AA%E6%9D%A5%E5%8F%91%E5%B8%83Anchor%201%EF%BC%9A%E9%9D%A2%E5%90%91%E5%85%A8%E8%BA%AB%E6%93%8D%E4%BD%9C%E7%9A%84%E7%B2%BE%E5%87%86%E3%80%81%E7%A8%B3%E5%AE%9A%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6.md)

2026-11-03 · 来源：Archon Robotics (源策未来 · arXiv:2611.00193) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E6%BA%90%E7%AD%96%E6%9C%AA%E6%9D%A5%E5%8F%91%E5%B8%83Anchor%201%EF%BC%9A%E9%9D%A2%E5%90%91%E5%85%A8%E8%BA%AB%E6%93%8D%E4%BD%9C%E7%9A%84%E7%B2%BE%E5%87%86%E3%80%81%E7%A8%B3%E5%AE%9A%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6.md) · [微信原件](../../../../raw/cb3892fbac439534f34bdd119befb2c85b71ee7a1080076591373e7cf1ace27f) · 固定版本 `digest-material-cb3892fbac439534f34bdd119befb2c85b71ee7a1080076591373e7cf1ace27f@1`

> 源策未来（Archon Robotics ）发布面向全身操作的人形机器人控制器 Anchor 1，让机器人在弯腰、半跪和移动时，更准确地控制手脚位置并保持身体稳定。团队的真机演示覆盖了按电饭煲按钮、半跪拿水瓶，以及边走边扶稳篮筐、堆放物品等操作。

> 为什么重要： 从低层货架取物、端着托盘行走，都需要把手部操作、躯干姿态和脚下支撑协调起来。身体的一次晃动或多余迈步，就会改变手与物体的位置关系；全身控制的精度，直接影响任务能否完成。

关联一手材料：

- Anchor 1: Precise and Stable Humanoid Control for Whole-Body Manipulation (arXiv:2611.00193 Full Paper)（Archon Robotics (Li Chen, Tianyu Li, Yu Qiao, Hongyang Li et al.)）· [原站](https://arxiv.org/abs/2611.00193) · [本地原件](../../../../raw/fd964804a2652f617e18cfba15e5a3ee4dc19ae222b2aacea0e3fc81f18b4135) · 版本 `digest-material-fd964804a2652f617e18cfba15e5a3ee4dc19ae222b2aacea0e3fc81f18b4135@1`
  > --- PAGE 1 --- Anchor 1: Precise and Stable Humanoid Control for Whole-Body Manipulation Archon Robotics\* \* For detailed authorship, see Contributions section. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：Anchor 1 模型权重、部署代码、PICO 遥操作配置及排行榜尚未公开发布（官方页面标注预期 2026 年底发布模型与代码、2027 年初举办挑战赛），第三方暂无法离线复现。（关联：[《源策未来发布 Anchor 1：以 5 部位稀疏参考与误差解耦重构人形全身控制，全局与真机口径差异核查》](../../blogs/%E6%BA%90%E7%AD%96%E6%9C%AA%E6%9D%A5%E5%8F%91%E5%B8%83Anchor%201%EF%BC%9A%E9%9D%A2%E5%90%91%E5%85%A8%E8%BA%AB%E6%93%8D%E4%BD%9C%E7%9A%84%E7%B2%BE%E5%87%86%E3%80%81%E7%A8%B3%E5%AE%9A%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6.md)）
- `pending_verification`：arXiv:2611.00193 展示的 Unitree G1 实机跟踪误差、遥操作采集效率（43/62 条/小时）及 VLA 下游任务表现均为官方单机实测口径，尚未经过跨人形本体迁移与独立第三方真机评测；同时论文明确指出稀疏运动学目标未显式建模物体几何与接触力，且仿真存在 MuJoCo 与 Isaac Sim 跨引擎差异。（关联：[《源策未来发布 Anchor 1：以 5 部位稀疏参考与误差解耦重构人形全身控制，全局与真机口径差异核查》](../../blogs/%E6%BA%90%E7%AD%96%E6%9C%AA%E6%9D%A5%E5%8F%91%E5%B8%83Anchor%201%EF%BC%9A%E9%9D%A2%E5%90%91%E5%85%A8%E8%BA%AB%E6%93%8D%E4%BD%9C%E7%9A%84%E7%B2%BE%E5%87%86%E3%80%81%E7%A8%B3%E5%AE%9A%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6.md)）

- [《源策未来发布 Anchor 1：以 5 部位稀疏参考与误差解耦重构人形全身控制，全局与真机口径差异核查》](../../blogs/%E6%BA%90%E7%AD%96%E6%9C%AA%E6%9D%A5%E5%8F%91%E5%B8%83Anchor%201%EF%BC%9A%E9%9D%A2%E5%90%91%E5%85%A8%E8%BA%AB%E6%93%8D%E4%BD%9C%E7%9A%84%E7%B2%BE%E5%87%86%E3%80%81%E7%A8%B3%E5%AE%9A%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6.md)：已同步归档 Archon Robotics 官方研究页（https://www.archon.tech/research/anchor1，2026-10-30 发布）及配套 32 页 arXiv 论文全文（arXiv:2611.00193，105,376 字符）；穿透核实真机部署硬件为 Unitree G1、50 Hz 控制频率、1,081.37 小时训练语料构成、李弘扬/陈立/李天羽/乔宇及 Modi Shi 等核心署名，以及 3.2 节单本体、无接触力建模与自主 Pick Up Slippers 45% 成功率边界。
