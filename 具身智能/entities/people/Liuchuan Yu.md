# Liuchuan Yu

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：• 论文作者，聚焦异构设备低成本第一视角采集。 • arXiv仅证明同名署名，不合并社交账号。
- 关联账号与官方入口：
  - arXiv（Liuchuan Yu）：[作者索引](https://arxiv.org/search/cs?searchtype=author&query=Yu%2C+L) · 登记对象 `digest-publisher-e8ec401c8ff8e03c0394cf20` — • 论文作者，聚焦异构设备低成本第一视角采集。 • arXiv仅证明同名署名，不合并社交账号。

<!-- curated-profile:begin -->
## 背景与核心定位
- 身份与所属机构：Liuchuan "Luffy" Yu，乔治梅森大学（George Mason University）计算机科学博士（2026 年 7 月毕业，隶属 DCXR 研究组，导师 Lap-Fai Yu），2025 年 5 月至 8 月曾任字节跳动 PICO Lab 遥操作研究实习生。
- 核心研究主业：聚焦 AI 与扩展现实（XR）交叉、人类动作增强、低成本第一视角（egocentric）数据采集与机器人遥操作，为异构设备统一采集框架 EgoKit（[arXiv:2605.16797](https://arxiv.org/abs/2605.16797)）第一作者。
- 代表实证与入口：在 EgoKit 中利用约 151 美元消费级外设打通 Pico 4 Ultra、Apple Vision Pro、Project Aria、Meta Quest 3 及手机等 6 类设备的统一头腕多目采集与 OpenXR 26 关键点记录，实证 Pico 4 Ultra（1280×960 @ 89 fps）可低成本替代研究级 Project Aria；详情见 [EgoKit 项目主页](https://egokit.chuange.org/) 与 [arXiv 作者索引](https://arxiv.org/search/cs?searchtype=author&query=Yu%2C+L)。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → George Mason University · 任职 / 隶属 · Ph.D. graduate (DCXR Group)（曾任） [已离任/曾任]（rule_verified/verified）
- → ByteDance PICO Lab · 任职 / 隶属 · Teleoperation Research Intern（曾任） [已离任/曾任]（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [使用Pico 4 Ultra采集Egocentric Data：规格、对比与Workflow](../../blogs/%E4%BD%BF%E7%94%A8Pico%204%20Ultra%E9%87%87%E9%9B%86Egocentric%20Data%EF%BC%9A%E8%A7%84%E6%A0%BC%E3%80%81%E5%AF%B9%E6%AF%94%E4%B8%8EWorkflow.md)

2026-09-14 · 来源：Unidata · Production Workflow · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E4%BD%BF%E7%94%A8Pico%204%20Ultra%E9%87%87%E9%9B%86Egocentric%20Data%EF%BC%9A%E8%A7%84%E6%A0%BC%E3%80%81%E5%AF%B9%E6%AF%94%E4%B8%8EWorkflow.md) · [微信原件](../../../../raw/11321de331892daf77b4a57c3b843e745f411f0f96235835315444d9de21061c) · 固定版本 `digest-material-11321de331892daf77b4a57c3b843e745f411f0f96235835315444d9de21061c@1`

> 你可以在 Pico 4 Ultra上部署自己的录制服务，并直接从头显读取其摄像头、手部追踪和全身姿态数据。并非每款头显都允许你触达这些数据，正是这种访问权限让egocentric 数据采集在此变得切实可行。

> 不过，仅靠头显无法覆盖fine manipulation。这需要腕部摄像头，而随之而来的是需要对齐的第二个时钟，以及每个 episode 都要通过的一次检查。这就是我们运行的两套setup ，在采集项目中，选择其中一套是第一个真正的决策。

关联一手材料：

- EgoKit: Towards Unified Low-Cost Egocentric Data Collection with Heterogeneous Devices（论文作者）· [原站](https://arxiv.org/abs/2605.16797) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1VMmLsUHRpkg-5S9VRYjVyLLs48NxubEP/view?usp=drivesdk) · 版本 `digest-material-f48ae57d9f085844bfce681aec7c375e7712e4652ccf5710e552891631fc1738@1`
  > to any supported host without custom hardware fabrication. EgoKit is available at https://egokit.chuange.org/. — PDF p.1


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `pending_verification`：Unidata 明确披露其仅规模化运营 Pico 4 Ultra 设备群，对 Meta Quest 3、Apple Vision Pro 与 Project Aria 的对照均基于官方开发文档与 EgoKit 论文而非同场实测；跨设备真实规模化单小时成本及“20 地点各 500 小时优于单一地点 2,000 小时”的经验法则尚缺对照消融实验。（关联：[《使用Pico 4 Ultra采集Egocentric Data：规格、对比与Workflow》](../../blogs/%E4%BD%BF%E7%94%A8Pico%204%20Ultra%E9%87%87%E9%9B%86Egocentric%20Data%EF%BC%9A%E8%A7%84%E6%A0%BC%E3%80%81%E5%AF%B9%E6%AF%94%E4%B8%8EWorkflow.md)）
- `not_disclosed`：Unidata 未公开其 4,050 小时 Egocentric Video Dataset 与 1,000 小时 Robotic Household Activities Dataset 的商业售价、每班次人工审核报废率（pass rate）以及经第三方策略训练验证的下游成功率收益。（关联：[《使用Pico 4 Ultra采集Egocentric Data：规格、对比与Workflow》](../../blogs/%E4%BD%BF%E7%94%A8Pico%204%20Ultra%E9%87%87%E9%9B%86Egocentric%20Data%EF%BC%9A%E8%A7%84%E6%A0%BC%E3%80%81%E5%AF%B9%E6%AF%94%E4%B8%8EWorkflow.md)）
- `pending_verification`：实体关系入库跳过 (Unidata --produces--\> Egocentric Video Dataset (4,050h))：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《使用Pico 4 Ultra采集Egocentric Data：规格、对比与Workflow》](../../blogs/%E4%BD%BF%E7%94%A8Pico%204%20Ultra%E9%87%87%E9%9B%86Egocentric%20Data%EF%BC%9A%E8%A7%84%E6%A0%BC%E3%80%81%E5%AF%B9%E6%AF%94%E4%B8%8EWorkflow.md)）
- `pending_verification`：实体关系入库跳过 (Unidata --uses\_artifact--\> ZED SDK)：谓词 'uses\_artifact' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《使用Pico 4 Ultra采集Egocentric Data：规格、对比与Workflow》](../../blogs/%E4%BD%BF%E7%94%A8Pico%204%20Ultra%E9%87%87%E9%9B%86Egocentric%20Data%EF%BC%9A%E8%A7%84%E6%A0%BC%E3%80%81%E5%AF%B9%E6%AF%94%E4%B8%8EWorkflow.md)）

- [《使用Pico 4 Ultra采集Egocentric Data：规格、对比与Workflow》](../../blogs/%E4%BD%BF%E7%94%A8Pico%204%20Ultra%E9%87%87%E9%9B%86Egocentric%20Data%EF%BC%9A%E8%A7%84%E6%A0%BC%E3%80%81%E5%AF%B9%E6%AF%94%E4%B8%8EWorkflow.md)：完成一手信源核验与分诊：复用 Unidata 官方工程博客(2026-08-21)及被引全部 7 篇 arXiv 一手论文(EgoMimic、EgoScale、EgoKit、TWIST2、EgoHumanoid、GMR、Data Scaling Laws)；核对 Pico 4 Ultra 生产参数(2,321h 仅头显 + 1,729h 多相机 = 4,050h)、软件同步阈值(2–3 ms 典型 / 11 ms P95)与 4-平台 SDK 差异，保留 Quest 3 跨设备实测成本与法规适用性待核查缺口。
