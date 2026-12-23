# NVIDIA

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏛️ 实验室、高校与机构平台 (Labs & Institutions)
- 定位与说明：—
- 关联账号与官方入口：
  - Research Website（NVIDIA）：[机构／作者主页](https://research.nvidia.com/) · 登记对象 `digest-publisher-ecad5c7a37dbc96da62c7f96`

<!-- curated-profile:begin -->
## 0. 机器人与物理 AI 组织架构与信源矩阵（2025–2026 核实层级）

> [!IMPORTANT]
> 核心分权格局（三台计算机架构 × Research 并行实验室）：NVIDIA 的物理 AI 版图按三台计算机切分为三条独立商业 P&L 线与五大研究分支——训练与开源模型软件底座（[Kari Briski](https://blogs.nvidia.com/blog/author/kbriski/) 主抓企业软件与 Nemotron 工具链）、Omniverse / Cosmos 仿真与世界模型底座（[Rev Lebaredian](https://x.com/RevLebaredian) 管第二台计算机物理仿真、[Ming-Yu Liu](https://mingyuliu.net/) 管 Cosmos 世界基础模型）、Jetson (Orin/Thor) 端侧商业生态（[Deepu Talla](../people/Deepu%20Talla.md) 统筹 P&L，[Murali Gopalakrishna](#0-机器人与物理-ai-组织架构与信源矩阵20252026-核实层级)、[Spencer Huang](https://developer-blogs.nvidia.com/author/shuang/)、[Amit Goel](https://blogs.nvidia.com/blog/author/agoel/) 分工推进工业客户、SDK 产品化与安全生态）；研发侧则由 NVIDIA Research 下设 [GEAR](../labs/NVIDIA%20GEAR%20Lab.md)、DIR（Cosmos）、[LPR](../labs/NVIDIA%20LPR%20Lab.md)、SRL 与 ASPIRE 五大实验室并行突破。

| 层级与板块 | 核心负责人 | 核实头衔（2025–2026） | 核心职责与代表项目 | 与他组边界及对应信源 |
| --- | --- | --- | --- | --- |
| 商业产品与端侧生态（P&L） | [Deepu Talla](../people/Deepu%20Talla.md) | VP of Robotics and Edge AI | 统筹 Jetson（Orin/Thor）、Isaac 商业软件平台与 Metropolis，主抓开发者生态与边缘芯片出货 | 管商业战略与第三台计算机生态，不直接带基础算法实验室；主源 [X @deeputalla](https://x.com/deeputalla) / [UT Austin](https://ece.utexas.edu/people/alumni/deepu-talla)（probation），协同 [Robotics Blog RSS](https://blogs.nvidia.com/blog/category/robotics/feed/) |
| 商业产品与端侧生态（P&L） | Murali Gopalakrishna | GM of Robotics & Autonomous Machines | 主导工业制造生态落地（如联合 FANUC 推进产线物理 AI） | 偏工业客户与系统集成交付；已在信源库登记（probation），经 NVIDIA 官方公告与开发者博客巡检跟踪 |
| 商业产品与端侧生态（P&L） | [Spencer Huang](https://developer-blogs.nvidia.com/author/shuang/) | Director of Product Management, Robotics | 统筹机器人软件栈产品化，打通 Isaac 仿真、合成数据与 GR00T 产品路线 | 负责科研成果向商用 SDK 转化；主源 [Developer Blog 作者页](https://developer-blogs.nvidia.com/author/shuang/)（probation）与 [Dev Blog RSS](https://devblogs.nvidia.com/feed/) |
| 商业产品与端侧生态（P&L） | [Amit Goel](https://blogs.nvidia.com/blog/author/agoel/) | Head of Robotics Ecosystem & Edge AI Product | 负责 Jetson 产品线管理、Isaac 全球开发者社区与物理 AI 安全架构 | 聚焦硬件产品定义与开发者运营；主源 [NVIDIA Blog 作者页](https://blogs.nvidia.com/blog/author/agoel/)（probation） |
| 仿真与数字孪生平台底座 | [Rev Lebaredian](https://x.com/RevLebaredian) | VP of Omniverse and Simulation Technology | 统筹 Omniverse、OpenUSD 与 Mega 蓝图，掌管第二台计算机仿真底座与 Isaac Sim 协同 | 管通用 3D 物理仿真与工业数字孪生，服务机器人也服务工厂；主源 [X @RevLebaredian](https://x.com/RevLebaredian) / [Blog 作者页](https://blogs.nvidia.com/blog/author/rlebaredian/)（probation） |
| 软件与开源大模型底座 | [Kari Briski](https://blogs.nvidia.com/blog/author/kbriski/) | VP of Generative AI Software & Enterprise | 统筹企业级 AI 软件栈与 Nemotron 等开源模型工具链 | 支撑上层智能体与工厂推理软件接口；主源 [NVIDIA Blog 作者页](https://blogs.nvidia.com/blog/author/kbriski/)（probation） |
| Research · 具身基础模型 | [Jim Fan (范麟熙)](../people/Jim%20Fan.md) / [Yuke Zhu (朱玉可)](../people/Yuke%20Zhu.md) | GEAR Lab 联合负责人（Director & Distinguished Scientist） | 主导 Project GR00T（GR00T N1 / 1.7 / GR00T 2 WAM）、SONIC 全身控制与 RoboTTT | 主攻通用人形/跨本体基础模型与人类视频预训练；主源 [NVIDIA GEAR Lab](../labs/NVIDIA%20GEAR%20Lab.md)（approved）、[X @DrJimFan](https://x.com/DrJimFan)、[yukezhu.me](https://yukezhu.me/)、[NVlabs](../labs/NVlabs.md) |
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
- 研究分支与高管视角簇（`approved` / `probation` / `lens`）：[NVIDIA GEAR Lab](../labs/NVIDIA%20GEAR%20Lab.md) 已达 `approved`；[NVIDIA LPR Lab](../labs/NVIDIA%20LPR%20Lab.md)、[NVlabs](../labs/NVlabs.md)、DIR、SRL、ASPIRE 及上述 11 条组织板块核心负责人、离任分拆主体均已通过组织血统进入 [信源库](../../../研究工具与信源/信源库.md) `probation` 观测池，按每日巡检积累实证后晋升。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← [Cerebras Systems Inc.](../../../%E5%88%86%E5%B8%83%E5%BC%8F%E8%AE%A1%E7%AE%97/entities/companies/Cerebras%20Systems%20Inc..md) · 竞争 / 对标（rule_verified/verified）
- ← [NVIDIA GEAR Lab](../labs/NVIDIA%20GEAR%20Lab.md) · 任职 / 隶属 · Research（decision1_verified/verified）
- ← [NVIDIA LPR Lab](../labs/NVIDIA%20LPR%20Lab.md) · 任职 / 隶属 · Research（rule_verified/verified）
- ← [Johan Bjorck](../people/Johan%20Bjorck.md) · 任职 / 隶属 · 核心研究员（rule_verified/verified）
- → [Factory](../../../AI%E5%BA%94%E7%94%A8%E4%B8%8E%E5%BC%80%E5%8F%91%E5%B7%A5%E5%85%B7/entities/companies/Factory.md) · 投资 / 领投 [2025-09-25..至今]（rule_verified/verified）
- → New York University · 合作 / 联合研发 [2025-04-06..至今]（rule_verified/verified）
- ← [光轮智能（Lightwheel）](../companies/%E5%85%89%E8%BD%AE%E6%99%BA%E8%83%BD%EF%BC%88Lightwheel%EF%BC%89.md) · 联合推进 Isaac Lab / RoboFinals 与 Newton 物理仿真生态（decision1_verified/verified）
- → [Anthropic](../companies/Anthropic.md) · 投资 / 领投 · \$10B Class N private placement（rule_verified/verified）
- → [University of Toronto](../labs/University%20of%20Toronto.md) · 合作 / 联合研发 [2025-04-06..至今]（rule_verified/verified）
- → [星动纪元](../companies/%E6%98%9F%E5%8A%A8%E7%BA%AA%E5%85%83.md) · 合作 / 联合研发 · Dexterous hand / humanoid demo hardware（decision1_verified/verified）
- ← [Zhiqi Li](../people/Zhiqi%20Li.md) · 任职 / 隶属（rule_verified/verified）
- → [SB Energy](../../../%E5%88%86%E5%B8%83%E5%BC%8F%E8%AE%A1%E7%AE%97/entities/companies/SB%20Energy.md) · 合作 / 联合研发 · Pike County 园区租赁残值担保（rule_verified/verified）
- ← [Jinwei Gu](../people/Jinwei%20Gu.md) · 任职 / 隶属 · Research Lead（rule_verified/verified）
- → [Anthropic](../companies/Anthropic.md) · 投资 / 领投 · \$10.0B [2026-11-17..至今]（rule_verified/verified）
- ← [Jensen Huang](../../../AI%E4%BA%A7%E4%B8%9A%E4%B8%8E%E5%95%86%E4%B8%9A/entities/people/Jensen%20Huang.md) · 创立 · Co-founder [1993-04-05..至今]（rule_verified/verified）
- → [PhysicsX](../../../AI%E5%BA%94%E7%94%A8%E4%B8%8E%E5%BC%80%E5%8F%91%E5%B7%A5%E5%85%B7/entities/companies/PhysicsX.md) · 投资 / 领投 · \$20M · Series B Extension [2025-11-19..至今]（rule_verified/verified）
- ← Harvey C. Jones · 任职 / 隶属 · Chair of the Board (since 2026-11-11); Director since 1993 [1993-01-01..至今]（rule_verified/verified）
- ← [Shuang Wu](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/people/Shuang%20Wu.md) · 任职 / 隶属 · Researcher（rule_verified/verified）
- → Starcloud · 投资 / 领投（decision1_verified/verified）
- ← [NVIDIA Seattle Robotics Lab](../labs/NVIDIA%20Seattle%20Robotics%20Lab.md) · 任职 / 隶属 · Research Lab（rule_verified/verified）
- ← Devansh Bisla · 任职 / 隶属（rule_verified/verified）
- ← [Neil Ashton](../../../AI%E5%BA%94%E7%94%A8%E4%B8%8E%E5%BC%80%E5%8F%91%E5%B7%A5%E5%85%B7/entities/people/Neil%20Ashton.md) · 任职 / 隶属 · Distinguished Engineer（曾任） [已离任/曾任]（rule_verified/verified）
- → [Stanford University](../labs/Stanford%20University.md) · 合作 / 联合研发 · Cosmos Policy · joint\_research [2026-01-22..至今]（rule_verified/verified）
- ← Alexander Popov · 任职 / 隶属（rule_verified/verified）
- ← [The Prompting Company](../../../AI%E4%BA%A7%E4%B8%9A%E4%B8%8E%E5%95%86%E4%B8%9A/entities/companies/The%20Prompting%20Company.md) · 供应 / 服务（rule_verified/verified）
- ← Michigan State University · 合作 / 联合研发 · SP-VTP / EgoSPT / SPOT · joint\_research（rule_verified/verified）
- ← Mariusz Bojarski · 任职 / 隶属（rule_verified/verified）
- → Disney Research · 合作 / 联合研发 · Newton联合发起（decision1_verified/verified）
- ← [Grace Lam](../people/Grace%20Lam.md) · 任职 / 隶属 · Researcher（rule_verified/verified）
- ← [Hongyuan Yuan](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/people/Hongyuan%20Yuan.md) · 任职 / 隶属 · Researcher / Corresponding Author（rule_verified/verified）
- ← [Yuke Zhu](../people/Yuke%20Zhu.md) · 任职 / 隶属 · 共同导师（rule_verified/verified）
- ← [Yunhao Ge](../people/Yunhao%20Ge.md) · 任职 / 隶属 · NVIDIA Research (Co-author on VLA-Thinker)（曾任） [已离任/曾任 · 截止 2026-03-15]（rule_verified/verified）
- ← [Arista Networks](../../../%E5%88%86%E5%B8%83%E5%BC%8F%E8%AE%A1%E7%AE%97/entities/companies/Arista%20Networks.md) · 竞争 / 对标 · NVLink / Spectrum-X Scale-Up 与后端互联 · AI backend Scale-Up and Scale-Out networking（rule_verified/verified）
- ← [Deming Li](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/people/Deming%20Li.md) · 任职 / 隶属 · Research Intern (PhySpark)（曾任） [已离任/曾任]（rule_verified/verified）
- ← [Skild AI](../companies/Skild%20AI.md) · 合作 / 联合研发 · GPU-accelerated simulation solvers / Newton · Physical AI / Cosmos / Isaac Lab / Newton GPU solvers / Foxconn Blackwell assembly（rule_verified/verified）
- ← [Nikita Rudin](../people/Nikita%20Rudin.md) · 任职 / 隶属 · Research Scientist（曾任） [已离任/曾任]（rule_verified/verified）
- ← Alperen Degirmenci · 任职 / 隶属（rule_verified/verified）
- ← NVentures · 任职 / 隶属 · Corporate Venture Arm（rule_verified/verified）
- → [Trajectory](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/companies/Trajectory.md) · 投资 / 领投 · participant · Series A [2026-10-15..至今]（rule_verified/verified）
- → [Mercor](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/companies/Mercor.md) · 投资 / 领投 · Series D [2026-11-10..至今]（rule_verified/verified）
- ← [Jensen Huang](../../../AI%E4%BA%A7%E4%B8%9A%E4%B8%8E%E5%95%86%E4%B8%9A/entities/people/Jensen%20Huang.md) · 任职 / 隶属 · President, CEO & Board Director [1993-04-05..至今]（rule_verified/verified）
- ← Linxi "Jim" Fan · 任职 / 隶属 · 共同导师（rule_verified/verified）
- ← Urs Muller · 任职 / 隶属（rule_verified/verified）
- ← Colette M. Kress · 任职 / 隶属 · EVP & CFO (Interim CEO 2026-11-11..2026-11-22) [2013-09-01..至今]（rule_verified/verified）
- ← [Jiafei Duan](../people/Jiafei%20Duan.md) · 任职 / 隶属 · Research Scientist, Agentic Robot Intelligence Laboratory (ARIEL), Singapore（rule_verified/verified）
- ← [Kaushil Kundalia](../people/Kaushil%20Kundalia.md) · 任职 / 隶属 · Early Member, GR00T Team（曾任） [已离任/曾任]（rule_verified/verified）
- ← [Yilun Du](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/people/Yilun%20Du.md) · 任职 / 隶属 · Researcher（rule_verified/verified）
- ← Boris Ivanovic · 任职 / 隶属（rule_verified/verified）
- ← [Ming-Yu Liu (刘明宇)](../people/Ming-Yu%20Liu.md) · 任职 / 隶属 · VP of Research（rule_verified/verified）
- ← [UT Austin](../labs/UT%20Austin.md) · 合作 / 联合研发 · SimScale · joint\_research（rule_verified/verified）
- → UCSD · 合作 / 联合研发 · Vesta（rule_verified/verified）
- → UIUC · 合作 / 联合研发 · Vesta（rule_verified/verified）
- ← [UC Berkeley](../companies/UC%20Berkeley.md) · 合作 / 联合研发 · VABAR · joint\_research（rule_verified/verified）
- → [Elorian](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/companies/Elorian.md) · 投资 / 领投 · Seed Investor（rule_verified/verified）
- ← [Marco Pavone](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/people/Marco%20Pavone.md) · 任职 / 隶属（rule_verified/verified）
- → [Cognition](../../../AI%E5%BA%94%E7%94%A8%E4%B8%8E%E5%BC%80%E5%8F%91%E5%B7%A5%E5%85%B7/entities/companies/Cognition.md) · 供应 / 服务（rule_verified/verified）
- ← Spencer Huang · 任职 / 隶属 · Director of Product Management, Robotics（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Agentic Robot 这一年：从规则拼接到后训练与编排闭环](../../blogs/Agentic%20Robot%20%E8%BF%99%E4%B8%80%E5%B9%B4%EF%BC%9A%E4%BB%8E%E8%A7%84%E5%88%99%E6%8B%BC%E6%8E%A5%E5%88%B0%E5%90%8E%E8%AE%AD%E7%BB%83%E4%B8%8E%E7%BC%96%E6%8E%92%E9%97%AD%E7%8E%AF.md)

2026-12-11 · 来源：Yusen Xie (yusenthebot) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Agentic%20Robot%20%E8%BF%99%E4%B8%80%E5%B9%B4%EF%BC%9A%E4%BB%8E%E8%A7%84%E5%88%99%E6%8B%BC%E6%8E%A5%E5%88%B0%E5%90%8E%E8%AE%AD%E7%BB%83%E4%B8%8E%E7%BC%96%E6%8E%92%E9%97%AD%E7%8E%AF.md) · [微信原件](../../../../raw/f6122b3cd47df4fe9b1412524db6a8b0fb71fa04d929550cc6f1b79096e7dfe7) · 固定版本 `digest-material-f6122b3cd47df4fe9b1412524db6a8b0fb71fa04d929550cc6f1b79096e7dfe7@1`

> 站到年底回头看，这一年之所以会从“没人碰 Agentic Robot”一路反转到今天 RUA 突然爆火，背后是旧范式撞墙、通用模型跨过两个能力分水岭，以及开源小模型后训练把延迟压下来的共同结果。

> 把今年各条线最核心的实测结果摆在一张表里，也能一眼看清这套拼图里每一块目前真实走到了哪里（所有数字均取自对应论文原文或公开评测页，仿真与真机口径分开标明）：

关联一手材料：

- Astranomy: An Empirical Study of GPT-6 Astra as a native robot policy（NVIDIA Research (Seattle Robotics Lab)）· [原站](https://research.nvidia.com/labs/srl/projects/astranomy/index.html) · [本地原件](../../../../raw/59ffe4647e43512ecdeac1604e40629b332be0b2b351e9f6cf39797dbc19eb9a) · 版本 `digest-material-59ffe4647e43512ecdeac1604e40629b332be0b2b351e9f6cf39797dbc19eb9a@1`
  > Can and should a general-purpose model serve as a robot policy? — 原文提取

### [NVIDIA GEAR GR00T 2：2B 世界动作模型、40 万小时 Human-1M 与 SimFoundry 全栈闭环](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83GR00T%202%EF%BC%9A%E6%89%A9%E5%B1%95%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%9F%BA%E7%A1%80%E6%A8%A1%E5%9E%8B%E7%9A%84%E6%B3%9B%E5%8C%96%E3%80%81%E7%81%B5%E5%B7%A7%E6%80%A7%E4%B8%8E%E9%80%82%E5%BA%94%E8%83%BD%E5%8A%9B.md)

2026-11-10 · 来源：NVIDIA Research (GEAR) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83GR00T%202%EF%BC%9A%E6%89%A9%E5%B1%95%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%9F%BA%E7%A1%80%E6%A8%A1%E5%9E%8B%E7%9A%84%E6%B3%9B%E5%8C%96%E3%80%81%E7%81%B5%E5%B7%A7%E6%80%A7%E4%B8%8E%E9%80%82%E5%BA%94%E8%83%BD%E5%8A%9B.md) · [微信原件](../../../../raw/5fce4929eaa97f54131e41f4c30cfe49f78864d9e7599780c9719b17dafd1bb9) · 固定版本 `digest-material-5fce4929eaa97f54131e41f4c30cfe49f78864d9e7599780c9719b17dafd1bb9@1`

> GR00T 2 使用三类数据组成的统一混合数据进行预训练：402,730 小时的人类工作场景第一视角视频，使用手持 UMI 夹爪、覆盖 2,897 项任务的 10,184 小时演示，以及 23,500 小时的机器人遥操作数据。

> GR00T 2 Turbo 从两个方面降低世界动作建模的开销：使用更小的联合视频动作 Transformer，参数量为 20 亿；以及采用压缩率更高的视频编码器，利用视频中的冗余信息。

关联一手材料：

- GR00T 2: Scaling Robot Foundation Models for Generalization, Dexterity, and Adaptation (Technical Whitepaper, 135 pages)（NVIDIA GEAR Lab）· [原站](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf) · [本地原件](../../../../raw/a7316845d53aa61db023de15ca4f4fad422ed071f256d9fa7e8801aa7376dd50) · 版本 `digest-material-a7316845d53aa61db023de15ca4f4fad422ed071f256d9fa7e8801aa7376dd50@1`
  > 3 GR00T 2 Capabilities 6 3.1 Fast Adaptation: Zero-Shot Generalization and Few-Shot Mastery . . . . . . . . . . . . . . . . 6 3.2 X-Adaptability: Cross-Embodiment Skill Transfer . — PDF p.1

### [GR00T 2: World-Action Model for Physical AI and Agentic Robotics](../../blogs/GR00T%202_%20World-Action%20Model%20for%20Physical%20AI%20and%20Agentic%20Robotics.md)

2026-11-09 · 来源：NVIDIA GEAR Lab · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/GR00T%202_%20World-Action%20Model%20for%20Physical%20AI%20and%20Agentic%20Robotics.md) · [微信原件](../../../../raw/e8b71a3de7c7aa50d6c424f4d6c54b0560e7f6855fd52d651c51aab56435f417) · 固定版本 `digest-material-e8b71a3de7c7aa50d6c424f4d6c54b0560e7f6855fd52d651c51aab56435f417@1`

> Jim Fan宣布新模型发布，GR00T 2 是面向通用机器人的世界—动作模型（World-Action Model，WAM）。 它接收语言指令、多视角相机画面和机器人状态，通过同一个扩散 Transformer 联合预测未来画面与动作序列，把“世界将如何变化”和“机器人应如何行动”一起学习。

> Cross-Adapt 的重点，是让机器人执行它自己没有示范过的任务。 演讲展示了人体动捕、UMI 夹爪、DexUMI 外骨骼及仿真经验向机器人的迁移。论文将其称为 X-Adapt：联合预测未来视频与动作，为不同身体的经验建立联系。这里的“零样本”针对目标机器人上的新任务；人体动捕和 UMI 路径仍使用目标机器人的其他任务数据来建立身体对应。

关联一手材料：

- GR00T 2: Scaling Robot Foundation Models for Generalization, Dexterity, and Adaptation (Technical Whitepaper, 135 pages)（NVIDIA GEAR Lab）· [原站](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf) · [本地原件](../../../../raw/a7316845d53aa61db023de15ca4f4fad422ed071f256d9fa7e8801aa7376dd50) · 版本 `digest-material-a7316845d53aa61db023de15ca4f4fad422ed071f256d9fa7e8801aa7376dd50@1`
  > 3 GR00T 2 Capabilities 6 3.1 Fast Adaptation: Zero-Shot Generalization and Few-Shot Mastery . . . . . . . . . . . . . . . . 6 3.2 X-Adaptability: Cross-Embodiment Skill Transfer . — PDF p.1


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `conflict`：原文将 RoboDojo 双臂任务（48% vs 26%、修正 14.4% 步）与 RoboLab 10 项单臂任务（49/50 vs 46/50）的 GPT-6 Astra 对照归因于 NVIDIA Research 的 Astranomy；核查确认该组数据实出自独立报告《GPT 6 Astra as an Embodied Policy》(Su et al., 2026-09)，Astranomy (Yang et al., 2026-10) 实测基准为 RoboLab-120。 [线索](https://research.nvidia.com/labs/srl/projects/astranomy/index.html)（关联：[《Agentic Robot 这一年：从规则拼接到后训练与编排闭环》](../../blogs/Agentic%20Robot%20%E8%BF%99%E4%B8%80%E5%B9%B4%EF%BC%9A%E4%BB%8E%E8%A7%84%E5%88%99%E6%8B%BC%E6%8E%A5%E5%88%B0%E5%90%8E%E8%AE%AD%E7%BB%83%E4%B8%8E%E7%BC%96%E6%8E%92%E9%97%AD%E7%8E%AF.md)）
- `not_disclosed`：Waddle Labs 在 YC Paper Club 分享中的 Rollout Context 蓝笔抓放与预测编码 OOD 特征误差检测，目前缺少公开同行评审论文与大规模真机误报/漏报阈值校准数据。 [线索](https://www.youtube.com/watch?v=JPt21ArQ8Ec&t=1117s)（关联：[《Agentic Robot 这一年：从规则拼接到后训练与编排闭环》](../../blogs/Agentic%20Robot%20%E8%BF%99%E4%B8%80%E5%B9%B4%EF%BC%9A%E4%BB%8E%E8%A7%84%E5%88%99%E6%8B%BC%E6%8E%A5%E5%88%B0%E5%90%8E%E8%AE%AD%E7%BB%83%E4%B8%8E%E7%BC%96%E6%8E%92%E9%97%AD%E7%8E%AF.md)）
- `unavailable`：待收录原文直链在在线浏览工具中返回抓取受限，正文事实依据入库 full\_text、作者博客首页目录及对应上游论文页面完成交叉确认。 [线索](https://yusenthebot.github.io/blog/posts/agentic-robot-evolution/)（关联：[《Agentic Robot 这一年：从规则拼接到后训练与编排闭环》](../../blogs/Agentic%20Robot%20%E8%BF%99%E4%B8%80%E5%B9%B4%EF%BC%9A%E4%BB%8E%E8%A7%84%E5%88%99%E6%8B%BC%E6%8E%A5%E5%88%B0%E5%90%8E%E8%AE%AD%E7%BB%83%E4%B8%8E%E7%BC%96%E6%8E%92%E9%97%AD%E7%8E%AF.md)）
- `pending_verification`：实体关系入库跳过 (Yusen Xie --affiliated\_with--\> ZENO AI)：valid\_from 非法日期（需完整 YYYY-MM-DD）（关联：[《Agentic Robot 这一年：从规则拼接到后训练与编排闭环》](../../blogs/Agentic%20Robot%20%E8%BF%99%E4%B8%80%E5%B9%B4%EF%BC%9A%E4%BB%8E%E8%A7%84%E5%88%99%E6%8B%BC%E6%8E%A5%E5%88%B0%E5%90%8E%E8%AE%AD%E7%BB%83%E4%B8%8E%E7%BC%96%E6%8E%92%E9%97%AD%E7%8E%AF.md)）
- `not_disclosed`：GR00T 2 模型代码与权重在 2026 年 11 月发布时标注计划于 12 月公开，截至当前收录时点尚未完成开源校验；白皮书亦未公开完整的预训练算力集群总卡时与训练成本，以及 Human-1M 其余 90 万小时闭源部分的开源时间表。 [线索](https://research.nvidia.com/labs/gear/gr00t-2/)（关联：[《NVIDIA GEAR GR00T 2：2B 世界动作模型、40 万小时 Human-1M 与 SimFoundry 全栈闭环》](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83GR00T%202%EF%BC%9A%E6%89%A9%E5%B1%95%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%9F%BA%E7%A1%80%E6%A8%A1%E5%9E%8B%E7%9A%84%E6%B3%9B%E5%8C%96%E3%80%81%E7%81%B5%E5%B7%A7%E6%80%A7%E4%B8%8E%E9%80%82%E5%BA%94%E8%83%BD%E5%8A%9B.md)）
- `not_disclosed`：当前所有真机成功率、Elo 评分与延迟加速数据均来自 NVIDIA GEAR 内部实验环境与 GearArena 评测平台，尚缺独立第三方实验室或外部工业产线在非受控环境下的跨平台复现基准。 [线索](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf)（关联：[《NVIDIA GEAR GR00T 2：2B 世界动作模型、40 万小时 Human-1M 与 SimFoundry 全栈闭环》](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83GR00T%202%EF%BC%9A%E6%89%A9%E5%B1%95%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%9F%BA%E7%A1%80%E6%A8%A1%E5%9E%8B%E7%9A%84%E6%B3%9B%E5%8C%96%E3%80%81%E7%81%B5%E5%B7%A7%E6%80%A7%E4%B8%8E%E9%80%82%E5%BA%94%E8%83%BD%E5%8A%9B.md)）
- `unavailable`：一手获取失败：GR00T Data Hardware Prototypes (GEAR UMI & GEAR DexUMI) (ValueError) [线索](https://research.nvidia.com/labs/gear/hardware-prototypes/)（关联：[《NVIDIA GEAR GR00T 2：2B 世界动作模型、40 万小时 Human-1M 与 SimFoundry 全栈闭环》](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83GR00T%202%EF%BC%9A%E6%89%A9%E5%B1%95%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%9F%BA%E7%A1%80%E6%A8%A1%E5%9E%8B%E7%9A%84%E6%B3%9B%E5%8C%96%E3%80%81%E7%81%B5%E5%B7%A7%E6%80%A7%E4%B8%8E%E9%80%82%E5%BA%94%E8%83%BD%E5%8A%9B.md)）
- `pending_verification`：实体关系入库跳过 (NVIDIA GEAR Lab --produces--\> GR00T 2)：valid\_from 非法日期（需完整 YYYY-MM-DD）（关联：[《NVIDIA GEAR GR00T 2：2B 世界动作模型、40 万小时 Human-1M 与 SimFoundry 全栈闭环》](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83GR00T%202%EF%BC%9A%E6%89%A9%E5%B1%95%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%9F%BA%E7%A1%80%E6%A8%A1%E5%9E%8B%E7%9A%84%E6%B3%9B%E5%8C%96%E3%80%81%E7%81%B5%E5%B7%A7%E6%80%A7%E4%B8%8E%E9%80%82%E5%BA%94%E8%83%BD%E5%8A%9B.md)）
- `unavailable`：NVIDIA 官方 CoRL 2026 博客文章（https://blogs.nvidia.com/blog/2026/11/09/practice-makes-precise-corl/，涵盖 Isaac Lab 3.0 + Newton 物理引擎及 DexBench / VABAR 工业基准）在直接抓取时返回 HTTP 403 Forbidden，本工作台仅通过联网检索与库内既有登记摘要核对核心事实，未获取该博文完整正文。 [线索](https://blogs.nvidia.com/blog/2026/11/09/practice-makes-precise-corl/)（关联：[《GR00T 2: World-Action Model for Physical AI and Agentic Robotics》](../../blogs/GR00T%202_%20World-Action%20Model%20for%20Physical%20AI%20and%20Agentic%20Robotics.md)）
- `not_disclosed`：GR00T 2 与 GR00T 2 Turbo 模型权重以及 Cross-Adapt（X-Adapt）完整代码在官方项目页仍标示为 Available in December（预计 2026 年 12 月开源）；同时白皮书未披露长时程连续运行（如整夜装配演示）超过 8 小时的平均故障间隔时间（MTBF）及人工接管率。 [线索](https://research.nvidia.com/labs/gear/gr00t-2/)（关联：[《GR00T 2: World-Action Model for Physical AI and Agentic Robotics》](../../blogs/GR00T%202_%20World-Action%20Model%20for%20Physical%20AI%20and%20Agentic%20Robotics.md)）

- [《Agentic Robot 这一年：从规则拼接到后训练与编排闭环》](../../blogs/Agentic%20Robot%20%E8%BF%99%E4%B8%80%E5%B9%B4%EF%BC%9A%E4%BB%8E%E8%A7%84%E5%88%99%E6%8B%BC%E6%8E%A5%E5%88%B0%E5%90%8E%E8%AE%AD%E7%BB%83%E4%B8%8E%E7%BC%96%E6%8E%92%E9%97%AD%E7%8E%AF.md)：已通过博客索引与多篇一手论文（arXiv、NVIDIA Research、Anthropic 官方发布页）完成交叉核查。原帖直链在抓取端受限，正文以入库全文为准；交叉核查发现原帖将独立评测报告《GPT 6 Astra as an Embodied Policy》(Su et al., 2026) 的 RoboDojo/RoboLab 数据误归于 NVIDIA Research 的 Astranomy (Yang et al., 2026)，已在文末「交叉核查与口径边界」单列厘清。
- [《NVIDIA GEAR GR00T 2：2B 世界动作模型、40 万小时 Human-1M 与 SimFoundry 全栈闭环》](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83GR00T%202%EF%BC%9A%E6%89%A9%E5%B1%95%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%9F%BA%E7%A1%80%E6%A8%A1%E5%9E%8B%E7%9A%84%E6%B3%9B%E5%8C%96%E3%80%81%E7%81%B5%E5%B7%A7%E6%80%A7%E4%B8%8E%E9%80%82%E5%BA%94%E8%83%BD%E5%8A%9B.md)：已穿透核查 NVIDIA GEAR 官方项目主页、完整 133 页技术白皮书 PDF（gr00t2\_whitepaper.pdf）、Hugging Face 开源数据集 nvidia/PhysicalAI-Human-1M-100K 及 GR00T Data Hardware Prototypes 硬件开源文档；完成架构参数、数据构成、实验边界与样本筛选口径核对，无核心缺口。
- [《GR00T 2: World-Action Model for Physical AI and Agentic Robotics》](../../blogs/GR00T%202_%20World-Action%20Model%20for%20Physical%20AI%20and%20Agentic%20Robotics.md)：本次核查穿透 CoRL 2026 演讲全文（6,903 字）、NVIDIA GEAR GR00T 2 官方项目页、135 页白皮书 gr00t2\_whitepaper.pdf、SimFoundry（arXiv:2606.28276）、GEAR DexUMI 硬件文档及 Hugging Face 数据集 PhysicalAI-Human-1M-100K：纠偏开源数据集正式仓名为 nvidia/PhysicalAI-Human-1M-100K（区分于 402,730 小时内部全集），核实 DexUMI 为单手 15 磁编码器+五指法向/剪切力传感+OAK 相机多协议开源，补齐 GR00T 2 Turbo 跨任务胜负分化、WAM API/ASPIRE 连续百次实测及白皮书触觉/汇率局限；blogs.nvidia.com CoRL 博客（Isaac Lab 3.0 / Newton / DexBench / VABAR）直抓遇 403，GR00T 2 权重标示 2026 年 12 月开源。
