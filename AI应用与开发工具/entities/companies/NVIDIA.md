# NVIDIA

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：论文主导研究机构官网。 母体研发代码主页
- 关联账号与官方入口：
  - GitHub（NVIDIA）：[账号主页](https://github.com/NVIDIA) · 登记对象 `digest-publisher-65ef5c23b84176ec543431db` — 母体研发代码主页
  - Official Website（NVIDIA）：[机构／作者主页](https://www.nvidia.com/) · 登记对象 `digest-publisher-479f42ca565a93f3c71cd2a0` — 论文主导研究机构官网。

<!-- curated-profile:begin -->
## 0. 机器人与物理 AI 组织架构与信源矩阵（2025–2026 核实层级）

> [!IMPORTANT]
> 核心分权格局（三台计算机架构 × Research 并行实验室）：NVIDIA 的物理 AI 版图按三台计算机切分为三条独立商业 P&L 线与五大研究分支——训练与开源模型软件底座（[Kari Briski](https://blogs.nvidia.com/blog/author/kbriski/) 主抓企业软件与 Nemotron 工具链）、Omniverse / Cosmos 仿真与世界模型底座（[Rev Lebaredian](https://x.com/RevLebaredian) 管第二台计算机物理仿真、[Ming-Yu Liu](https://mingyuliu.net/) 管 Cosmos 世界基础模型）、Jetson (Orin/Thor) 端侧商业生态（[Deepu Talla](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Deepu%20Talla.md) 统筹 P&L，[Murali Gopalakrishna](#0-机器人与物理-ai-组织架构与信源矩阵20252026-核实层级)、[Spencer Huang](https://developer-blogs.nvidia.com/author/shuang/)、[Amit Goel](https://blogs.nvidia.com/blog/author/agoel/) 分工推进工业客户、SDK 产品化与安全生态）；研发侧则由 NVIDIA Research 下设 [GEAR](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/NVIDIA%20GEAR%20Lab.md)、DIR（Cosmos）、[LPR](../labs/NVIDIA%20LPR%20Lab.md)、SRL 与 ASPIRE 五大实验室并行突破。

| 层级与板块 | 核心负责人 | 核实头衔（2025–2026） | 核心职责与代表项目 | 与他组边界及对应信源 |
| --- | --- | --- | --- | --- |
| 商业产品与端侧生态（P&L） | [Deepu Talla](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Deepu%20Talla.md) | VP of Robotics and Edge AI | 统筹 Jetson（Orin/Thor）、Isaac 商业软件平台与 Metropolis，主抓开发者生态与边缘芯片出货 | 管商业战略与第三台计算机生态，不直接带基础算法实验室；主源 [X @deeputalla](https://x.com/deeputalla) / [UT Austin](https://ece.utexas.edu/people/alumni/deepu-talla)（probation），协同 [Robotics Blog RSS](https://blogs.nvidia.com/blog/category/robotics/feed/) |
| 商业产品与端侧生态（P&L） | Murali Gopalakrishna | GM of Robotics & Autonomous Machines | 主导工业制造生态落地（如联合 FANUC 推进产线物理 AI） | 偏工业客户与系统集成交付；已在信源库登记（probation），经 NVIDIA 官方公告与开发者博客巡检跟踪 |
| 商业产品与端侧生态（P&L） | [Spencer Huang](https://developer-blogs.nvidia.com/author/shuang/) | Director of Product Management, Robotics | 统筹机器人软件栈产品化，打通 Isaac 仿真、合成数据与 GR00T 产品路线 | 负责科研成果向商用 SDK 转化；主源 [Developer Blog 作者页](https://developer-blogs.nvidia.com/author/shuang/)（probation）与 [Dev Blog RSS](https://devblogs.nvidia.com/feed/) |
| 商业产品与端侧生态（P&L） | [Amit Goel](https://blogs.nvidia.com/blog/author/agoel/) | Head of Robotics Ecosystem & Edge AI Product | 负责 Jetson 产品线管理、Isaac 全球开发者社区与物理 AI 安全架构 | 聚焦硬件产品定义与开发者运营；主源 [NVIDIA Blog 作者页](https://blogs.nvidia.com/blog/author/agoel/)（probation） |
| 仿真与数字孪生平台底座 | [Rev Lebaredian](https://x.com/RevLebaredian) | VP of Omniverse and Simulation Technology | 统筹 Omniverse、OpenUSD 与 Mega 蓝图，掌管第二台计算机仿真底座与 Isaac Sim 协同 | 管通用 3D 物理仿真与工业数字孪生，服务机器人也服务工厂；主源 [X @RevLebaredian](https://x.com/RevLebaredian) / [Blog 作者页](https://blogs.nvidia.com/blog/author/rlebaredian/)（probation） |
| 软件与开源大模型底座 | [Kari Briski](https://blogs.nvidia.com/blog/author/kbriski/) | VP of Generative AI Software & Enterprise | 统筹企业级 AI 软件栈与 Nemotron 等开源模型工具链 | 支撑上层智能体与工厂推理软件接口；主源 [NVIDIA Blog 作者页](https://blogs.nvidia.com/blog/author/kbriski/)（probation） |
| Research · 具身基础模型 | [Jim Fan (范麟熙)](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Jim%20Fan.md) / [Yuke Zhu (朱玉可)](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/people/Yuke%20Zhu.md) | GEAR Lab 联合负责人（Director & Distinguished Scientist） | 主导 Project GR00T（GR00T N1 / 1.7 / GR00T 2 WAM）、SONIC 全身控制与 RoboTTT | 主攻通用人形/跨本体基础模型与人类视频预训练；主源 [NVIDIA GEAR Lab](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/NVIDIA%20GEAR%20Lab.md)（approved）、[X @DrJimFan](https://x.com/DrJimFan)、[yukezhu.me](https://yukezhu.me/)、[NVlabs](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/NVlabs.md) |
| Research · 世界基础模型 | [Ming-Yu Liu (刘明宇)](https://mingyuliu.net/) | VP of Research | 领衔 Deep Imagination 组与 Cosmos 世界基础模型（视频预测与物理因果仿真） | 为机器人和自动驾驶提供通用世界预测底座；主源 [DIR Lab](https://research.nvidia.com/labs/dir/) / [mingyuliu.net](https://mingyuliu.net/) / [GitHub @mingyuliutw](https://github.com/mingyuliutw)（probation） |
| Research · 视觉感知与加速 | [Jan Kautz](https://research.nvidia.com/person/jan-kautz) | VP of Learning and Perception Research (LPR) | 领衔 LPR Lab，主攻多模态 VLM（Eagle/NVILA）、感知解码加速（VFlash）与视觉规划 | 偏视觉感知、VLM 与系统 1 推理加速；主源 [NVIDIA LPR Lab](../labs/NVIDIA%20LPR%20Lab.md) / [Jan Kautz](https://research.nvidia.com/person/jan-kautz)（probation） |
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
- 研究分支与高管视角簇（`approved` / `probation` / `lens`）：[NVIDIA GEAR Lab](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/NVIDIA%20GEAR%20Lab.md) 已达 `approved`；[NVIDIA LPR Lab](../labs/NVIDIA%20LPR%20Lab.md)、[NVlabs](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/NVlabs.md)、DIR、SRL、ASPIRE 及上述 11 条组织板块核心负责人、离任分拆主体均已通过组织血统进入 [信源库](../../../研究工具与信源/信源库.md) `probation` 观测池，按每日巡检积累实证后晋升。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← [Cerebras Systems Inc.](../../../%E5%88%86%E5%B8%83%E5%BC%8F%E8%AE%A1%E7%AE%97/entities/companies/Cerebras%20Systems%20Inc..md) · 竞争 / 对标（rule_verified/verified）
- ← [NVIDIA GEAR Lab](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/NVIDIA%20GEAR%20Lab.md) · 任职 / 隶属 · Research（decision1_verified/verified）
- ← [NVIDIA LPR Lab](../labs/NVIDIA%20LPR%20Lab.md) · 任职 / 隶属 · Research（rule_verified/verified）
- ← [Johan Bjorck](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Johan%20Bjorck.md) · 任职 / 隶属 · 核心研究员（rule_verified/verified）
- → [Factory](../companies/Factory.md) · 投资 / 领投 [2025-09-25..至今]（rule_verified/verified）
- → New York University · 合作 / 联合研发 [2025-04-06..至今]（rule_verified/verified）
- ← [光轮智能（Lightwheel）](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/companies/%E5%85%89%E8%BD%AE%E6%99%BA%E8%83%BD%EF%BC%88Lightwheel%EF%BC%89.md) · 联合推进 Isaac Lab / RoboFinals 与 Newton 物理仿真生态（decision1_verified/verified）
- → [Anthropic](../companies/Anthropic.md) · 投资 / 领投 · \$10B Class N private placement（rule_verified/verified）
- → [University of Toronto](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/University%20of%20Toronto.md) · 合作 / 联合研发 [2025-04-06..至今]（rule_verified/verified）
- → [星动纪元](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/companies/%E6%98%9F%E5%8A%A8%E7%BA%AA%E5%85%83.md) · 合作 / 联合研发 · Dexterous hand / humanoid demo hardware（decision1_verified/verified）
- ← [Zhiqi Li](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Zhiqi%20Li.md) · 任职 / 隶属（rule_verified/verified）
- → [SB Energy](../../../%E5%88%86%E5%B8%83%E5%BC%8F%E8%AE%A1%E7%AE%97/entities/companies/SB%20Energy.md) · 合作 / 联合研发 · Pike County 园区租赁残值担保（rule_verified/verified）
- ← [Jinwei Gu](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Jinwei%20Gu.md) · 任职 / 隶属 · Research Lead（rule_verified/verified）
- → [Anthropic](../companies/Anthropic.md) · 投资 / 领投 · \$10.0B [2026-11-17..至今]（rule_verified/verified）
- ← [Jensen Huang](../../../AI%E4%BA%A7%E4%B8%9A%E4%B8%8E%E5%95%86%E4%B8%9A/entities/people/Jensen%20Huang.md) · 创立 · Co-founder [1993-04-05..至今]（rule_verified/verified）
- → [PhysicsX](../companies/PhysicsX.md) · 投资 / 领投 · \$20M · Series B Extension [2025-11-19..至今]（rule_verified/verified）
- ← Harvey C. Jones · 任职 / 隶属 · Chair of the Board (since 2026-11-11); Director since 1993 [1993-01-01..至今]（rule_verified/verified）
- ← [Shuang Wu](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/people/Shuang%20Wu.md) · 任职 / 隶属 · Researcher（rule_verified/verified）
- → Starcloud · 投资 / 领投（decision1_verified/verified）
- ← [NVIDIA Seattle Robotics Lab](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/NVIDIA%20Seattle%20Robotics%20Lab.md) · 任职 / 隶属 · Research Lab（rule_verified/verified）
- ← Devansh Bisla · 任职 / 隶属（rule_verified/verified）
- ← [Neil Ashton](../people/Neil%20Ashton.md) · 任职 / 隶属 · Distinguished Engineer（曾任） [已离任/曾任]（rule_verified/verified）
- → [Stanford University](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/Stanford%20University.md) · 合作 / 联合研发 · Cosmos Policy · joint\_research [2026-01-22..至今]（rule_verified/verified）
- ← Alexander Popov · 任职 / 隶属（rule_verified/verified）
- ← [The Prompting Company](../../../AI%E4%BA%A7%E4%B8%9A%E4%B8%8E%E5%95%86%E4%B8%9A/entities/companies/The%20Prompting%20Company.md) · 供应 / 服务（rule_verified/verified）
- ← Michigan State University · 合作 / 联合研发 · SP-VTP / EgoSPT / SPOT · joint\_research（rule_verified/verified）
- ← Mariusz Bojarski · 任职 / 隶属（rule_verified/verified）
- → Disney Research · 合作 / 联合研发 · Newton联合发起（decision1_verified/verified）
- ← [Grace Lam](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Grace%20Lam.md) · 任职 / 隶属 · Researcher（rule_verified/verified）
- ← [Hongyuan Yuan](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/people/Hongyuan%20Yuan.md) · 任职 / 隶属 · Researcher / Corresponding Author（rule_verified/verified）
- ← [Yuke Zhu](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Yuke%20Zhu.md) · 任职 / 隶属 · 共同导师（rule_verified/verified）
- ← [Yunhao Ge](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Yunhao%20Ge.md) · 任职 / 隶属 · NVIDIA Research (Co-author on VLA-Thinker)（曾任） [已离任/曾任 · 截止 2026-03-15]（rule_verified/verified）
- ← [Arista Networks](../../../%E5%88%86%E5%B8%83%E5%BC%8F%E8%AE%A1%E7%AE%97/entities/companies/Arista%20Networks.md) · 竞争 / 对标 · NVLink / Spectrum-X Scale-Up 与后端互联 · AI backend Scale-Up and Scale-Out networking（rule_verified/verified）
- ← [Deming Li](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/people/Deming%20Li.md) · 任职 / 隶属 · Research Intern (PhySpark)（曾任） [已离任/曾任]（rule_verified/verified）
- ← [Skild AI](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/companies/Skild%20AI.md) · 合作 / 联合研发 · GPU-accelerated simulation solvers / Newton · Physical AI / Cosmos / Isaac Lab / Newton GPU solvers / Foxconn Blackwell assembly（rule_verified/verified）
- ← [Nikita Rudin](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Nikita%20Rudin.md) · 任职 / 隶属 · Research Scientist（曾任） [已离任/曾任]（rule_verified/verified）
- ← Alperen Degirmenci · 任职 / 隶属（rule_verified/verified）
- ← NVentures · 任职 / 隶属 · Corporate Venture Arm（rule_verified/verified）
- → [Trajectory](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/companies/Trajectory.md) · 投资 / 领投 · participant · Series A [2026-10-15..至今]（rule_verified/verified）
- → [Mercor](../companies/Mercor.md) · 投资 / 领投 · Series D [2026-11-10..至今]（rule_verified/verified）
- ← [Jensen Huang](../../../AI%E4%BA%A7%E4%B8%9A%E4%B8%8E%E5%95%86%E4%B8%9A/entities/people/Jensen%20Huang.md) · 任职 / 隶属 · President, CEO & Board Director [1993-04-05..至今]（rule_verified/verified）
- ← Linxi "Jim" Fan · 任职 / 隶属 · 共同导师（rule_verified/verified）
- ← Urs Muller · 任职 / 隶属（rule_verified/verified）
- ← Colette M. Kress · 任职 / 隶属 · EVP & CFO (Interim CEO 2026-11-11..2026-11-22) [2013-09-01..至今]（rule_verified/verified）
- ← [Jiafei Duan](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Jiafei%20Duan.md) · 任职 / 隶属 · Research Scientist, Agentic Robot Intelligence Laboratory (ARIEL), Singapore（rule_verified/verified）
- ← [Kaushil Kundalia](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Kaushil%20Kundalia.md) · 任职 / 隶属 · Early Member, GR00T Team（曾任） [已离任/曾任]（rule_verified/verified）
- ← [Yilun Du](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/people/Yilun%20Du.md) · 任职 / 隶属 · Researcher（rule_verified/verified）
- ← Boris Ivanovic · 任职 / 隶属（rule_verified/verified）
- ← [Ming-Yu Liu (刘明宇)](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Ming-Yu%20Liu.md) · 任职 / 隶属 · VP of Research（rule_verified/verified）
- ← [UT Austin](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/UT%20Austin.md) · 合作 / 联合研发 · SimScale · joint\_research（rule_verified/verified）
- → UCSD · 合作 / 联合研发 · Vesta（rule_verified/verified）
- → UIUC · 合作 / 联合研发 · Vesta（rule_verified/verified）
- ← [UC Berkeley](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/companies/UC%20Berkeley.md) · 合作 / 联合研发 · VABAR · joint\_research（rule_verified/verified）
- → [Elorian](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/companies/Elorian.md) · 投资 / 领投 · Seed Investor（rule_verified/verified）
- ← [Marco Pavone](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/people/Marco%20Pavone.md) · 任职 / 隶属（rule_verified/verified）
- → [Cognition](../companies/Cognition.md) · 供应 / 服务（rule_verified/verified）
- ← Spencer Huang · 任职 / 隶属 · Director of Product Management, Robotics（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### NVIDIA/NeMo-Retriever — NeMo Retriever Library is a scalable, performance-oriented document content and metadata extraction microservice. NeMo Retriever Library uses specialized NVIDIA NIM microservices to find, contextualize, and extract text, tables, charts and images that you can use in downstream generative applications.

2026-12-19 · 来源：NVIDIA · 状态：已整理

原文留档（待 V4/V3 导读） · [一手原站](https://github.com/NVIDIA/NeMo-Retriever) · [本地原件](../../../../raw/cd7b212444e8602358ce4bc612958ebc1900f1821d72818c0c93d345d70060e0) · 固定版本 `digest-material-cd7b212444e8602358ce4bc612958ebc1900f1821d72818c0c93d345d70060e0@1`

> NVIDIA/NeMo-Retriever — NeMo Retriever Library is a scalable, performance-oriented document content and metadata extraction microservice.

> 【信源巡检核心摘要】 GitHub 仓库更新：NeMo Retriever Library is a scalable, performance-oriented document content and metadata extraction microservice.

关联一手材料：

- NVIDIA/NeMo-Retriever — NeMo Retriever Library is a scalable, performance-oriented document content and metadata extraction microservice. NeMo Retriever Library uses specialized NVIDIA NIM microservices to find, contextualize, and extract text, tables, charts and images that you can use in downstream generative applications.（NVIDIA）· [原站](https://github.com/NVIDIA/NeMo-Retriever) · [本地原件](../../../../raw/cd7b212444e8602358ce4bc612958ebc1900f1821d72818c0c93d345d70060e0) · 版本 `digest-material-cd7b212444e8602358ce4bc612958ebc1900f1821d72818c0c93d345d70060e0@1`
  > NVIDIA/NeMo-Retriever — NeMo Retriever Library is a scalable, performance-oriented document content and metadata extraction microservice. — 原文提取

### Run Any Inference Engine in Its Own Container with a More Modular Dynamo

2026-12-18 · 来源：NVIDIA · 状态：已整理

原文留档（待 V4/V3 导读） · [一手原站](https://developer.nvidia.com/blog/run-any-inference-engine-in-its-own-container-with-a-more-modular-dynamo/) · [本地原件](../../../../raw/23e282c46341c556cdd5a6aa658748131ffc0253cadfc786ceb01589a9d11654) · 固定版本 `digest-material-23e282c46341c556cdd5a6aa658748131ffc0253cadfc786ceb01589a9d11654@1`

> 【信源巡检核心摘要】 An optimization in vLLM, SGLang, or NVIDIA TensorRT-LLM can help the same GPUs generate more tokens per second. How much of that gain reaches users depends on...

关联一手材料：

- Run Any Inference Engine in Its Own Container with a More Modular Dynamo（NVIDIA）· [原站](https://developer.nvidia.com/blog/run-any-inference-engine-in-its-own-container-with-a-more-modular-dynamo/) · [本地原件](../../../../raw/23e282c46341c556cdd5a6aa658748131ffc0253cadfc786ceb01589a9d11654) · 版本 `digest-material-23e282c46341c556cdd5a6aa658748131ffc0253cadfc786ceb01589a9d11654@1`
  > 【信源巡检核心摘要】 An optimization in vLLM, SGLang, or NVIDIA TensorRT-LLM can help the same GPUs generate more tokens per second. How much of that gain reaches users depends on... — 原文提取

### NVIDIA/NOCA — NVIDIA Open Computer Agent (NOCA): a computer-use agent and CLI for desktop, browser, and terminal workflows on isolated target machines.

2026-12-18 · 来源：NVIDIA · 状态：已整理

原文留档（待 V4/V3 导读） · [一手原站](https://github.com/NVIDIA/NOCA) · [本地原件](../../../../raw/e1004c03e52ad4e863ed875d5900196b5ce4013c8a247955c9bdae65ee04b16f) · 固定版本 `digest-material-e1004c03e52ad4e863ed875d5900196b5ce4013c8a247955c9bdae65ee04b16f@1`

> NVIDIA/NOCA — NVIDIA Open Computer Agent (NOCA): a computer-use agent and CLI for desktop, browser, and terminal workflows on isolated target machines.

关联一手材料：

- NVIDIA/NOCA — NVIDIA Open Computer Agent (NOCA): a computer-use agent and CLI for desktop, browser, and terminal workflows on isolated target machines.（NVIDIA）· [原站](https://github.com/NVIDIA/NOCA) · [本地原件](../../../../raw/e1004c03e52ad4e863ed875d5900196b5ce4013c8a247955c9bdae65ee04b16f) · 版本 `digest-material-e1004c03e52ad4e863ed875d5900196b5ce4013c8a247955c9bdae65ee04b16f@1`
  > NVIDIA/NOCA — NVIDIA Open Computer Agent (NOCA): a computer-use agent and CLI for desktop, browser, and terminal workflows on isolated target machines. — 原文提取

### NVIDIA/aslo — Agentic System Level Optimizer: AI agents that iteratively optimize CPU/GPU software, profiling and benchmarking each candidate in containers.

2026-12-16 · 来源：NVIDIA · 状态：已整理

原文留档（待 V4/V3 导读） · [一手原站](https://github.com/NVIDIA/aslo) · [本地原件](../../../../raw/265a5b6f9309582eff4c79baffb8ff5022d20f3d5f7c62dd3d2e942dc38b089d) · 固定版本 `digest-material-265a5b6f9309582eff4c79baffb8ff5022d20f3d5f7c62dd3d2e942dc38b089d@1`

> NVIDIA/aslo — Agentic System Level Optimizer: AI agents that iteratively optimize CPU/GPU software, profiling and benchmarking each candidate in containers.

关联一手材料：

- NVIDIA/aslo — Agentic System Level Optimizer: AI agents that iteratively optimize CPU/GPU software, profiling and benchmarking each candidate in containers.（NVIDIA）· [原站](https://github.com/NVIDIA/aslo) · [本地原件](../../../../raw/265a5b6f9309582eff4c79baffb8ff5022d20f3d5f7c62dd3d2e942dc38b089d) · 版本 `digest-material-265a5b6f9309582eff4c79baffb8ff5022d20f3d5f7c62dd3d2e942dc38b089d@1`
  > NVIDIA/aslo — Agentic System Level Optimizer: AI agents that iteratively optimize CPU/GPU software, profiling and benchmarking each candidate in containers. — 原文提取

### [NVIDIA CANTO：原生 NURBS 几何 Transformer 神经算子与可微 CAD 逆向气动优化](../../blogs/NVIDIA%E6%96%B0%E6%A8%A1%E5%9E%8B%E6%9E%B6%E6%9E%84CANTO%EF%BC%9A%E8%B7%B3%E8%BF%87%E6%A0%BC%E5%BC%8F%E8%BD%AC%E6%8D%A2%EF%BC%8C%E7%9B%B4%E6%8E%A5%E5%9F%BA%E4%BA%8E%E5%8F%AF%E7%BC%96%E8%BE%91CAD%E9%A2%84%E6%B5%8B%E4%BB%BF%E7%9C%9F%E7%BB%93%E6%9E%9C.md)

2026-12-09 · 来源：NVIDIA Research AI-Aided Engineering (arXiv:2609.36806) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/NVIDIA%E6%96%B0%E6%A8%A1%E5%9E%8B%E6%9E%B6%E6%9E%84CANTO%EF%BC%9A%E8%B7%B3%E8%BF%87%E6%A0%BC%E5%BC%8F%E8%BD%AC%E6%8D%A2%EF%BC%8C%E7%9B%B4%E6%8E%A5%E5%9F%BA%E4%BA%8E%E5%8F%AF%E7%BC%96%E8%BE%91CAD%E9%A2%84%E6%B5%8B%E4%BB%BF%E7%9C%9F%E7%BB%93%E6%9E%9C.md) · [微信原件](../../../../raw/fa89134c15065c4220d6285fe02c35dd2a6b4df3c9c849392eae87e166a2a87b) · 固定版本 `digest-material-fa89134c15065c4220d6285fe02c35dd2a6b4df3c9c849392eae87e166a2a87b@1`

> 当前基于AI代理模型在求解时，已经可以将数天的计算压缩到很短，但在几何模型输入AI模型前，还是免不了将模型转为网格、点云、体素等格式的预处理工作，耗费不少的时间，还可能对仿真结果造成影响。

> 为加速这一过程，NVIDIA公布了他们近期的研究成果：CANTO架构的模型，直接读取可编辑的CAD文件，跳过格式转换过程，预测仿真结果。

关联一手材料：

- CANTO: CAD-Native Transformer Operators for AI-Aided Engineering (Project Page)（NVIDIA Research (AI-Aided Engineering)）· [原站](https://research.nvidia.com/labs/aie/canto/) · [本地原件](../../../../raw/146381655085265e2f93828e3e5fae36bce753b22e20c1def67936824b5e8c0c) · 版本 `digest-material-146381655085265e2f93828e3e5fae36bce753b22e20c1def67936824b5e8c0c@1`
  > Predict aerodynamic fields directly from parametric CAD, then use gradients to improve the design. — 原文提取
- CANTO: CAD-Native Transformer Operators for AI-Aided Engineering (arXiv:2609.36806)（NVIDIA Research (Daniel Leibovici, Jean Kossaifi et al.)）· [原站](https://arxiv.org/abs/2609.36806) · [本地原件](../../../../raw/94e30f77fa8c52e6a6aafdd8dee920a6f4e97b23237c0e7156520cb61798ed4b) · 版本 `digest-material-94e30f77fa8c52e6a6aafdd8dee920a6f4e97b23237c0e7156520cb61798ed4b@1`
  > Modern engineering systems, from automobiles to aircraft, are designed by using precise, continuous parametric computer-aided design (CAD) models. — 原文提取

### [NVIDIA CPU-ARC 论文拆解：语义函数编译缓存实现至高 291× 云端折算降本与端侧边界](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E6%83%8A%E4%BA%BA%E8%AE%BA%E6%96%87%E5%BC%95%E7%88%86%E7%A1%85%E8%B0%B7%EF%BC%9AAI%E6%8E%A8%E7%90%86%E6%88%90%E6%9C%AC%E6%9A%B4%E9%99%8D291%E5%80%8D%EF%BC%81%E5%8F%AA%E9%9D%A0CPU%E7%AB%9F%E5%8F%8D%E8%B6%85Opus.md)

2026-11-28 · 来源：NVIDIA LPR Lab (arXiv:2611.09891) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E6%83%8A%E4%BA%BA%E8%AE%BA%E6%96%87%E5%BC%95%E7%88%86%E7%A1%85%E8%B0%B7%EF%BC%9AAI%E6%8E%A8%E7%90%86%E6%88%90%E6%9C%AC%E6%9A%B4%E9%99%8D291%E5%80%8D%EF%BC%81%E5%8F%AA%E9%9D%A0CPU%E7%AB%9F%E5%8F%8D%E8%B6%85Opus.md) · [微信原件](../../../../raw/be551686598537bf1885c624420a7061b189a5187e6b78e6cb516574f111ebeb) · 固定版本 `digest-material-be551686598537bf1885c624420a7061b189a5187e6b78e6cb516574f111ebeb@1`

> 在这篇编号为 arXiv:2611.09891 的论文里，Pavlo Molchanov 与 Peter Belcak 等五位研究员抛出了一套名为 CPU-ARC（智能体推理缓存） 的新架构。 结论极其反直觉：把顶级大模型昂贵的“思考过程”直接编译成普通 CPU 代码； 之后遇到同类问题，哪怕题面改了措辞、换了数字，也不再呼叫大模型，直接在 CPU 上跑代码求解。

> 但在本来就很便宜的 GSM8K 小学数学题上，单次解题才 1 美分，构建却要花掉 0.85 美元（贵了 83.7 倍），你必须把同一类题重复跑够 90 次以上才能回本！ 如果是只问一次的开放式问题，用这套方案纯粹是赔本赚吆喝。

关联一手材料：

- CPU-ARC: Agentic Reasoning Caching for on-CPU Reasoning Reuse (arXiv:2611.09891v1)（NVIDIA LPR Lab）· [原站](https://arxiv.org/abs/2611.09891) · [本地原件](../../../../raw/48a053f55cfad8f77c1dd67c130342e93d07018b69fa1c9671e2e9719ff907b7) · 版本 `digest-material-48a053f55cfad8f77c1dd67c130342e93d07018b69fa1c9671e2e9719ff907b7@1`
  > Large language models re-invent the wheel all the time. They conflate task-solving with the execution of the solutions, which forces them to solve every problem from scratch. — 原文提取

### [NVIDIA Auto Ontology 是什麼？拆解 Text-to-SQL Agent 的程式與 LLM 邊界](../../blogs/NVIDIA%20Auto%20Ontology%20%E6%98%AF%E4%BB%80%E9%BA%BC%EF%BC%9F%E6%8B%86%E8%A7%A3%20Text-to-SQL%20Agent%20%E7%9A%84%E7%A8%8B%E5%BC%8F%E8%88%87%20LLM%20%E9%82%8A%E7%95%8C.md)

2026-11-13 · 来源：NVIDIA (auto-ontology & auto-ontology-eval) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/NVIDIA%20Auto%20Ontology%20%E6%98%AF%E4%BB%80%E9%BA%BC%EF%BC%9F%E6%8B%86%E8%A7%A3%20Text-to-SQL%20Agent%20%E7%9A%84%E7%A8%8B%E5%BC%8F%E8%88%87%20LLM%20%E9%82%8A%E7%95%8C.md) · [微信原件](../../../../raw/d57023a0925229bc822eb457ffb5a57eb21cc4549877118e7127ea7b5c5d31f4) · 固定版本 `digest-material-d57023a0925229bc822eb457ffb5a57eb21cc4549877118e7127ea7b5c5d31f4@1`

> 本文目錄這個系列如何閱讀？Auto Ontology 解決什麼問題？Auto Ontology 的架構由哪些部分組成？哪些決策交給程式，哪些交給 LLM？這條邊界為什麼需要 domain knowledge？Prompt、Context、Harness 各自如何實作？Prompt Engineering Context Engineering Harness Engineering哪些做法可以沿用到其他領域？

> 假設題目是這樣：設計一個系統，讓 agent 回答企業資料庫的問題。資料散在幾十張命名混亂的表裡，答案必須可信，無法回答時必須明確說明。

关联一手材料：

- NVIDIA/auto-ontology: Open-Source Enterprise Semantic Layer & Ontology-Grounded Text-to-SQL Framework（NVIDIA）· [原站](https://github.com/NVIDIA/auto-ontology) · [本地原件](../../../../raw/321fc0eb09d343a1319d67e96f8da96938279de32b1de7e4b4f50eaf1339142e) · 版本 `digest-material-321fc0eb09d343a1319d67e96f8da96938279de32b1de7e4b4f50eaf1339142e@1`
  > Agents can retrieve documents and query databases, but reliability gates agentic analytics: a revenue metric answered faster is worth nothing if the number is wrong. — 原文提取
- NVIDIA/auto-ontology-eval: Deterministic Text-to-SQL Ontology Evaluation Harness（NVIDIA）· [原站](https://github.com/NVIDIA/auto-ontology-eval) · [本地原件](../../../../raw/3cc59e2a68cd484573a410060a17b9364997859e3e6aab3069528c6e1f853d9d) · 版本 `digest-material-3cc59e2a68cd484573a410060a17b9364997859e3e6aab3069528c6e1f853d9d@1`
  > the ones it broke, so you can see where the difference comes from. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 💬 追问与核查：《NVIDIA CPU-ARC 论文拆解：语义函数编译缓存实现至高 291× …》

- 真？有什么前提限制呢

关联文章：[《NVIDIA CPU-ARC 论文拆解：语义函数编译缓存实现至高 291× 云端折算降本与端侧边界》](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E6%83%8A%E4%BA%BA%E8%AE%BA%E6%96%87%E5%BC%95%E7%88%86%E7%A1%85%E8%B0%B7%EF%BC%9AAI%E6%8E%A8%E7%90%86%E6%88%90%E6%9C%AC%E6%9A%B4%E9%99%8D291%E5%80%8D%EF%BC%81%E5%8F%AA%E9%9D%A0CPU%E7%AB%9F%E5%8F%8D%E8%B6%85Opus.md)

> 追查结论摘要：观点：CPU-ARC 将前沿推理轨迹编译为 Python 语义函数，云价折算降本 16.3×–291.1×，在线仅靠本地 CPU 与微调 1B 小模型复用且 AIME '25/'26 反超 Opus 4.5，但需 13–90 次调用回本且缺端侧延迟实测。

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：arXiv:2609.36806 与 NVIDIA Research CANTO 项目页尚未开源模型推理代码、预训练权重及 NURBS boundary-first untrimming 脚本，外部暂无法直接复现 Table 1 与 Table 11 耗时。 [线索](https://arxiv.org/abs/2609.36806)（关联：[《NVIDIA CANTO：原生 NURBS 几何 Transformer 神经算子与可微 CAD 逆向气动优化》](../../blogs/NVIDIA%E6%96%B0%E6%A8%A1%E5%9E%8B%E6%9E%B6%E6%9E%84CANTO%EF%BC%9A%E8%B7%B3%E8%BF%87%E6%A0%BC%E5%BC%8F%E8%BD%AC%E6%8D%A2%EF%BC%8C%E7%9B%B4%E6%8E%A5%E5%9F%BA%E4%BA%8E%E5%8F%AF%E7%BC%96%E8%BE%91CAD%E9%A2%84%E6%B5%8B%E4%BB%BF%E7%9C%9F%E7%BB%93%E6%9E%9C.md)）
- `pending_verification`：CANTO 仅在汽车与飞机外气动定常 CFD 基准完成评测，尚未在三维结构力学、流固耦合及无参数树旧工业装配体上验证去裁剪与梯度逆向设计的工程可用性。 [线索](https://research.nvidia.com/labs/aie/canto/)（关联：[《NVIDIA CANTO：原生 NURBS 几何 Transformer 神经算子与可微 CAD 逆向气动优化》](../../blogs/NVIDIA%E6%96%B0%E6%A8%A1%E5%9E%8B%E6%9E%B6%E6%9E%84CANTO%EF%BC%9A%E8%B7%B3%E8%BF%87%E6%A0%BC%E5%BC%8F%E8%BD%AC%E6%8D%A2%EF%BC%8C%E7%9B%B4%E6%8E%A5%E5%9F%BA%E4%BA%8E%E5%8F%AF%E7%BC%96%E8%BE%91CAD%E9%A2%84%E6%B5%8B%E4%BB%BF%E7%9C%9F%E7%BB%93%E6%9E%9C.md)）
- `not_disclosed`：arXiv:2611.09891v1 与 Project Moonshot: LFI 主页均未开源 CPU-ARC 运行时框架、Builder 提示词模板、微调后的 Llama 3.2 1B 权重或合成微调数据集，外部暂无法一键复现 Table 2 指标。 [线索](https://arxiv.org/abs/2611.09891)（关联：[《NVIDIA CPU-ARC 论文拆解：语义函数编译缓存实现至高 291× 云端折算降本与端侧边界》](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E6%83%8A%E4%BA%BA%E8%AE%BA%E6%96%87%E5%BC%95%E7%88%86%E7%A1%85%E8%B0%B7%EF%BC%9AAI%E6%8E%A8%E7%90%86%E6%88%90%E6%9C%AC%E6%9A%B4%E9%99%8D291%E5%80%8D%EF%BC%81%E5%8F%AA%E9%9D%A0CPU%E7%AB%9F%E5%8F%8D%E8%B6%85Opus.md)）
- `not_disclosed`：论文全文未披露实际端到端推理延迟（如复杂科学题在本地 CPU 运行 EmbeddingGemma 300M 与 Llama 3.2 1B 消耗 1.8 万输入 Token 的实测耗时），亦未在低于 1,000 美元、40 瓦端侧硬件上实测能耗与吞吐，Table 2 成本按 2026 年 3 月云端 API 零售价估算。 [线索](https://arxiv.org/html/2611.09891v1)（关联：[《NVIDIA CPU-ARC 论文拆解：语义函数编译缓存实现至高 291× 云端折算降本与端侧边界》](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E6%83%8A%E4%BA%BA%E8%AE%BA%E6%96%87%E5%BC%95%E7%88%86%E7%A1%85%E8%B0%B7%EF%BC%9AAI%E6%8E%A8%E7%90%86%E6%88%90%E6%9C%AC%E6%9A%B4%E9%99%8D291%E5%80%8D%EF%BC%81%E5%8F%AA%E9%9D%A0CPU%E7%AB%9F%E5%8F%8D%E8%B6%85Opus.md)）
- `pending_verification`：论文鲁棒性测试仅覆盖 8 项数学与科学问答基准中缓存已答对的样本子集，且扰动生成与结果裁判全部由 Claude Opus 4.5 担任，尚未在真实多轮企业 Agent 工具调用生产负载上做跨模型或人工盲测验证。 [线索](https://arxiv.org/html/2611.09891v1)（关联：[《NVIDIA CPU-ARC 论文拆解：语义函数编译缓存实现至高 291× 云端折算降本与端侧边界》](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E6%83%8A%E4%BA%BA%E8%AE%BA%E6%96%87%E5%BC%95%E7%88%86%E7%A1%85%E8%B0%B7%EF%BC%9AAI%E6%8E%A8%E7%90%86%E6%88%90%E6%9C%AC%E6%9A%B4%E9%99%8D291%E5%80%8D%EF%BC%81%E5%8F%AA%E9%9D%A0CPU%E7%AB%9F%E5%8F%8D%E8%B6%85Opus.md)）
- `not_disclosed`：NVIDIA/auto-ontology 官方 README 展示 BEAVER #1 与 BIRD-Interact #2 榜单徽章，但 README 与 auto-ontology-eval 说明均未直接披露对照 schema\_only\_sql 与 auto\_ontology\_sql 的具体绝对得分差值。 [线索](https://github.com/NVIDIA/auto-ontology-eval)（关联：[《NVIDIA Auto Ontology 是什麼？拆解 Text-to-SQL Agent 的程式與 LLM 邊界》](../../blogs/NVIDIA%20Auto%20Ontology%20%E6%98%AF%E4%BB%80%E9%BA%BC%EF%BC%9F%E6%8B%86%E8%A7%A3%20Text-to-SQL%20Agent%20%E7%9A%84%E7%A8%8B%E5%BC%8F%E8%88%87%20LLM%20%E9%82%8A%E7%95%8C.md)）
- `unavailable`：触发文章拆解的 LangGraph 常量（MAX\_RECONSTRUCTION\_ATTEMPTS = 7、软检查 5 次放行）未在本次拉取的 v1.3.0 主 README 与 react/agent.py 首屏复现，且外部榜单实时页与 docs/architecture.md 完整图谱细节未完整抓回，保留演进版本对照缺口。 [线索](https://github.com/NVIDIA/auto-ontology/blob/main/docs/architecture.md)（关联：[《NVIDIA Auto Ontology 是什麼？拆解 Text-to-SQL Agent 的程式與 LLM 邊界》](../../blogs/NVIDIA%20Auto%20Ontology%20%E6%98%AF%E4%BB%80%E9%BA%BC%EF%BC%9F%E6%8B%86%E8%A7%A3%20Text-to-SQL%20Agent%20%E7%9A%84%E7%A8%8B%E5%BC%8F%E8%88%87%20LLM%20%E9%82%8A%E7%95%8C.md)）
- `pending_verification`：实体关系入库跳过 (Auto Ontology --uses\_artifact--\> BEAVER)：谓词 'uses\_artifact' 不允许 to 实体类型 'concept'（仅允许 \['product'\]）（关联：[《NVIDIA Auto Ontology 是什麼？拆解 Text-to-SQL Agent 的程式與 LLM 邊界》](../../blogs/NVIDIA%20Auto%20Ontology%20%E6%98%AF%E4%BB%80%E9%BA%BC%EF%BC%9F%E6%8B%86%E8%A7%A3%20Text-to-SQL%20Agent%20%E7%9A%84%E7%A8%8B%E5%BC%8F%E8%88%87%20LLM%20%E9%82%8A%E7%95%8C.md)）
- `pending_verification`：实体关系入库跳过 (Auto Ontology --uses\_artifact--\> BIRD-Interact)：谓词 'uses\_artifact' 不允许 to 实体类型 'concept'（仅允许 \['product'\]）（关联：[《NVIDIA Auto Ontology 是什麼？拆解 Text-to-SQL Agent 的程式與 LLM 邊界》](../../blogs/NVIDIA%20Auto%20Ontology%20%E6%98%AF%E4%BB%80%E9%BA%BC%EF%BC%9F%E6%8B%86%E8%A7%A3%20Text-to-SQL%20Agent%20%E7%9A%84%E7%A8%8B%E5%BC%8F%E8%88%87%20LLM%20%E9%82%8A%E7%95%8C.md)）
- `pending_verification`：实体关系入库跳过 (Auto Ontology --partners\_with--\> Snowflake)：谓词 'partners\_with' 不允许 from 实体类型 'product'（仅允许 \['company', 'organization', 'business', 'person'\]）（关联：[《NVIDIA Auto Ontology 是什麼？拆解 Text-to-SQL Agent 的程式與 LLM 邊界》](../../blogs/NVIDIA%20Auto%20Ontology%20%E6%98%AF%E4%BB%80%E9%BA%BC%EF%BC%9F%E6%8B%86%E8%A7%A3%20Text-to-SQL%20Agent%20%E7%9A%84%E7%A8%8B%E5%BC%8F%E8%88%87%20LLM%20%E9%82%8A%E7%95%8C.md)）
- `pending_verification`：实体关系入库跳过 (Auto Ontology --partners\_with--\> Databricks)：谓词 'partners\_with' 不允许 from 实体类型 'product'（仅允许 \['company', 'organization', 'business', 'person'\]）（关联：[《NVIDIA Auto Ontology 是什麼？拆解 Text-to-SQL Agent 的程式與 LLM 邊界》](../../blogs/NVIDIA%20Auto%20Ontology%20%E6%98%AF%E4%BB%80%E9%BA%BC%EF%BC%9F%E6%8B%86%E8%A7%A3%20Text-to-SQL%20Agent%20%E7%9A%84%E7%A8%8B%E5%BC%8F%E8%88%87%20LLM%20%E9%82%8A%E7%95%8C.md)）

- 《NVIDIA/NeMo-Retriever — NeMo Retriever Library is a scalable, performance-oriented document content and metadata extraction microservice. NeMo Retriever Library uses specialized NVIDIA NIM microservices to find, contextualize, and extract text, tables, charts and images that you can use in downstream generative applications.》：GitHub 仓库更新：NeMo Retriever Library is a scalable, performance-oriented document content and metadata extraction microservice. NeMo Retriever Library uses specialized NVIDIA NIM microservices to find, contextualize, and extract text, tables, charts and images t…
- 《Run Any Inference Engine in Its Own Container with a More Modular Dynamo》：An optimization in vLLM, SGLang, or NVIDIA TensorRT-LLM can help the same GPUs generate more tokens per second. How much of that gain reaches users depends on... An optimization in vLLM, SGLang, or NVIDIA TensorRT-LLM can help the same GPUs generate more token…
- 《NVIDIA/NOCA — NVIDIA Open Computer Agent (NOCA): a computer-use agent and CLI for desktop, browser, and terminal workflows on isolated target machines.》：GitHub 仓库更新：NVIDIA Open Computer Agent (NOCA): a computer-use agent and CLI for desktop, browser, and terminal workflows on isolated target machines. (Stars: 90, Language: Python)
- 《NVIDIA/aslo — Agentic System Level Optimizer: AI agents that iteratively optimize CPU/GPU software, profiling and benchmarking each candidate in containers.》：GitHub 仓库更新：Agentic System Level Optimizer: AI agents that iteratively optimize CPU/GPU software, profiling and benchmarking each candidate in containers. (Stars: 3, Language: Python)
- [《NVIDIA CANTO：原生 NURBS 几何 Transformer 神经算子与可微 CAD 逆向气动优化》](../../blogs/NVIDIA%E6%96%B0%E6%A8%A1%E5%9E%8B%E6%9E%B6%E6%9E%84CANTO%EF%BC%9A%E8%B7%B3%E8%BF%87%E6%A0%BC%E5%BC%8F%E8%BD%AC%E6%8D%A2%EF%BC%8C%E7%9B%B4%E6%8E%A5%E5%9F%BA%E4%BA%8E%E5%8F%AF%E7%BC%96%E8%BE%91CAD%E9%A2%84%E6%B5%8B%E4%BB%BF%E7%9C%9F%E7%BB%93%E6%9E%9C.md)：已穿透 NVIDIA Research CANTO 官方项目页与 arXiv:2609.36806 全文（HTML 25 页 15 表），核对四数据集相对 L2 误差表、推理显存分块与 NURBS 去裁剪端到端管线耗时权衡，显式标注与同批 PhysicsX/Siemens 导读及库内 BeyondMath/OpenAI 导读的交叉引用；微信触发稿退居 trigger\_source。
- [《NVIDIA CPU-ARC 论文拆解：语义函数编译缓存实现至高 291× 云端折算降本与端侧边界》](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E6%83%8A%E4%BA%BA%E8%AE%BA%E6%96%87%E5%BC%95%E7%88%86%E7%A1%85%E8%B0%B7%EF%BC%9AAI%E6%8E%A8%E7%90%86%E6%88%90%E6%9C%AC%E6%9A%B4%E9%99%8D291%E5%80%8D%EF%BC%81%E5%8F%AA%E9%9D%A0CPU%E7%AB%9F%E5%8F%8D%E8%B6%85Opus.md)：已穿透核查上游一手论文 arXiv:2611.09891v1（HTML 全文）及 NVIDIA LPR Lab Project Moonshot: Local Frontier Intelligence 官方项目页，逐表对照 Table 2、Appendix C 逐角色 Token 账单与 Appendix D 1B 模型微调配方，微信公号稿降格为 trigger\_source；未开源代码、未披露端到端延迟与端侧功耗实测登记为规范缺口。
- [《NVIDIA Auto Ontology 是什麼？拆解 Text-to-SQL Agent 的程式與 LLM 邊界》](../../blogs/NVIDIA%20Auto%20Ontology%20%E6%98%AF%E4%BB%80%E9%BA%BC%EF%BC%9F%E6%8B%86%E8%A7%A3%20Text-to-SQL%20Agent%20%E7%9A%84%E7%A8%8B%E5%BC%8F%E8%88%87%20LLM%20%E9%82%8A%E7%95%8C.md)：已完成一手信源穿透：将触发线索 warmwater.dev（2026-11-13 技术博客拆解）降级为 trigger\_source，穿透定位至上游官方仓库 NVIDIA/auto-ontology（Apache-2.0，v1.3.0）及配套评测库 NVIDIA/auto-ontology-eval（NeMo Gym 对照基准）。实体统一归口至母体 NVIDIA（GitHub 与官网入口），不拆分子项目壳。核查发现上游主干已由早期 LangGraph 状态机演进为 ReAct 工具循环（retrieve / run\_sql / submit / predict），并与本工作台 Entity–Edge–Entity 本体设计完成可迁移边界对照；BEAVER/BIRD-Interact 具体得分差值及历史分支常量保留来源缺口。
