# NVIDIA

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：论文主导研究机构官网。
- 关联账号与官方入口：
  - Official Website（NVIDIA）：[机构／作者主页](https://www.nvidia.com/) · 登记对象 `digest-publisher-479f42ca565a93f3c71cd2a0` — 论文主导研究机构官网。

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
| Research · 具身基础模型 | [Jim Fan (范麟熙)](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Jim%20Fan.md) / [Yuke Zhu (朱玉可)](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/people/Yuke%20Zhu.md) | GEAR Lab 联合负责人（Director & Distinguished Scientist） | 主导 Project GR00T（GR00T N1 / 1.7 / GR00T 2 WAM）、SONIC 全身控制与 RoboTTT | 主攻通用人形/跨本体基础模型与人类视频预训练；主源 [NVIDIA GEAR Lab](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/NVIDIA%20GEAR%20Lab.md)（approved）、[X @DrJimFan](https://x.com/DrJimFan)、[yukezhu.me](https://yukezhu.me/)、[NVlabs](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/NVlabs.md) |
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

- ← [Cerebras Systems Inc.](../companies/Cerebras%20Systems%20Inc..md) · 竞争 / 对标（rule_verified/verified）
- ← [NVIDIA GEAR Lab](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/NVIDIA%20GEAR%20Lab.md) · 任职 / 隶属 · Research（decision1_verified/verified）
- ← [NVIDIA LPR Lab](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/NVIDIA%20LPR%20Lab.md) · 任职 / 隶属 · Research（rule_verified/verified）
- ← [Johan Bjorck](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Johan%20Bjorck.md) · 任职 / 隶属 · 核心研究员（rule_verified/verified）
- → [Factory](../../../AI%E5%BA%94%E7%94%A8%E4%B8%8E%E5%BC%80%E5%8F%91%E5%B7%A5%E5%85%B7/entities/companies/Factory.md) · 投资 / 领投 [2025-09-25..至今]（rule_verified/verified）
- → New York University · 合作 / 联合研发 [2025-04-06..至今]（rule_verified/verified）
- ← [光轮智能（Lightwheel）](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/companies/%E5%85%89%E8%BD%AE%E6%99%BA%E8%83%BD%EF%BC%88Lightwheel%EF%BC%89.md) · 联合推进 Isaac Lab / RoboFinals 与 Newton 物理仿真生态（decision1_verified/verified）
- → [Anthropic](../companies/Anthropic.md) · 投资 / 领投 · \$10B Class N private placement（rule_verified/verified）
- → [University of Toronto](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/University%20of%20Toronto.md) · 合作 / 联合研发 [2025-04-06..至今]（rule_verified/verified）
- → [星动纪元](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/companies/%E6%98%9F%E5%8A%A8%E7%BA%AA%E5%85%83.md) · 合作 / 联合研发 · Dexterous hand / humanoid demo hardware（decision1_verified/verified）
- ← [Zhiqi Li](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Zhiqi%20Li.md) · 任职 / 隶属（rule_verified/verified）
- → [SB Energy](../companies/SB%20Energy.md) · 合作 / 联合研发 · Pike County 园区租赁残值担保（rule_verified/verified）
- ← [Jinwei Gu](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Jinwei%20Gu.md) · 任职 / 隶属 · Research Lead（rule_verified/verified）
- → [Anthropic](../companies/Anthropic.md) · 投资 / 领投 · \$10.0B [2026-11-17..至今]（rule_verified/verified）
- ← [Jensen Huang](../../../AI%E4%BA%A7%E4%B8%9A%E4%B8%8E%E5%95%86%E4%B8%9A/entities/people/Jensen%20Huang.md) · 创立 · Co-founder [1993-04-05..至今]（rule_verified/verified）
- → [PhysicsX](../../../AI%E5%BA%94%E7%94%A8%E4%B8%8E%E5%BC%80%E5%8F%91%E5%B7%A5%E5%85%B7/entities/companies/PhysicsX.md) · 投资 / 领投 · \$20M · Series B Extension [2025-11-19..至今]（rule_verified/verified）
- ← Harvey C. Jones · 任职 / 隶属 · Chair of the Board (since 2026-11-11); Director since 1993 [1993-01-01..至今]（rule_verified/verified）
- ← [Shuang Wu](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/people/Shuang%20Wu.md) · 任职 / 隶属 · Researcher（rule_verified/verified）
- → Starcloud · 投资 / 领投（decision1_verified/verified）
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
- ← [Hongyuan Yuan](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/people/Hongyuan%20Yuan.md) · 任职 / 隶属 · Researcher / Corresponding Author（rule_verified/verified）
- ← [Yuke Zhu](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Yuke%20Zhu.md) · 任职 / 隶属 · 共同导师（rule_verified/verified）
- ← [Yunhao Ge](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Yunhao%20Ge.md) · 任职 / 隶属 · NVIDIA Research (Co-author on VLA-Thinker)（曾任） [已离任/曾任 · 截止 2026-03-15]（rule_verified/verified）
- ← [Arista Networks](../companies/Arista%20Networks.md) · 竞争 / 对标 · NVLink / Spectrum-X Scale-Up 与后端互联 · AI backend Scale-Up and Scale-Out networking（rule_verified/verified）
- ← [Deming Li](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/people/Deming%20Li.md) · 任职 / 隶属 · Research Intern (PhySpark)（曾任） [已离任/曾任]（rule_verified/verified）
- ← [Skild AI](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/companies/Skild%20AI.md) · 合作 / 联合研发 · GPU-accelerated simulation solvers / Newton · Physical AI / Cosmos / Isaac Lab / Newton GPU solvers / Foxconn Blackwell assembly（rule_verified/verified）
- ← [Nikita Rudin](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Nikita%20Rudin.md) · 任职 / 隶属 · Research Scientist（曾任） [已离任/曾任]（rule_verified/verified）
- ← Alperen Degirmenci · 任职 / 隶属（rule_verified/verified）
- ← NVentures · 任职 / 隶属 · Corporate Venture Arm（rule_verified/verified）
- → [Trajectory](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/companies/Trajectory.md) · 投资 / 领投 · participant · Series A [2026-10-15..至今]（rule_verified/verified）
- → [Mercor](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/companies/Mercor.md) · 投资 / 领投 · Series D [2026-11-10..至今]（rule_verified/verified）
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
- → [Cognition](../../../AI%E5%BA%94%E7%94%A8%E4%B8%8E%E5%BC%80%E5%8F%91%E5%B7%A5%E5%85%B7/entities/companies/Cognition.md) · 供应 / 服务（rule_verified/verified）
- ← Spencer Huang · 任职 / 隶属 · Director of Product Management, Robotics（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### A Code-Agnostic Streaming AI Decoder for Real-Time Quantum Error Correction

2026-12-22 · 来源：NVIDIA · 状态：已整理

原文留档（待 V4/V3 导读） · [一手原站](https://research.nvidia.com/publication/2026-12_code-agnostic-streaming-ai-decoder-real-time-quantum-error-correction) · [本地原件](../../../../raw/0c7d4b2881c3712059bd016acb2fd12a1b15ccb40b399995299e2ece8ffd9e06) · 固定版本 `digest-material-0c7d4b2881c3712059bd016acb2fd12a1b15ccb40b399995299e2ece8ffd9e06@1`

> 【信源巡检核心摘要】 A Code-Agnostic Streaming AI Decoder for Real-Time Quantum Error Correction Realizing fault-tolerant quantum computation will require accurate real-time decoders and ongoing code innovation.

关联一手材料：

- A Code-Agnostic Streaming AI Decoder for Real-Time Quantum Error Correction（NVIDIA）· [原站](https://research.nvidia.com/publication/2026-12_code-agnostic-streaming-ai-decoder-real-time-quantum-error-correction) · [本地原件](../../../../raw/0c7d4b2881c3712059bd016acb2fd12a1b15ccb40b399995299e2ece8ffd9e06) · 版本 `digest-material-0c7d4b2881c3712059bd016acb2fd12a1b15ccb40b399995299e2ece8ffd9e06@1`
  > 【信源巡检核心摘要】 A Code-Agnostic Streaming AI Decoder for Real-Time Quantum Error Correction Realizing fault-tolerant quantum computation will require accurate real-time decoders and ongoing code innovation. — 原文提取

### [Reflex 2 Frame Warp Available Now In The Finals](../../blogs/Reflex%202%20Frame%20Warp%20Available%20Now%20In%20The%20Finals.md)

2026-12-09 · 来源：NVIDIA · 状态：已整理

[单篇导读（blogs/）](../../blogs/Reflex%202%20Frame%20Warp%20Available%20Now%20In%20The%20Finals.md) · [微信原件](../../../../raw/c4843088634b91f4b9a882ee10e49dae112e3ec8ad5756b5b0cfbed61d5102dc) · 固定版本 `digest-material-c4843088634b91f4b9a882ee10e49dae112e3ec8ad5756b5b0cfbed61d5102dc@1`

> In competitive multiplayer games, a few milliseconds of lag can mean the difference between victory and defeat.

> In 2020, we released NVIDIA Reflex, reducing PC latency by up to 50%, making player actions occur in-game in half the time, giving gamers a competitive edge in multiplayer games, and making single-player titles more responsive and enjoyable.

关联一手材料：

- Reflex 2 Frame Warp Available Now In The Finals（NVIDIA）· [原站](https://www.nvidia.com/en-us/geforce/news/reflex-2-frame-warp-available-now-in-the-finals/) · [本地原件](../../../../raw/c4843088634b91f4b9a882ee10e49dae112e3ec8ad5756b5b0cfbed61d5102dc) · 版本 `digest-material-c4843088634b91f4b9a882ee10e49dae112e3ec8ad5756b5b0cfbed61d5102dc@1`
  > In competitive multiplayer games, a few milliseconds of lag can mean the difference between victory and defeat. — 原文提取

### [两岸半导体产业格局拆解：存储、设计与腰部代工追赶实证](../../blogs/%E9%9D%99%E6%82%84%E6%82%84%E7%9A%84%E8%B6%85%E8%B6%8A---%E4%B8%BA%E4%BB%80%E4%B9%88%E6%88%91%E5%AF%B9%E5%A4%A7%E9%99%86%E5%8D%8A%E5%AF%BC%E4%BD%93%E4%BA%A7%E4%B8%9A%E6%9C%80%E7%BB%88%E8%B6%85%E8%BF%87%E5%8F%B0%E6%B9%BE%E6%84%9F%E5%88%B0%E4%B9%90%E8%A7%82.md)

2026-12-06 · 来源：宁南山（深圳宁南山）· 引 TrendForce / NVIDIA / IDC 披露 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E9%9D%99%E6%82%84%E6%82%84%E7%9A%84%E8%B6%85%E8%B6%8A---%E4%B8%BA%E4%BB%80%E4%B9%88%E6%88%91%E5%AF%B9%E5%A4%A7%E9%99%86%E5%8D%8A%E5%AF%BC%E4%BD%93%E4%BA%A7%E4%B8%9A%E6%9C%80%E7%BB%88%E8%B6%85%E8%BF%87%E5%8F%B0%E6%B9%BE%E6%84%9F%E5%88%B0%E4%B9%90%E8%A7%82.md) · [微信原件](../../../../raw/96b7981afa55b401984e945f8e69b33d30a912446d29a686f58cced959322797) · 固定版本 `digest-material-96b7981afa55b401984e945f8e69b33d30a912446d29a686f58cced959322797@1`

> 以及服务器组装制造出口的猛增，带动今年台湾人均GDP一定会突破四万美元，甚至可能达到四万五千美元。 根据台湾行政院主计总处公布的数据，台湾今年前三季度累计经济增速高达约 14.38%，全年预计增速13.28%, 创下1979年以来增速最快纪录，上一次台湾达到这么高增速是1978年，全年经济增速13.56%。

> 以最为核心的台积电的营收为例，2019年是346.3亿美元，2025年是1224.2亿美元，而今年全年营收更是预计会突破1700亿美元。 台积电为台湾创造了多少GDP？

关联一手材料：

- NVIDIA 2025 财年可持续发展报告（简体中文版）（NVIDIA）· [原站](https://images.nvidia.cn/aem-dam/zh_cn/Solutions/documents/NVIDIA-Sustainability-Report-Fiscal-Year-2025-zhCN.pdf) · [本地原件](../../../../raw/b8ad05ab8114208fd5fbe3c9973ceeb68c676296c09c9716c37ffcded4427105) · 版本 `digest-material-b8ad05ab8114208fd5fbe3c9973ceeb68c676296c09c9716c37ffcded4427105@1`

### [Bernstein 中国算力快评：DeepSeek 协同昇腾 950DT 与非 CUDA 经济账](../../blogs/Bernstein%EF%BC%9AChina%20AI_%20DeepSeek%20%2B%20Huawei%20-%20Is%20there%20any%20CUDA%20moat%20left_.md)

2026-12-03 · 来源：Bernstein (Societe Generale Group) · China Semiconductors (2026-12-03 PDF) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Bernstein%EF%BC%9AChina%20AI_%20DeepSeek%20%2B%20Huawei%20-%20Is%20there%20any%20CUDA%20moat%20left_.md) · [微信原件](../../../../raw/b0fc4e47377b53dad9f3e3220e3e035a21e5deb8e838c71bcd0ade7c0a3b97ca) · 固定版本 `digest-material-b0fc4e47377b53dad9f3e3220e3e035a21e5deb8e838c71bcd0ade7c0a3b97ca@1`

> DeepSeek's announcement on optimized inferencing performance on Huawei chip in Dec 1, 2026 is another milestone showing that the CUDA moat for inference no longer exist in China. This represents an important transition: China is no longer simply "porting" models from CUDA onto domestic chips, but building an increasingly independent and more optimized stack around local chip topology, networking, etc. Positive for the Huawei AI supply chain, and also on overall China semis.

> Hardware-software co-optimization boosted the compute efficiency by 1.85x. For inferencing, raw FLOPS increasingly understate real-world performance. Ascend 950DT only have 1 PFLOPS FP8 per chip vs 5 PFLOPS for GB200, only a 20% ratio. But after the optimization, DeepSeek (DS) reported RMB118/card/hour of inference revenue on Huawei (HW) 950DT versus RMB318 for GB200, or a 37% ratio. This indicates that DS + HW collaboration delivers an impressive 1.85x performance improvement.

关联一手材料：

- NVIDIA GB200 NVL72 Official Architecture & Specifications（NVIDIA）· [原站](https://www.nvidia.com/en-sg/data-center/gb200-nvl72/) · [本地原件](../../../../raw/1e467cc93802791062e4b08dc16c1f5ca47d2a2ef22aef3ce9eae923c102aa7d) · 版本 `digest-material-1e467cc93802791062e4b08dc16c1f5ca47d2a2ef22aef3ce9eae923c102aa7d@1`
  > The NVIDIA GB200 NVL72 connects 36 Grace CPUs and 72 Blackwell GPUs in a rack-scale, liquid-cooled design. — 原文提取
- NVIDIA Vera Rubin NVL72 Rack-Scale Agentic AI Supercomputer（NVIDIA）· [原站](https://www.nvidia.com/en-sg/data-center/vera-rubin-nvl72/) · [本地原件](../../../../raw/88f0739f8368a943151135f8cc0375506b34bcdc6221e71b78d3a03a8fa2e84b) · 版本 `digest-material-88f0739f8368a943151135f8cc0375506b34bcdc6221e71b78d3a03a8fa2e84b@1`
  > Building the next frontier of agentic AI—now in full production. — 原文提取

### [NuvaCore 拟完成逾 2 亿美元 A 轮（估值超 22 亿美元）：前苹果 CPU 架构师押注 AI Agent 顺序计算](../../blogs/%E5%89%8D%E8%8B%B9%E6%9E%9C%E9%A6%96%E5%B8%ADCPU%E6%9E%B6%E6%9E%84%E5%B8%88%E8%8E%B7Coatue%E4%B8%A4%E4%BA%BF%E7%BE%8E%E5%85%83%E9%A2%86%E6%8A%95%EF%BC%8C%E6%8A%BC%E6%B3%A8AI%E6%95%B0%E6%8D%AE%E4%B8%AD%E5%BF%83CPU.md)

2026-12-01 · 来源：NuvaCore · Sequoia Capital · TechCrunch · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E5%89%8D%E8%8B%B9%E6%9E%9C%E9%A6%96%E5%B8%ADCPU%E6%9E%B6%E6%9E%84%E5%B8%88%E8%8E%B7Coatue%E4%B8%A4%E4%BA%BF%E7%BE%8E%E5%85%83%E9%A2%86%E6%8A%95%EF%BC%8C%E6%8A%BC%E6%B3%A8AI%E6%95%B0%E6%8D%AE%E4%B8%AD%E5%BF%83CPU.md) · [微信原件](../../../../raw/bd0a09c1130e8bc159470931a8c31be9672408addf4fe19a71a23f835f643ed8) · 固定版本 `digest-material-bd0a09c1130e8bc159470931a8c31be9672408addf4fe19a71a23f835f643ed8@1`

> 今年 11 月，Bloomberg 的 Mark Gurman 问 Gerard Williams III，离开苹果后第一次做芯片公司，有哪些事是他过去做工程师时没做过的。Williams 当时列举了几件：找钱、签芯片设计软件协议、招人，再让这些人围绕同一个产品目标工作。

> 11 月，Gerard Williams III 在 Bloomberg 的访谈里回忆，离开苹果后第一次做芯片公司，他发现工程图纸之外还有一长串事要做：融资、签芯片设计软件协议、招人，再让不同专业的工程师围绕同一款产品工作。2019 年，他离开苹果创办 Nuvia；不到两年后，高通宣布以约 14 亿美元收购这家公司。如今，Williams 又在搭一支芯片团队，这次的目标是为 AI 数据中心做通用 CPU。

### NVIDIA/FasterTransformer — Transformer related optimization, including BERT, GPT

2024-03-27 · 来源：NVIDIA · 状态：已整理

原文留档（待 V4/V3 导读） · [一手原站](https://github.com/NVIDIA/FasterTransformer) · [本地原件](../../../../raw/12c3cc0b3e51c286eaa4520af44b8bf9ab6e7cb6ae0ac56f92f7b906531d529a) · 固定版本 `digest-material-12c3cc0b3e51c286eaa4520af44b8bf9ab6e7cb6ae0ac56f92f7b906531d529a@1`

关联一手材料：

- NVIDIA/FasterTransformer — Transformer related optimization, including BERT, GPT（NVIDIA）· [原站](https://github.com/NVIDIA/FasterTransformer) · [本地原件](../../../../raw/12c3cc0b3e51c286eaa4520af44b8bf9ab6e7cb6ae0ac56f92f7b906531d529a) · 版本 `digest-material-12c3cc0b3e51c286eaa4520af44b8bf9ab6e7cb6ae0ac56f92f7b906531d529a@1`


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：IDC 2025-12-05 亚太 IC 设计报告（prAP53970525）原站链接返回 HTTP 403（反爬阻断），其「2025 年大陆 IC 设计营收超台湾、2026 亚太占比 45% vs 40%、年增 11%」核心结论已通过 Taipei Times / DigiTimes 同期新闻报道交叉核验。 [线索](https://my.idc.com/getdoc.jsp?containerId=prAP53970525)（关联：[《两岸半导体产业格局拆解：存储、设计与腰部代工追赶实证》](../../blogs/%E9%9D%99%E6%82%84%E6%82%84%E7%9A%84%E8%B6%85%E8%B6%8A---%E4%B8%BA%E4%BB%80%E4%B9%88%E6%88%91%E5%AF%B9%E5%A4%A7%E9%99%86%E5%8D%8A%E5%AF%BC%E4%BD%93%E4%BA%A7%E4%B8%9A%E6%9C%80%E7%BB%88%E8%B6%85%E8%BF%87%E5%8F%B0%E6%B9%BE%E6%84%9F%E5%88%B0%E4%B9%90%E8%A7%82.md)）
- `unavailable`：TSMC 投资者关系季度业绩页（investor.tsmc.com/english/quarterly-results/2026/q3）对自动抓站返回 HTTP 403，其 2025Q4–2026Q3 毛利率（62.33%/66.25%/67.72%/66.41%）已通过 SEC 披露与 MacroMicro 财报数据交叉核验。 [线索](https://investor.tsmc.com/english/quarterly-results/2026/q3)（关联：[《两岸半导体产业格局拆解：存储、设计与腰部代工追赶实证》](../../blogs/%E9%9D%99%E6%82%84%E6%82%84%E7%9A%84%E8%B6%85%E8%B6%8A---%E4%B8%BA%E4%BB%80%E4%B9%88%E6%88%91%E5%AF%B9%E5%A4%A7%E9%99%86%E5%8D%8A%E5%AF%BC%E4%BD%93%E4%BA%A7%E4%B8%9A%E6%9C%80%E7%BB%88%E8%B6%85%E8%BF%87%E5%8F%B0%E6%B9%BE%E6%84%9F%E5%88%B0%E4%B9%90%E8%A7%82.md)）
- `not_disclosed`：华为昇腾、阿里平头哥 PPU、百度昆仑芯、深圳昇维旭、福建晋华及国内浸润式 DUV/EUV 光刻机产线量产进度均未单独披露官方审计财务数据或量产良率报表，原文中 2026 年大陆 AI 算力芯片超 1,000 亿元、长鑫与长存合计超 5,000 亿元及 2030–2031 年 EUV 决战均属作者产业推演口径。（关联：[《两岸半导体产业格局拆解：存储、设计与腰部代工追赶实证》](../../blogs/%E9%9D%99%E6%82%84%E6%82%84%E7%9A%84%E8%B6%85%E8%B6%8A---%E4%B8%BA%E4%BB%80%E4%B9%88%E6%88%91%E5%AF%B9%E5%A4%A7%E9%99%86%E5%8D%8A%E5%AF%BC%E4%BD%93%E4%BA%A7%E4%B8%9A%E6%9C%80%E7%BB%88%E8%B6%85%E8%BF%87%E5%8F%B0%E6%B9%BE%E6%84%9F%E5%88%B0%E4%B9%90%E8%A7%82.md)）
- `not_disclosed`：Bernstein 未公开渠道调研底稿：中国区 HBM3E 采购 5 倍溢价（69 美元/GB vs 全球合约价 14 美元/GB）与中国区 NVIDIA GB200 NVL72 机柜 3 倍溢价（约 1,172 万–1,200 万美元/机柜 vs 无溢价 391 万美元/机柜）的具体报价样本、分销加价结构与采样时间区间未在研报内披露。 [线索](https://www.bernsteinresearch.com/report/china-ai-deepseek-huawei-cuda-moat-2026-12-03)（关联：[《Bernstein 中国算力快评：DeepSeek 协同昇腾 950DT 与非 CUDA 经济账》](../../blogs/Bernstein%EF%BC%9AChina%20AI_%20DeepSeek%20%2B%20Huawei%20-%20Is%20there%20any%20CUDA%20moat%20left_.md)）
- `unavailable`：Bernstein 付费模型与估值底表：Exhibit 1 中每 GW 资本开支（华为 296.6 亿美元 vs NVIDIA 1,155.4 亿美元）与单卡小时总成本（2.24 vs 7.90 美元/时）的折旧年限及机房电力拆解底表、Exhibit 2 敏感性矩阵底层模型及 Page 6 7 家中国半导体公司完整盈利预测模型仅限机构付费订阅客户获取。 [线索](https://www.bernsteinresearch.com/report/china-ai-deepseek-huawei-cuda-moat-2026-12-03)（关联：[《Bernstein 中国算力快评：DeepSeek 协同昇腾 950DT 与非 CUDA 经济账》](../../blogs/Bernstein%EF%BC%9AChina%20AI_%20DeepSeek%20%2B%20Huawei%20-%20Is%20there%20any%20CUDA%20moat%20left_.md)）
- `pending_verification`：DeepSeek 1H27 训练端实测兑现：DeepSeek 采用华为 8,192 颗 Ascend 950DT 组成 UB-Mesh SuperPoD 开展大模型训练（研报称较 VR300 NVL72 强 6.8 倍，华为官方口径为较 NVL144 强 6.7 倍）尚未公布独立训练吞吐与收敛报告，待 2027 年上半年 DeepSeek 下一代模型发布核验。 [线索](https://www.huawei.com/en/news/2025/9/hc-xu-keynote-speech)（关联：[《Bernstein 中国算力快评：DeepSeek 协同昇腾 950DT 与非 CUDA 经济账》](../../blogs/Bernstein%EF%BC%9AChina%20AI_%20DeepSeek%20%2B%20Huawei%20-%20Is%20there%20any%20CUDA%20moat%20left_.md)）
- `unavailable`：DeepSeek 2026-12-01 知乎技术长文原帖受知乎反爬（HTTP 403）阻断未能直接抓取，但核心推理系统架构、3FS 缓存与线上营收数据已通过同源官方仓库 deepseek-ai/DeepInfer README 及部署 Q&A 文档完整核验。 [线索](https://zhuanlan.zhihu.com/p/2095560295930508953)（关联：[《Bernstein 中国算力快评：DeepSeek 协同昇腾 950DT 与非 CUDA 经济账》](../../blogs/Bernstein%EF%BC%9AChina%20AI_%20DeepSeek%20%2B%20Huawei%20-%20Is%20there%20any%20CUDA%20moat%20left_.md)）
- `unavailable`：Bloomberg Tech / Power On 2026-11-14 专访（40 分钟音频）及 Bloomberg 付费原文尚未提供可抓取的完整逐字稿，Gerard Williams III 关于首次离开苹果后筹资、签 EDA 协议等细节仅核对到节目摘要及触发稿转述。 [线索](https://podcasts.apple.com/gb/podcast/weekend-listen-apples-former-chief-chip-architect-on/id1611767434?i=1000801895131)（关联：[《NuvaCore 拟完成逾 2 亿美元 A 轮（估值超 22 亿美元）：前苹果 CPU 架构师押注 AI Agent 顺序计算》](../../blogs/%E5%89%8D%E8%8B%B9%E6%9E%9C%E9%A6%96%E5%B8%ADCPU%E6%9E%B6%E6%9E%84%E5%B8%88%E8%8E%B7Coatue%E4%B8%A4%E4%BA%BF%E7%BE%8E%E5%85%83%E9%A2%86%E6%8A%95%EF%BC%8C%E6%8A%BC%E6%B3%A8AI%E6%95%B0%E6%8D%AE%E4%B8%AD%E5%BF%83CPU.md)）
- `not_disclosed`：NuvaCore 首款芯片目前处于早期设计阶段（very early in chip design phase），官方未披露具体晶圆代工厂（Foundry）、制程节点、WarpCore 微架构实物/仿真基准测试（SPEC CPU / Geekbench）、最终指令集授权细节、计算芯粒与整颗处理器 SKU 的交付取舍及流片（tape-out）时间表。（关联：[《NuvaCore 拟完成逾 2 亿美元 A 轮（估值超 22 亿美元）：前苹果 CPU 架构师押注 AI Agent 顺序计算》](../../blogs/%E5%89%8D%E8%8B%B9%E6%9E%9C%E9%A6%96%E5%B8%ADCPU%E6%9E%B6%E6%9E%84%E5%B8%88%E8%8E%B7Coatue%E4%B8%A4%E4%BA%BF%E7%BE%8E%E5%85%83%E9%A2%86%E6%8A%95%EF%BC%8C%E6%8A%BC%E6%B3%A8AI%E6%95%B0%E6%8D%AE%E4%B8%AD%E5%BF%83CPU.md)）
- `not_disclosed`：本次逾 2 亿美元 A 轮融资（Coatue 领投、Arm 拟战略参投、目标估值超 22 亿美元）尚处于敲定交割阶段，Arm 的具体出资额、与 NuvaCore 的技术合作条款以及是否存在任何具名云厂商采购承诺均未公开披露。（关联：[《NuvaCore 拟完成逾 2 亿美元 A 轮（估值超 22 亿美元）：前苹果 CPU 架构师押注 AI Agent 顺序计算》](../../blogs/%E5%89%8D%E8%8B%B9%E6%9E%9C%E9%A6%96%E5%B8%ADCPU%E6%9E%B6%E6%9E%84%E5%B8%88%E8%8E%B7Coatue%E4%B8%A4%E4%BA%BF%E7%BE%8E%E5%85%83%E9%A2%86%E6%8A%95%EF%BC%8C%E6%8A%BC%E6%B3%A8AI%E6%95%B0%E6%8D%AE%E4%B8%AD%E5%BF%83CPU.md)）

- 《A Code-Agnostic Streaming AI Decoder for Real-Time Quantum Error Correction》：A Code-Agnostic Streaming AI Decoder for Real-Time Quantum Error Correction Realizing fault-tolerant quantum computation will require accurate real-time decoders and ongoing code innovation. However, many decoders target just one code family, operate offline, …
- [《Reflex 2 Frame Warp Available Now In The Finals》](../../blogs/Reflex%202%20Frame%20Warp%20Available%20Now%20In%20The%20Finals.md)：基于 NVIDIA GeForce News 2026-12-09 官方发布全文完成入库，包含 Frame Warp 技术机制、空洞修复、THE FINALS 实测延迟及兼容性边界。
- [《两岸半导体产业格局拆解：存储、设计与腰部代工追赶实证》](../../blogs/%E9%9D%99%E6%82%84%E6%82%84%E7%9A%84%E8%B6%85%E8%B6%8A---%E4%B8%BA%E4%BB%80%E4%B9%88%E6%88%91%E5%AF%B9%E5%A4%A7%E9%99%86%E5%8D%8A%E5%AF%BC%E4%BD%93%E4%BA%A7%E4%B8%9A%E6%9C%80%E7%BB%88%E8%B6%85%E8%BF%87%E5%8F%B0%E6%B9%BE%E6%84%9F%E5%88%B0%E4%B9%90%E8%A7%82.md)：已穿透核验 TrendForce 2026Q2 晶圆代工与 2025 Fabless IC 设计官方新闻稿、NVIDIA 2025 财年可持续发展报告中文版 PDF，并交叉核对 TSMC 2025Q4–2026Q3 财报毛利率、A/H 股与台股存储及 AI 芯片公司 2026 年季报、晶合集成股权变动及本库 Bernstein 2026-12-03 导读；IDC 报告 prAP53970525 原链接返回 403 及 TSMC 官网受反爬阻断已显式登记 gaps，原文全文按用户批注完整保留于导读末尾。
- [《Bernstein 中国算力快评：DeepSeek 协同昇腾 950DT 与非 CUDA 经济账》](../../blogs/Bernstein%EF%BC%9AChina%20AI_%20DeepSeek%20%2B%20Huawei%20-%20Is%20there%20any%20CUDA%20moat%20left_.md)：已完成 Bernstein 2026-12-03 研报全文 6 页完整转录核验（保留 Exhibit 1–4 全部指标与 Page 6 中国半导体 8 家/10 行标的估值表），并穿透抓取 DeepSeek DeepInfer 官方开源仓库（README 与部署 Q&A 文档）、TileLang 官方仓库、华为 Connect 2025 徐直军演讲与 Atlas 950 SuperPoD 官方规格页、以及 NVIDIA GB200 NVL72 / Vera Rubin NVL72 官方产品页进行交叉核验；针对未公开的 5x HBM / 3x GB200 渠道底稿、付费估值模型与待兑现的 1H27 8,192 卡训练里程碑显式登记缺口，并锚定 12 个核心实体及工程 stack\_claims。
- [《NuvaCore 拟完成逾 2 亿美元 A 轮（估值超 22 亿美元）：前苹果 CPU 架构师押注 AI Agent 顺序计算》](../../blogs/%E5%89%8D%E8%8B%B9%E6%9E%9C%E9%A6%96%E5%B8%ADCPU%E6%9E%B6%E6%9E%84%E5%B8%88%E8%8E%B7Coatue%E4%B8%A4%E4%BA%BF%E7%BE%8E%E5%85%83%E9%A2%86%E6%8A%95%EF%BC%8C%E6%8A%BC%E6%B3%A8AI%E6%95%B0%E6%8D%AE%E4%B8%AD%E5%BF%83CPU.md)：已穿透 NuvaCore 官方系列公告与管理层页面、Sequoia Capital 合伙人 Konstantine Buhler 投资专栏、TechCrunch 专访及 Apple Podcasts 平台上的 Bloomberg Tech / Power On 节目元数据（Mark Gurman 专访 Gerard Williams III），并交叉比对本工作台既有 Qualcomm / Nuvia（\$1.4B 收购及 Oryon CPU）实体档案。Bloomberg 音频完整逐字稿与付费全文暂无法直读，NuvaCore 芯片制程、代工方、指令集细节、跑分实测及流片时间表等未披露字段已按 unavailable / not\_disclosed 诚实记录。
- 《NVIDIA/FasterTransformer — Transformer related optimization, including BERT, GPT》：GitHub 仓库更新：Transformer related optimization, including BERT, GPT (Stars: 6460, Language: C++)
