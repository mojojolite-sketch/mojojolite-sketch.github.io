# NVIDIA

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 核心定位与说明：共同一作实习所在单位及资深作者归属机构。
- 关联账号与官方入口：
  - Official Website（NVIDIA）：[机构／作者主页](https://www.nvidia.com/) · 登记对象 `digest-publisher-479f42ca565a93f3c71cd2a0`
  - web（NVIDIA）：[机构／作者主页](https://research.nvidia.com/) · 登记对象 `digest-publisher-ecad5c7a37dbc96da62c7f96` — 共同一作实习所在单位及资深作者归属机构。

<!-- curated-profile:begin -->
## 0. 机器人与物理 AI 组织架构与信源矩阵（2025–2026 核实层级）

> [!IMPORTANT]
> 核心分权格局（三台计算机架构 × Research 并行实验室）：NVIDIA 的物理 AI 版图按三台计算机切分为三条独立商业 P&L 线与五大研究分支——训练与开源模型软件底座（[Kari Briski](https://blogs.nvidia.com/blog/author/kbriski/) 主抓企业软件与 Nemotron 工具链）、Omniverse / Cosmos 仿真与世界模型底座（[Rev Lebaredian](https://x.com/RevLebaredian) 管第二台计算机物理仿真、[Ming-Yu Liu](https://mingyuliu.net/) 管 Cosmos 世界基础模型）、Jetson (Orin/Thor) 端侧商业生态（[Deepu Talla](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Deepu%20Talla.md) 统筹 P&L，[Murali Gopalakrishna](#0-机器人与物理-ai-组织架构与信源矩阵20252026-核实层级)、[Spencer Huang](https://developer-blogs.nvidia.com/author/shuang/)、[Amit Goel](https://blogs.nvidia.com/blog/author/agoel/) 分工推进工业客户、SDK 产品化与安全生态）；研发侧则由 NVIDIA Research 下设 [GEAR](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/NVIDIA%20GEAR%20Lab.md)、DIR（Cosmos）、[LPR](../../../AI%E5%BA%94%E7%94%A8%E4%B8%8E%E5%BC%80%E5%8F%91%E5%B7%A5%E5%85%B7/entities/labs/NVIDIA%20LPR%20Lab.md)、SRL 与 ASPIRE 五大实验室并行突破。

| 层级与板块 | 核心负责人 | 核实头衔（2025–2026） | 核心职责与代表项目 | 与他组边界及对应信源 |
| --- | --- | --- | --- | --- |
| 商业产品与端侧生态（P&L） | [Deepu Talla](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Deepu%20Talla.md) | VP of Robotics and Edge AI | 统筹 Jetson（Orin/Thor）、Isaac 商业软件平台与 Metropolis，主抓开发者生态与边缘芯片出货 | 管商业战略与第三台计算机生态，不直接带基础算法实验室；主源 [X @deeputalla](https://x.com/deeputalla) / [UT Austin](https://ece.utexas.edu/people/alumni/deepu-talla)（probation），协同 [Robotics Blog RSS](https://blogs.nvidia.com/blog/category/robotics/feed/) |
| 商业产品与端侧生态（P&L） | Murali Gopalakrishna | GM of Robotics & Autonomous Machines | 主导工业制造生态落地（如联合 FANUC 推进产线物理 AI） | 偏工业客户与系统集成交付；已在信源库登记（probation），经 NVIDIA 官方公告与开发者博客巡检跟踪 |
| 商业产品与端侧生态（P&L） | [Spencer Huang](https://developer-blogs.nvidia.com/author/shuang/) | Director of Product Management, Robotics | 统筹机器人软件栈产品化，打通 Isaac 仿真、合成数据与 GR00T 产品路线 | 负责科研成果向商用 SDK 转化；主源 [Developer Blog 作者页](https://developer-blogs.nvidia.com/author/shuang/)（probation）与 [Dev Blog RSS](https://devblogs.nvidia.com/feed/) |
| 商业产品与端侧生态（P&L） | [Amit Goel](https://blogs.nvidia.com/blog/author/agoel/) | Head of Robotics Ecosystem & Edge AI Product | 负责 Jetson 产品线管理、Isaac 全球开发者社区与物理 AI 安全架构 | 聚焦硬件产品定义与开发者运营；主源 [NVIDIA Blog 作者页](https://blogs.nvidia.com/blog/author/agoel/)（probation） |
| 仿真与数字孪生平台底座 | [Rev Lebaredian](https://x.com/RevLebaredian) | VP of Omniverse and Simulation Technology | 统筹 Omniverse、OpenUSD 与 Mega 蓝图，掌管第二台计算机仿真底座与 Isaac Sim 协同 | 管通用 3D 物理仿真与工业数字孪生，服务机器人也服务工厂；主源 [X @RevLebaredian](https://x.com/RevLebaredian) / [Blog 作者页](https://blogs.nvidia.com/blog/author/rlebaredian/)（probation） |
| 软件与开源大模型底座 | [Kari Briski](https://blogs.nvidia.com/blog/author/kbriski/) | VP of Generative AI Software & Enterprise | 统筹企业级 AI 软件栈与 Nemotron 等开源模型工具链 | 支撑上层智能体与工厂推理软件接口；主源 [NVIDIA Blog 作者页](https://blogs.nvidia.com/blog/author/kbriski/)（probation） |
| Research · 具身基础模型 | [Jim Fan (范麟熙)](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Jim%20Fan.md) / [Yuke Zhu (朱玉可)](../people/Yuke%20Zhu.md) | GEAR Lab 联合负责人（Director & Distinguished Scientist） | 主导 Project GR00T（GR00T N1 / 1.7 / GR00T 2 WAM）、SONIC 全身控制与 RoboTTT | 主攻通用人形/跨本体基础模型与人类视频预训练；主源 [NVIDIA GEAR Lab](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/NVIDIA%20GEAR%20Lab.md)（approved）、[X @DrJimFan](https://x.com/DrJimFan)、[yukezhu.me](https://yukezhu.me/)、[NVlabs](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/NVlabs.md) |
| Research · 世界基础模型 | [Ming-Yu Liu (刘明宇)](https://mingyuliu.net/) | VP of Research | 领衔 Deep Imagination 组与 Cosmos 世界基础模型（视频预测与物理因果仿真） | 为机器人和自动驾驶提供通用世界预测底座；主源 [DIR Lab](https://research.nvidia.com/labs/dir/) / [mingyuliu.net](https://mingyuliu.net/) / [GitHub @mingyuliutw](https://github.com/mingyuliutw)（probation） |
| Research · 视觉感知与加速 | [Jan Kautz](https://research.nvidia.com/person/jan-kautz) | VP of Learning and Perception Research (LPR) | 领衔 LPR Lab，主攻多模态 VLM（Eagle/NVILA）、感知解码加速（VFlash）与视觉规划 | 偏视觉感知、VLM 与系统 1 推理加速；主源 [NVIDIA LPR Lab](../../../AI%E5%BA%94%E7%94%A8%E4%B8%8E%E5%BC%80%E5%8F%91%E5%B7%A5%E5%85%B7/entities/labs/NVIDIA%20LPR%20Lab.md) / [Jan Kautz](https://research.nvidia.com/person/jan-kautz)（probation） |
| Research · 西雅图机器人实验室 | [Yashraj Narang](https://research.nvidia.com/person/yashraj-narang) / [Ankur Handa](https://research.nvidia.com/person/ankur-handa) / [Fabio Ramos](https://research.nvidia.com/person/fabio-ramos) / [Stan Birchfield](https://research.nvidia.com/person/stan-birchfield) | SRL 管理与核心首席科学家团队 | 主导 Isaac Lab、Newton 神经动力学、接触丰富灵巧操作与 Sim-to-Real | 聚焦底层物理仿真器、力控装配与控制算法；主源 [SRL Lab](https://research.nvidia.com/labs/srl/) 与四位核心成员官网入口（probation） |
| Research · 自主系统规划 | [Marco Pavone](https://research.nvidia.com/person/marco-pavone) | ASPIRE 研究组负责人 | 统筹自动驾驶、四足与人形机器人的长视野闭环推理与规划 | 偏运动规划、导航与决策安全边界；主源 [ASPIRE Group](https://research.nvidia.com/labs/aspire/) / [Marco Pavone](https://research.nvidia.com/person/marco-pavone)（probation） |

### 2025–2026 关键人事进出与排错核实

| 主体 / 人员 | 变动节点与现状核实 | 原 NVIDIA 关联与承接方 | 信源登记状态 |
| --- | --- | --- | --- |
| [Dieter Fox](https://allenai.org/team/dieter-fox) | 已离任：2025 年 7 月离开服务近 8 年的 NVIDIA，转任 Allen Institute for AI (Ai2) Senior Research Director 统筹开源机器人基础模型（保留 UW 教职） | 原 NVIDIA Seattle Robotics Lab（SRL）创始主任；SRL 现由 Yashraj Narang、Ankur Handa、Fabio Ramos、Stan Birchfield 团队承接 | 个人主页 `allenai.org/team/dieter-fox` 纳入 `probation` 视角跟踪 |
| [Sanja Fidler](https://www.cs.utoronto.ca/~fidler/) 与 Zan Gojcic | 已离任：2026 年 8 月离职联合创办物理 AI 世界模型初创公司 [Veeda AI](https://www.veeda.ai)（种子轮融资 \$90M） | Sanja Fidler 原任 NVIDIA VP of AI Research / 多伦多 Spatial Intelligence Lab 负责人；Zan Gojcic 原任苏黎世研究总监 | `Veeda AI`（`veeda.ai`）与 `Sanja Fidler` 均已纳入 `probation` 视角跟踪并绑定分拆关系 |
| Gerard Medioni | 排错核查：外部对话偶被误传为英伟达高管，经核实任职于 Amazon AI 与 USC，并非 NVIDIA 机器人线负责人 | 无 NVIDIA 机器人业务隶属 | 不纳入 NVIDIA 信源簇 |

### 信源分层与持续跟踪口径

- 母体公司法定与官方发布簇（`approved` / `data`）：`NVIDIA`（CIK `0001045810`）聚合法定 SEC 披露、官方官网、`blogs.nvidia.com/blog/category/robotics/feed/`、Developer Blog RSS（`devblogs.nvidia.com/feed/`）与 GitHub `@NVIDIA`。
- 研究分支与高管视角簇（`approved` / `probation` / `lens`）：[NVIDIA GEAR Lab](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/NVIDIA%20GEAR%20Lab.md) 已达 `approved`；[NVIDIA LPR Lab](../../../AI%E5%BA%94%E7%94%A8%E4%B8%8E%E5%BC%80%E5%8F%91%E5%B7%A5%E5%85%B7/entities/labs/NVIDIA%20LPR%20Lab.md)、[NVlabs](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/NVlabs.md)、DIR、SRL、ASPIRE 及上述 11 条组织板块核心负责人、离任分拆主体均已通过组织血统进入 [信源库](../../../研究工具与信源/信源库.md) `probation` 观测池，按每日巡检积累实证后晋升。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← [Cerebras Systems Inc.](../../../%E5%88%86%E5%B8%83%E5%BC%8F%E8%AE%A1%E7%AE%97/entities/companies/Cerebras%20Systems%20Inc..md) · 竞争 / 对标（rule_verified/verified）
- ← [NVIDIA GEAR Lab](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/NVIDIA%20GEAR%20Lab.md) · 任职 / 隶属 · Research（decision1_verified/verified）
- ← [NVIDIA LPR Lab](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/NVIDIA%20LPR%20Lab.md) · 任职 / 隶属 · Research（rule_verified/verified）
- ← [Johan Bjorck](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Johan%20Bjorck.md) · 任职 / 隶属 · 核心研究员（rule_verified/verified）
- → [Factory](../../../AI%E5%BA%94%E7%94%A8%E4%B8%8E%E5%BC%80%E5%8F%91%E5%B7%A5%E5%85%B7/entities/companies/Factory.md) · 投资 / 领投 [2025-09-25..至今]（rule_verified/verified）
- → New York University · 合作 / 联合研发 [2025-04-06..至今]（rule_verified/verified）
- ← [光轮智能（Lightwheel）](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/companies/%E5%85%89%E8%BD%AE%E6%99%BA%E8%83%BD%EF%BC%88Lightwheel%EF%BC%89.md) · 联合推进 Isaac Lab / RoboFinals 与 Newton 物理仿真生态（decision1_verified/verified）
- → [Anthropic](../../../AI%E4%BA%A7%E4%B8%9A%E4%B8%8E%E5%95%86%E4%B8%9A/entities/companies/Anthropic.md) · 投资 / 领投 · \$10B Class N private placement（rule_verified/verified）
- → [University of Toronto](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/University%20of%20Toronto.md) · 合作 / 联合研发 [2025-04-06..至今]（rule_verified/verified）
- → [星动纪元](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/companies/%E6%98%9F%E5%8A%A8%E7%BA%AA%E5%85%83.md) · 合作 / 联合研发 · Dexterous hand / humanoid demo hardware（decision1_verified/verified）
- ← [Zhiqi Li](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Zhiqi%20Li.md) · 任职 / 隶属（rule_verified/verified）
- → [SB Energy](../../../%E5%88%86%E5%B8%83%E5%BC%8F%E8%AE%A1%E7%AE%97/entities/companies/SB%20Energy.md) · 合作 / 联合研发 · Pike County 园区租赁残值担保（rule_verified/verified）
- ← [Jinwei Gu](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Jinwei%20Gu.md) · 任职 / 隶属 · Research Lead（rule_verified/verified）
- → [Anthropic](../../../AI%E4%BA%A7%E4%B8%9A%E4%B8%8E%E5%95%86%E4%B8%9A/entities/companies/Anthropic.md) · 投资 / 领投 · \$10.0B [2026-11-17..至今]（rule_verified/verified）
- ← [Jensen Huang](../../../AI%E4%BA%A7%E4%B8%9A%E4%B8%8E%E5%95%86%E4%B8%9A/entities/people/Jensen%20Huang.md) · 创立 · Co-founder [1993-04-05..至今]（rule_verified/verified）
- → [PhysicsX](../../../AI%E5%BA%94%E7%94%A8%E4%B8%8E%E5%BC%80%E5%8F%91%E5%B7%A5%E5%85%B7/entities/companies/PhysicsX.md) · 投资 / 领投 · \$20M · Series B Extension [2025-11-19..至今]（rule_verified/verified）
- ← Harvey C. Jones · 任职 / 隶属 · Chair of the Board (since 2026-11-11); Director since 1993 [1993-01-01..至今]（rule_verified/verified）
- ← [Shuang Wu](../people/Shuang%20Wu.md) · 任职 / 隶属 · Researcher（rule_verified/verified）
- ← [NVIDIA Seattle Robotics Lab](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/NVIDIA%20Seattle%20Robotics%20Lab.md) · 任职 / 隶属 · Research Lab（rule_verified/verified）
- ← Devansh Bisla · 任职 / 隶属（rule_verified/verified）
- ← [Neil Ashton](../../../AI%E5%BA%94%E7%94%A8%E4%B8%8E%E5%BC%80%E5%8F%91%E5%B7%A5%E5%85%B7/entities/people/Neil%20Ashton.md) · 任职 / 隶属 · Distinguished Engineer（曾任） [已离任/曾任]（rule_verified/verified）
- → [Stanford University](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/Stanford%20University.md) · 合作 / 联合研发 · Cosmos Policy · joint\_research [2026-01-22..至今]（rule_verified/verified）
- ← Alexander Popov · 任职 / 隶属（rule_verified/verified）
- ← [The Prompting Company](../../../AI%E4%BA%A7%E4%B8%9A%E4%B8%8E%E5%95%86%E4%B8%9A/entities/companies/The%20Prompting%20Company.md) · 供应 / 服务（rule_verified/verified）
- ← Michigan State University · 合作 / 联合研发 · SP-VTP / EgoSPT / SPOT · joint\_research（rule_verified/verified）
- ← Mariusz Bojarski · 任职 / 隶属（rule_verified/verified）
- → Disney Research · 合作 / 联合研发 · Newton联合发起（decision1_verified/verified）
- ← [Grace Lam](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Grace%20Lam.md) · 任职 / 隶属 · Researcher（rule_verified/verified）
- ← [Hongyuan Yuan](../people/Hongyuan%20Yuan.md) · 任职 / 隶属 · Researcher / Corresponding Author（rule_verified/verified）
- ← [Yuke Zhu](../people/Yuke%20Zhu.md) · 任职 / 隶属 · 共同导师（rule_verified/verified）
- ← [Yunhao Ge](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Yunhao%20Ge.md) · 任职 / 隶属 · NVIDIA Research (Co-author on VLA-Thinker)（曾任） [已离任/曾任 · 截止 2026-03-15]（rule_verified/verified）
- ← [Arista Networks](../../../%E5%88%86%E5%B8%83%E5%BC%8F%E8%AE%A1%E7%AE%97/entities/companies/Arista%20Networks.md) · 竞争 / 对标 · NVLink / Spectrum-X Scale-Up 与后端互联 · AI backend Scale-Up and Scale-Out networking（rule_verified/verified）
- ← [Deming Li](../people/Deming%20Li.md) · 任职 / 隶属 · Research Intern (PhySpark)（曾任） [已离任/曾任]（rule_verified/verified）
- ← [Skild AI](../companies/Skild%20AI.md) · 合作 / 联合研发 · GPU-accelerated simulation solvers / Newton · Physical AI / Cosmos / Isaac Lab / Newton GPU solvers / Foxconn Blackwell assembly（rule_verified/verified）
- ← [Nikita Rudin](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Nikita%20Rudin.md) · 任职 / 隶属 · Research Scientist（曾任） [已离任/曾任]（rule_verified/verified）
- ← Alperen Degirmenci · 任职 / 隶属（rule_verified/verified）
- ← NVentures · 任职 / 隶属 · Corporate Venture Arm（rule_verified/verified）
- → [Trajectory](../companies/Trajectory.md) · 投资 / 领投 · participant · Series A [2026-10-15..至今]（rule_verified/verified）
- → [Mercor](../companies/Mercor.md) · 投资 / 领投 · Series D [2026-11-10..至今]（rule_verified/verified）
- ← [Jensen Huang](../../../AI%E4%BA%A7%E4%B8%9A%E4%B8%8E%E5%95%86%E4%B8%9A/entities/people/Jensen%20Huang.md) · 任职 / 隶属 · President, CEO & Board Director [1993-04-05..至今]（rule_verified/verified）
- ← Linxi "Jim" Fan · 任职 / 隶属 · 共同导师（rule_verified/verified）
- ← Urs Muller · 任职 / 隶属（rule_verified/verified）
- ← Colette M. Kress · 任职 / 隶属 · EVP & CFO (Interim CEO 2026-11-11..2026-11-22) [2013-09-01..至今]（rule_verified/verified）
- ← [Jiafei Duan](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Jiafei%20Duan.md) · 任职 / 隶属 · Research Scientist, Agentic Robot Intelligence Laboratory (ARIEL), Singapore（rule_verified/verified）
- ← [Kaushil Kundalia](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Kaushil%20Kundalia.md) · 任职 / 隶属 · Early Member, GR00T Team（曾任） [已离任/曾任]（rule_verified/verified）
- ← [Yilun Du](../people/Yilun%20Du.md) · 任职 / 隶属 · Researcher（rule_verified/verified）
- ← Boris Ivanovic · 任职 / 隶属（rule_verified/verified）
- ← [Ming-Yu Liu (刘明宇)](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Ming-Yu%20Liu.md) · 任职 / 隶属 · VP of Research（rule_verified/verified）
- ← [UT Austin](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/UT%20Austin.md) · 合作 / 联合研发 · SimScale · joint\_research（rule_verified/verified）
- → UCSD · 合作 / 联合研发 · Vesta（rule_verified/verified）
- → UIUC · 合作 / 联合研发 · Vesta（rule_verified/verified）
- ← UC Berkeley · 合作 / 联合研发 · VABAR · joint\_research（rule_verified/verified）
- → [Elorian](../companies/Elorian.md) · 投资 / 领投 · Seed Investor（rule_verified/verified）
- ← [Marco Pavone](../people/Marco%20Pavone.md) · 任职 / 隶属（rule_verified/verified）
- → [Cognition](../../../AI%E5%BA%94%E7%94%A8%E4%B8%8E%E5%BC%80%E5%8F%91%E5%B7%A5%E5%85%B7/entities/companies/Cognition.md) · 供应 / 服务（rule_verified/verified）
- ← Spencer Huang · 任职 / 隶属 · Director of Product Management, Robotics（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [PhySpark: Physics-Aligned Post-Training for Video World Models](../../blogs/PhySpark_%20Physics-Aligned%20Post-Training%20for%20Video%20World%20Models.md)

2026-12-05 · 来源：NVIDIA · UT Austin · JHU · Harvard (arXiv:2612.08573) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/PhySpark_%20Physics-Aligned%20Post-Training%20for%20Video%20World%20Models.md) · [微信原件](../../../../raw/a968289ebe29024ed307d9f4f51be062fe36e88fbdcd5b7e167bae70adb11bf0) · 固定版本 `digest-material-a968289ebe29024ed307d9f4f51be062fe36e88fbdcd5b7e167bae70adb11bf0@1`

> Abstract:While modern video world models generate visually realistic videos, they often struggle to predict object motion and physical interactions accurately.

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.

关联一手材料：

- PhySpark: Physics-Aligned Post-Training for Video World Models (Full Paper HTML)（NVIDIA · UT Austin · JHU · Harvard）· [原站](https://arxiv.org/html/2612.08573v1) · [本地原件](../../../../raw/240824eca0fa19a1ebd6ce47a05d8a120b631984aa7ccaef01f75c9da4be781f) · 版本 `digest-material-240824eca0fa19a1ebd6ce47a05d8a120b631984aa7ccaef01f75c9da4be781f@1`
  > While modern video world models generate visually realistic videos, they often struggle to predict object motion and physical interactions accurately. — 原文提取

### [Data Scaling Laws for End-to-End Autonomous Driving](../../blogs/Data%20Scaling%20Laws%20for%20End-to-End%20Autonomous%20Driving.md)

2026-11-06 · 来源：NVIDIA Research · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Data%20Scaling%20Laws%20for%20End-to-End%20Autonomous%20Driving.md) · [微信原件](../../../../raw/ef6619f9c44c5405904d9ced6513f3a7732679ac96fefad6dad06197e3a26a34) · 固定版本 `digest-material-ef6619f9c44c5405904d9ced6513f3a7732679ac96fefad6dad06197e3a26a34@1`

> In this work, we evaluate the performance of a simple end-to-end driving architecture on internal driving datasets ranging in size from 16 to 8192 hours with both open-loop metrics and closed-loop simulations.

> Specifically, we investigate how much additional training data is needed to achieve a target performance gain, eg, a 5% improvement in motion prediction accuracy.

关联一手材料：

- Data Scaling Laws for End-to-End Autonomous Driving（NVIDIA）· [原站](https://research.nvidia.com/publication/2025-06_data-scaling-laws-end-end-autonomous-driving) · [本地原件](../../../../raw/ef6619f9c44c5405904d9ced6513f3a7732679ac96fefad6dad06197e3a26a34) · 版本 `digest-material-ef6619f9c44c5405904d9ced6513f3a7732679ac96fefad6dad06197e3a26a34@1`
  > In this work, we evaluate the performance of a simple end-to-end driving architecture on internal driving datasets ranging in size from 16 to 8192 hours with both open-loop metrics and closed-loop simulations. — 原文提取
- \[2504.04338\] Data Scaling Laws for End-to-End Autonomous Driving（arXiv (NVIDIA / University of Toronto / New York University / Stanford University)）· [原站](https://arxiv.org/abs/2504.04338) · [本地原件](../../../../raw/1b32fecdbf18f3366c902a01658dd5a73f3376627187d0df0a2b0cc254f036e8) · 版本 `digest-material-1b32fecdbf18f3366c902a01658dd5a73f3376627187d0df0a2b0cc254f036e8@1`
  > Abstract:Autonomous vehicle (AV) stacks have traditionally relied on decomposed approaches, with separate modules handling perception, prediction, and planning. — 原文提取

### [@wallstengine (Wall St Engine)：Ineffable Intelligence, founded by ex-DeepMind scientist David Silve](../../blogs/%40wallstengine%20%28Wall%20St%20Engine%29%EF%BC%9AIneffable%20Intelligence%2C%20founded%20by%20ex-DeepMind%20scientist%20David%20Silve.md)

2026-04-27 · 来源：Ineffable Intelligence · Sequoia Capital · UK Sovereign AI · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%40wallstengine%20%28Wall%20St%20Engine%29%EF%BC%9AIneffable%20Intelligence%2C%20founded%20by%20ex-DeepMind%20scientist%20David%20Silve.md) · [微信原件](../../../../raw/4adf50a7fe6f7aa9cecff856d22a3aa3b807dd61c16af5c9a1a733eb489a0175) · 固定版本 `digest-material-4adf50a7fe6f7aa9cecff856d22a3aa3b807dd61c16af5c9a1a733eb489a0175@1`

> Ineffable Intelligence, founded by ex-DeepMind scientist David Silver, raised a \$1.1B seed at a \$5.1B valuation to build AI “superlearners.” They are focused on reinforcement learning and systems that learn through trial and error, instead of depending mainly on human data.

关联一手材料：

- NVIDIA, Ineffable Intelligence Team Up to Build the Future of Reinforcement Learning Infrastructure（Ineffable Intelligence & NVIDIA）· [原站](https://www.ineffable.ai/blog/nvidia-ineffable-intelligence-team-up-to-build-the-future-of-reinforcement-learning-infrastructure) · [本地原件](../../../../raw/f2046b5b574a1f310e80e7a6e3d81af393e7bfd631846fb2adc8669b27e86793) · 版本 `digest-material-f2046b5b574a1f310e80e7a6e3d81af393e7bfd631846fb2adc8669b27e86793@2`
  > Copyright © 2026 Ineffable Intelligence LTD, All rights reserved. — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：论文尚未公开开源代码仓库链接与 11.29 小时 Isaac Sim / PhysX 合成物理数据集地址，且未披露 2D–3D 协同微调的具体 GPU 卡时与显存开销；跨类别非刚体测试（Physics-IQ Fluid / Magnetism / Optics / Thermodynamics）存在明显负迁移。 [线索](https://arxiv.org/html/2612.08573v1)（关联：[《PhySpark: Physics-Aligned Post-Training for Video World Models》](../../blogs/PhySpark_%20Physics-Aligned%20Post-Training%20for%20Video%20World%20Models.md)）
- `not_disclosed`：研究使用的超 8,000 小时、超 400,000 公里跨国驾驶数据集属于 NVIDIA 内部专有数据，原始传感录像、采集硬件选型细节及不同 ODD 子集的信息密度分布未公开披露。（关联：[《Data Scaling Laws for End-to-End Autonomous Driving》](../../blogs/Data%20Scaling%20Laws%20for%20End-to-End%20Autonomous%20Driving.md)）
- `unavailable`：论文明确指出由于真实车辆大规模路测工程代价过高，未开展实车闭环路测（real-vehicle testing），闭环评估仅限于 NVIDIA DRIVE Sim 仿真器中的两个少交通交互高速公路场景。（关联：[《Data Scaling Laws for End-to-End Autonomous Driving》](../../blogs/Data%20Scaling%20Laws%20for%20End-to-End%20Autonomous%20Driving.md)）
- `pending_verification`：实验仅覆盖不含历史帧与 LiDAR/雷达的单轨迹极简模仿学习模型，相关标度律参数向 UniAD、PARA-Drive 或带推理能力的视觉语言动作（VLA）模型外推的有效性尚待后续实证验证。（关联：[《Data Scaling Laws for End-to-End Autonomous Driving》](../../blogs/Data%20Scaling%20Laws%20for%20End-to-End%20Autonomous%20Driving.md)）
- `unavailable`：Goodwin 律所新闻稿（Goodwin Advises Lightspeed Venture Partners on Co-Leading \$1.1B Seed）返回 HTTP 403 反爬拦截，未能直读完整律师行公告正文，仅通过公开索引摘要确认 Lightspeed Venture Partners 联合领投身份。 [线索](https://www.goodwinlaw.com/en/news-and-events/press-releases/2026/04/goodwin-advises-lightspeed-venture-partners-on-co-leading-1-point-1-billion)（关联：[《@wallstengine (Wall St Engine)：Ineffable Intelligence, founded by ex-DeepMind scientist David Silve》](../../blogs/%40wallstengine%20%28Wall%20St%20Engine%29%EF%BC%9AIneffable%20Intelligence%2C%20founded%20by%20ex-DeepMind%20scientist%20David%20Silve.md)）
- `unavailable`：英国公司注册处 Companies House 检索接口返回 HTTP 502 Bad Gateway，未能拉取 INEFFABLE INTELLIGENCE LTD 的工商注册号、董事备案日期及 SH01 配股明细。 [线索](https://find-and-update.company-information.service.gov.uk/search/companies?q=INEFFABLE+INTELLIGENCE)（关联：[《@wallstengine (Wall St Engine)：Ineffable Intelligence, founded by ex-DeepMind scientist David Silve》](../../blogs/%40wallstengine%20%28Wall%20St%20Engine%29%EF%BC%9AIneffable%20Intelligence%2C%20founded%20by%20ex-DeepMind%20scientist%20David%20Silve.md)）
- `not_disclosed`：Ineffable Intelligence 官网、Sequoia Capital 投资公告（2026-04-27）与英国 DSIT Sovereign AI 公告（2026-04-27）均未披露 \$1.1B 融资金额与 \$5.1B 投后估值数字；GOV.UK 注明 Sovereign AI 典型股权投资约 £1M–£10M 且具体出资额属商业机密；\$1.1B / \$5.1B 口径来自 Wired 与 TechCrunch 等二级科技媒体报道。（关联：[《@wallstengine (Wall St Engine)：Ineffable Intelligence, founded by ex-DeepMind scientist David Silve》](../../blogs/%40wallstengine%20%28Wall%20St%20Engine%29%EF%BC%9AIneffable%20Intelligence%2C%20founded%20by%20ex-DeepMind%20scientist%20David%20Silve.md)）
- `not_disclosed`：Ineffable Intelligence 截至目前未公开任何模型权重、技术论文基准分数、Simulated Universes 仿真器架构规范，以及 Grace Blackwell / Vera Rubin 算力采购卡数与交付时间表。（关联：[《@wallstengine (Wall St Engine)：Ineffable Intelligence, founded by ex-DeepMind scientist David Silve》](../../blogs/%40wallstengine%20%28Wall%20St%20Engine%29%EF%BC%9AIneffable%20Intelligence%2C%20founded%20by%20ex-DeepMind%20scientist%20David%20Silve.md)）

- [《PhySpark: Physics-Aligned Post-Training for Video World Models》](../../blogs/PhySpark_%20Physics-Aligned%20Post-Training%20for%20Video%20World%20Models.md)：基于 arXiv:2612.08573v1 完整 HTML 正文与附录 A–G 及 PDF 首页隶属核验完成拆解：PhySpark 以 11.29 小时 Isaac Sim / PhysX 刚体仿真和 4D 几何 VAE + 共享 DiT 定向注意力实现推理零 3D 分支物理对齐，使 16B Cosmos 3 Nano 在 Physics-IQ Solid Mechanics 追平 64B Cosmos 3 Super（58.24 vs 57.74），并使冻结骨干 RoboTwin 2.0 七任务均值提升 8.6 个百分点；同时完整记录流体/光学/热学负迁移与开源/算力缺口。
- [《Data Scaling Laws for End-to-End Autonomous Driving》](../../blogs/Data%20Scaling%20Laws%20for%20End-to-End%20Autonomous%20Driving.md)：已穿透核查 NVIDIA Research 出版物主页及对应的 IEEE/CVF CVPR 2025 Workshop on Autonomous Driving (WAD) 与 arXiv:2504.04338 一手全文（15 页、11 图、4 表），完整补齐了 10 位作者与机构归属、研究领域分类、16–8192 小时数据构建、ResNet-18/50 骨干网与 Cross-Attention 架构、M1–M4 标度律拟合参数、外推数据需求测算及 NVIDIA DRIVE Sim 闭环 MDBF 实验细节，并核实了未覆盖主体 Marco Pavone 的学术与产业履历。
- [《@wallstengine (Wall St Engine)：Ineffable Intelligence, founded by ex-DeepMind scientist David Silve》](../../blogs/%40wallstengine%20%28Wall%20St%20Engine%29%EF%BC%9AIneffable%20Intelligence%2C%20founded%20by%20ex-DeepMind%20scientist%20David%20Silve.md)：已从二次触发线索 @wallstengine (Wall St Engine) 推文穿透至六项上游一手/权威信源：Ineffable Intelligence 官网宣言与 David Silver 2026-01-15 创始人备忘录、Sequoia Capital 领投官宣（2026-04-27）、英国科学创新与技术部（DSIT）Sovereign AI 与 British Business Bank 联合投资公告（2026-04-27）、Ineffable 与 NVIDIA 联合工程合作公告（2026-05-13）、David Silver 与 Richard S. Sutton《Welcome to the Era of Experience》PDF 全文，以及 TechCrunch 转引 Wired 的交易金额报道。Goodwin 律所稿（403）与英国 Companies House（502）不可直读，已在 gaps 如实记录。
