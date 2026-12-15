# Montreal Robotics

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏛️ 实验室、高校与机构平台 (Labs & Institutions)
- 定位与说明：蒙特利尔机器人学习系列研讨会
- 关联账号与官方入口：
  - Official Site（Montreal Robotics）：[机构／作者主页](https://montrealrobotics.ca/) · 登记对象 `digest-publisher-0921383420fc5644a097b1d6` — 蒙特利尔机器人学习系列研讨会

<!-- curated-profile:begin -->
Montreal Robotics（蒙特利尔机器人学习系列研讨会，montrealrobotics.ca）为位于加拿大蒙特利尔的机器人与具身智能学术交流组织与系列研讨会平台，依托 Mila 及本地高校实验室定期邀请全球机器人学习学者举办 Robot Learning Series 学术报告，并在 YouTube 官方频道（@MontrealRobotics）公开完整报告与现场问答视频档案。
<!-- curated-profile:end -->

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [斯坦福 Jeannette Bohg：22 自由度灵巧手仿真到现实控制与视觉跟踪瓶颈](../../blogs/%E6%96%AF%E5%9D%A6%E7%A6%8F%20Jeannette%20Bohg%EF%BC%9A%E6%88%91%E4%BB%AC%E8%BF%98%E9%9C%80%E8%A6%81%E7%81%B5%E5%B7%A7%E6%89%8B%E5%90%97%EF%BC%9F.md)

2026-12-06 · 来源：Stanford IPRL · Jeannette Bohg (Montreal Robotics / arXiv:2602.16863 等) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E6%96%AF%E5%9D%A6%E7%A6%8F%20Jeannette%20Bohg%EF%BC%9A%E6%88%91%E4%BB%AC%E8%BF%98%E9%9C%80%E8%A6%81%E7%81%B5%E5%B7%A7%E6%89%8B%E5%90%97%EF%BC%9F.md) · [微信原件](../../../../raw/1a952196f48588f1d82c4f6b5a763a96d51eab758e87afc410e9e41c24a715bb) · 固定版本 `digest-material-1a952196f48588f1d82c4f6b5a763a96d51eab758e87afc410e9e41c24a715bb@1`

> 2026年12月3日，斯坦福大学副教授、Meta FAIR世界建模团队技术负责人 Jeannette Bohg 在 Montreal Robotics 研讨会分享了灵巧手研究。

> •SimToolReal 用一个策略处理多种工具任务。 它把操作统一为物体目标位姿的到达，在仿真中用随机物体和随机目标训练。人类视频提供物体运动目标，机器人自行学习手指如何动作；真实部署仍依赖物体位姿跟踪，杂乱环境和可变形物体仍是待解决的问题。

关联一手材料：

- Montreal Robotics Robot Learning Series: Jeannette Bohg — Learning by Trying: Physical Reasoning from Puzzles to Contact（Montreal Robotics）· [原站](https://montrealrobotics.ca/robotlearningseries/) · [本地原件](../../../../raw/29481628a57f24f5c59eada299c83465df782039f5ac4505b8e18fa58397e26b) · 版本 `digest-material-29481628a57f24f5c59eada299c83465df782039f5ac4505b8e18fa58397e26b@1`
  > The Robotics and Embodied AI Lab and Mila are hosting the Fall 2026 edition of the Mila Robot Learning Seminar; a set of virtual talks by researchers in this field. — 原文提取


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：讲座末尾提及的两项待投稿后续工作（教师 SimToolReal 经 DAgger + 视觉 RL 微调去除特权状态输入，以及 VLM 语言转奖励结合低维状态未来模型毫秒级重规划）截至 2026-12-06 尚未公开发表论文与评测消融。 [线索](https://www.youtube.com/watch?v=rz5eV70xtvM)（关联：[《斯坦福 Jeannette Bohg：22 自由度灵巧手仿真到现实控制与视觉跟踪瓶颈》](../../blogs/%E6%96%AF%E5%9D%A6%E7%A6%8F%20Jeannette%20Bohg%EF%BC%9A%E6%88%91%E4%BB%AC%E8%BF%98%E9%9C%80%E8%A6%81%E7%81%B5%E5%B7%A7%E6%89%8B%E5%90%97%EF%BC%9F.md)）
- `pending_verification`：Play2Perfect 演示中跨阶段/跨任务的策略切换仍由研究人员人工硬编码，形状泛化尚未验证，且实物零件为适配 FoundationPose 视觉位姿跟踪而被 3D 打印放大（非基准原始微小尺寸），原始微零件配对无触觉传感器下的真实通过率尚待验证。 [线索](https://arxiv.org/abs/2606.26428)（关联：[《斯坦福 Jeannette Bohg：22 自由度灵巧手仿真到现实控制与视觉跟踪瓶颈》](../../blogs/%E6%96%AF%E5%9D%A6%E7%A6%8F%20Jeannette%20Bohg%EF%BC%9A%E6%88%91%E4%BB%AC%E8%BF%98%E9%9C%80%E8%A6%81%E7%81%B5%E5%B7%A7%E6%89%8B%E5%90%97%EF%BC%9F.md)）
- `pending_verification`：实体关系入库跳过 (Jeannette Bohg --affiliated\_with--\> Stanford University)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《斯坦福 Jeannette Bohg：22 自由度灵巧手仿真到现实控制与视觉跟踪瓶颈》](../../blogs/%E6%96%AF%E5%9D%A6%E7%A6%8F%20Jeannette%20Bohg%EF%BC%9A%E6%88%91%E4%BB%AC%E8%BF%98%E9%9C%80%E8%A6%81%E7%81%B5%E5%B7%A7%E6%89%8B%E5%90%97%EF%BC%9F.md)）
- `pending_verification`：实体关系入库跳过 (Jeannette Bohg --affiliated\_with--\> Meta)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《斯坦福 Jeannette Bohg：22 自由度灵巧手仿真到现实控制与视觉跟踪瓶颈》](../../blogs/%E6%96%AF%E5%9D%A6%E7%A6%8F%20Jeannette%20Bohg%EF%BC%9A%E6%88%91%E4%BB%AC%E8%BF%98%E9%9C%80%E8%A6%81%E7%81%B5%E5%B7%A7%E6%89%8B%E5%90%97%EF%BC%9F.md)）
- `pending_verification`：实体关系入库跳过 (Stanford University --produces--\> SimToolReal)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《斯坦福 Jeannette Bohg：22 自由度灵巧手仿真到现实控制与视觉跟踪瓶颈》](../../blogs/%E6%96%AF%E5%9D%A6%E7%A6%8F%20Jeannette%20Bohg%EF%BC%9A%E6%88%91%E4%BB%AC%E8%BF%98%E9%9C%80%E8%A6%81%E7%81%B5%E5%B7%A7%E6%89%8B%E5%90%97%EF%BC%9F.md)）
- `pending_verification`：实体关系入库跳过 (Stanford University --produces--\> Play2Perfect)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《斯坦福 Jeannette Bohg：22 自由度灵巧手仿真到现实控制与视觉跟踪瓶颈》](../../blogs/%E6%96%AF%E5%9D%A6%E7%A6%8F%20Jeannette%20Bohg%EF%BC%9A%E6%88%91%E4%BB%AC%E8%BF%98%E9%9C%80%E8%A6%81%E7%81%B5%E5%B7%A7%E6%89%8B%E5%90%97%EF%BC%9F.md)）

- [《斯坦福 Jeannette Bohg：22 自由度灵巧手仿真到现实控制与视觉跟踪瓶颈》](../../blogs/%E6%96%AF%E5%9D%A6%E7%A6%8F%20Jeannette%20Bohg%EF%BC%9A%E6%88%91%E4%BB%AC%E8%BF%98%E9%9C%80%E8%A6%81%E7%81%B5%E5%B7%A7%E6%89%8B%E5%90%97%EF%BC%9F.md)：已穿透定位一手演讲源头（2026-12-03 Montreal Robotics Seminar: Jeannette Bohg — Learning by Trying: Physical Reasoning from Puzzles to Contact，https://www.youtube.com/watch?v=rz5eV70xtvM 与官方日程页 montrealrobotics.ca/robotlearningseries/）及报告核心依据的三篇一手论文（SimToolReal arXiv:2602.16863、Play2Perfect arXiv:2606.26428、EigenDEXplore arXiv:2610.07681），逐项交叉核对了工作区已有的「夹爪 vs 灵巧手」（Sanjil Jain / Drift）与「视触觉灵巧操作」（UVTA arXiv:2609.34182）结论。
