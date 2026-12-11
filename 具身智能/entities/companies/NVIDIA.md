# NVIDIA

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 核心定位与说明：共同一作实习所在单位及资深作者归属机构。 母体研发代码主页 NVIDIA Research 统一机构入口 NVIDIA 官方 Robotics 博客专栏与 RSS 入口（blogs.nvidia.com/blog/category/robotics/feed/）。 Robota-RSI 项目代码与开源演示组织主页
- 关联账号与官方入口：
  - GitHub（NVIDIA）：[账号主页](https://github.com/NVIDIA) · 登记对象 `digest-publisher-65ef5c23b84176ec543431db` — 母体研发代码主页
  - GitHub (robota-ai)（NVIDIA）：[账号主页](https://github.com/robota-ai) · 登记对象 `digest-publisher-2a4d697b338a6be2e38f92a0` — Robota-RSI 项目代码与开源演示组织主页
  - Hugging Face（NVIDIA）：[账号主页](https://huggingface.co/nvidia) · 登记对象 `digest-publisher-33b65f9e9c613e549accf638`
  - Official Research（NVIDIA）：[机构／作者主页](https://www.nvidia.com/en-us/research/) · 登记对象 `digest-publisher-06bf3aa080c58962a981a138` — NVIDIA Research 统一机构入口
  - Official Robotics Blog（NVIDIA）：[机构／作者主页](https://blogs.nvidia.com/blog/category/robotics/) · 登记对象 `digest-publisher-b580468712a3eaca824463c8` — NVIDIA 官方 Robotics 博客专栏与 RSS 入口（blogs.nvidia.com/blog/category/robotics/feed/）。
  - Official Website（NVIDIA）：[机构／作者主页](https://www.nvidia.com/) · 登记对象 `digest-publisher-479f42ca565a93f3c71cd2a0`
  - web（NVIDIA）：[机构／作者主页](https://research.nvidia.com/) · 登记对象 `digest-publisher-ecad5c7a37dbc96da62c7f96` — 共同一作实习所在单位及资深作者归属机构。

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
- ← UC Berkeley · 合作 / 联合研发 · VABAR · joint\_research（rule_verified/verified）
- → [Elorian](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/companies/Elorian.md) · 投资 / 领投 · Seed Investor（rule_verified/verified）
- ← [Marco Pavone](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/people/Marco%20Pavone.md) · 任职 / 隶属（rule_verified/verified）
- → [Cognition](../../../AI%E5%BA%94%E7%94%A8%E4%B8%8E%E5%BC%80%E5%8F%91%E5%B7%A5%E5%85%B7/entities/companies/Cognition.md) · 供应 / 服务（rule_verified/verified）
- ← Spencer Huang · 任职 / 隶属 · Director of Product Management, Robotics（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [NVIDIA Robota-RSI：Robot-Use Agents的统一 Harness 预训练、整合与后训练](../../blogs/NVIDIA%20Robota-RSI%EF%BC%9ARobot-Use%20Agents%E7%9A%84%E7%BB%9F%E4%B8%80%20Harness%20%E9%A2%84%E8%AE%AD%E7%BB%83%E3%80%81%E6%95%B4%E5%90%88%E4%B8%8E%E5%90%8E%E8%AE%AD%E7%BB%83.md)

2026-12-09 · 来源：NVIDIA (arXiv:2612.13193) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/NVIDIA%20Robota-RSI%EF%BC%9ARobot-Use%20Agents%E7%9A%84%E7%BB%9F%E4%B8%80%20Harness%20%E9%A2%84%E8%AE%AD%E7%BB%83%E3%80%81%E6%95%B4%E5%90%88%E4%B8%8E%E5%90%8E%E8%AE%AD%E7%BB%83.md) · [微信原件](../../../../raw/0f2eb3a6cb8751f67b038f2eae300fe5aec55df8d1489b04b6fc05ac148c7031) · 固定版本 `digest-material-0f2eb3a6cb8751f67b038f2eae300fe5aec55df8d1489b04b6fc05ac148c7031@1`

> Robota-RSI 实现了 robot-use harness 的递归自我改进自动化。在模型权重保持固定的情况下，Coding Agent 利用执行反馈修订 Harness 指令和可执行工具。

> 预训练阶段在多个源任务之间学习一套共享策略和可执行工具库。整合阶段将工具组合、检查机制和恢复机制封装为 Skills，并以原生工具的形式提供，从而生成 Robota-Harness。后训练阶段则针对每个目标任务，调整一个独立副本的策略，同时保留继承而来的 Skills。

关联一手材料：

- Robota-RSI: Toward Unified Harness Pre-Training, Consolidation, and Post-Training for Robot-Use Agents (arXiv:2612.13193)（NVIDIA）· [原站](https://arxiv.org/abs/2612.13193) · [本地原件](../../../../raw/93d9195b4827143b6d476bcb62a9d1276343e1bcc2b3b4a761e9d2df3e7cd7f0) · 版本 `digest-material-93d9195b4827143b6d476bcb62a9d1276343e1bcc2b3b4a761e9d2df3e7cd7f0@1`
  > Robota-RSI automates recursive self-improvement of robot-use harnesses. — 原文提取

### [英伟达研究员说“仿真已解决”：柔体仿真跑进手机浏览器，具身训练卡点松动了？](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E7%A0%94%E7%A9%B6%E5%91%98%E8%AF%B4%E2%80%9C%E4%BB%BF%E7%9C%9F%E5%B7%B2%E8%A7%A3%E5%86%B3%E2%80%9D%EF%BC%9A%E6%9F%94%E4%BD%93%E4%BB%BF%E7%9C%9F%E8%B7%91%E8%BF%9B%E6%89%8B%E6%9C%BA%E6%B5%8F%E8%A7%88%E5%99%A8%EF%BC%8C%E5%85%B7%E8%BA%AB%E8%AE%AD%E7%BB%83%E5%8D%A1%E7%82%B9%E6%9D%BE%E5%8A%A8%E4%BA%86%EF%BC%9F.md)

2026-12-07 · 来源：大连理工大学 & NVIDIA (NeDO 项目组) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E7%A0%94%E7%A9%B6%E5%91%98%E8%AF%B4%E2%80%9C%E4%BB%BF%E7%9C%9F%E5%B7%B2%E8%A7%A3%E5%86%B3%E2%80%9D%EF%BC%9A%E6%9F%94%E4%BD%93%E4%BB%BF%E7%9C%9F%E8%B7%91%E8%BF%9B%E6%89%8B%E6%9C%BA%E6%B5%8F%E8%A7%88%E5%99%A8%EF%BC%8C%E5%85%B7%E8%BA%AB%E8%AE%AD%E7%BB%83%E5%8D%A1%E7%82%B9%E6%9D%BE%E5%8A%A8%E4%BA%86%EF%BC%9F.md) · [微信原件](../../../../raw/e32d9f9c823a3b4c3b028fc0fecde627da2de21b992bc4a38928312032b6e6a6) · 固定版本 `digest-material-e32d9f9c823a3b4c3b028fc0fecde627da2de21b992bc4a38928312032b6e6a6@1`

> NeDO 的核心思路非常克制：它把神经网络从“一步猜结果的预测器”，挪进了传统求解器的循环里，只回答一个更简单的问题——在当前这一步迭代里，每个顶点该往哪挪、挪多大步。

> 双层衣物仿真中，碰撞检测与防穿透截断合计占每步耗时的 64.9%，神经网络计算占 15.8%。

关联一手材料：

- Neural Deformable Optimizer (NeDO) Project Page & Interactive WebGPU Demo（大连理工大学 & NVIDIA (Jingyu Zhou, Chenyang Zhou, Junjie Cao, Miles Macklin, Anka He Chen)）· [原站](https://zhoujingyu.com/nedo/) · [本地原件](../../../../raw/0a86e82c2a8339a29d2953d847014f9abe0047d72cf83508725f8997f4583241) · 版本 `digest-material-0a86e82c2a8339a29d2953d847014f9abe0047d72cf83508725f8997f4583241@1`
  > Trained unsupervised on single-layer garments, NeDO generalizes without retraining to multi-layer outfits, robotic manipulation, novel energy formulations, volumetric bodies, and topological changes while remaining penetration-free. — 原文提取

### [2026 年具身智能领域引用量最高的 50 篇论文](../../blogs/2026%20%E5%B9%B4%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD%E9%A2%86%E5%9F%9F%E5%BC%95%E7%94%A8%E9%87%8F%E6%9C%80%E9%AB%98%E7%9A%84%2050%20%E7%AF%87%E8%AE%BA%E6%96%87.md)

2026-12-07 · 来源：Top 10 in Robot Learning 2026 (Jiafei Duan / NUS MAGIC Lab) · Top 3 Verified arXiv Papers · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/2026%20%E5%B9%B4%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD%E9%A2%86%E5%9F%9F%E5%BC%95%E7%94%A8%E9%87%8F%E6%9C%80%E9%AB%98%E7%9A%84%2050%20%E7%AF%87%E8%AE%BA%E6%96%87.md) · [微信原件](../../../../raw/c915c1074eab7808d1f17375084685020d43b55c35bdeeb14042b0dc3675b59a) · 固定版本 `digest-material-c915c1074eab7808d1f17375084685020d43b55c35bdeeb14042b0dc3675b59a@1`

> 本榜单基于 Robot Learning 2026 数据集。该数据集收录了 2026 年 1 月 1 日至 12 月 4 日期间首次发布于 arXiv 的机器人学习相关论文，共计 10,308 篇。

> 从最后一位作者所属机构的国家分布来看，中国以 3,213 篇排名第一，美国以 2,663 篇排名第二，两国合计占全部 10,308 篇论文的约 57%。

关联一手材料：

- World Action Models are Zero-shot Policies (DreamZero)（Seonghyeon Ye, Linxi "Jim" Fan, Joel Jang et al. (NVIDIA / UT Austin / Harvard / Georgia Tech)）· [原站](https://arxiv.org/abs/2602.15922) · [本地原件](../../../../raw/190356dc4ab0a0f71b261411dba4e19f3a3aaa9097b84fababbf90cf4a2e7ce7) · 版本 `digest-material-190356dc4ab0a0f71b261411dba4e19f3a3aaa9097b84fababbf90cf4a2e7ce7@1`
  > Abstract:State-of-the-art Vision-Language-Action (VLA) models excel at semantic generalization but struggle to generalize to unseen physical motions in novel environments. — 原文提取

### [机器人需要多少训练数据？如何真正提升策略成功率？](../../blogs/%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%9C%80%E8%A6%81%E5%A4%9A%E5%B0%91%E8%AE%AD%E7%BB%83%E6%95%B0%E6%8D%AE%EF%BC%9F%E5%A6%82%E4%BD%95%E7%9C%9F%E6%AD%A3%E6%8F%90%E5%8D%87%E7%AD%96%E7%95%A5%E6%88%90%E5%8A%9F%E7%8E%87%EF%BC%9F.md)

2026-12-03 · 来源：Voxel51 (Mohamad Louai Shehab) · Original Technical Survey & 9 Verified Primary Papers · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%9C%80%E8%A6%81%E5%A4%9A%E5%B0%91%E8%AE%AD%E7%BB%83%E6%95%B0%E6%8D%AE%EF%BC%9F%E5%A6%82%E4%BD%95%E7%9C%9F%E6%AD%A3%E6%8F%90%E5%8D%87%E7%AD%96%E7%95%A5%E6%88%90%E5%8A%9F%E7%8E%87%EF%BC%9F.md) · [微信原件](../../../../raw/61d8ee7eac25634bd5dfd4dc3cb74fb00078fda814c4e40f6b7c9ee3209386a8) · 固定版本 `digest-material-61d8ee7eac25634bd5dfd4dc3cb74fb00078fda814c4e40f6b7c9ee3209386a8@1`

> 增加机器人训练数据的时长，并不能可靠地提高策略成功率。跨场景、物体和任务的多样性更加重要。Lin 等人的研究发现，当每个环境中的示范数据超过约 50 条后，性能提升就变得非常有限。

> 机器人领域已经出现了Scaling Laws，但这些定律预测的是验证损失（Validation Loss）。在 EgoScale 的实验环境中，验证损失与成功率存在相关性，但在 ABC 研究的 16 个检查点中，验证损失与真实世界成功率并无相关性（r = −0.04）。

关联一手材料：

- EgoScale: Scaling Dexterous Manipulation with Diverse Egocentric Human Data（论文作者）· [原站](https://arxiv.org/abs/2602.16710) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1CUTnSUejWUAe8aHEIJZunMgoxTmzCkL1/view?usp=drivesdk) · 版本 `digest-material-39c691baf374a154e26ffc0098b97037875909495013d4017d97761716ff2735@1`
  > Human behavior is among the most scalable sources of data for learning physical intelligence, yet how to effectively leverage it for dexterous manipulation remains unclear. — PDF p.1

### [UT Austin&英伟达发布SimScale: 用Agent 扩展仿真数据，训练Sim-to-Real策略](../../blogs/UT%20Austin%26%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83SimScale_%20%E7%94%A8Agent%20%E6%89%A9%E5%B1%95%E4%BB%BF%E7%9C%9F%E6%95%B0%E6%8D%AE%EF%BC%8C%E8%AE%AD%E7%BB%83Sim-to-Real%E7%AD%96%E7%95%A5.md)

2026-12-03 · 来源：UT Austin · NVIDIA · SimScale (arXiv:2611.41502) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/UT%20Austin%26%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83SimScale_%20%E7%94%A8Agent%20%E6%89%A9%E5%B1%95%E4%BB%BF%E7%9C%9F%E6%95%B0%E6%8D%AE%EF%BC%8C%E8%AE%AD%E7%BB%83Sim-to-Real%E7%AD%96%E7%95%A5.md) · [微信原件](../../../../raw/59bb63caffa8ed4eeb8db765decb964187a3cdb8de0c380bc7e40f785d2591e7) · 固定版本 `digest-material-59bb63caffa8ed4eeb8db765decb964187a3cdb8de0c380bc7e40f785d2591e7@1`

> UT Austin 与 NVIDIA 团队提出的 SimScale\[1\]，把每个任务的一条人类仿真演示扩展成跨物体形状、跨初始位姿的训练数据，让视觉动作策略直接迁移到此前未见的真实物体。

> 为什么重要：扩大仿真数据时，物体要覆盖真实世界的变化，动作也要随几何改变。SimScale 将两端连接起来：智能体编写能够反复采样的物体生成器，再把人类示范中的操作顺序、观察动作和节奏适配到新物体上。它展示了如何让训练规模增长，同时减少逐个建模、逐个采集示范的人工投入。

关联一手材料：

- SimScale: Agentic Simulation Data Scaling for Sim-to-Real Policy Learning (arXiv:2611.41502v1) · UT Austin（NVIDIA）· [原站](https://arxiv.org/abs/2611.41502v1) · [本地原件](../../../../raw/921c8844031a96c6239c098e27dd48f1daa309b7ed517dbf535cb82f0431ced5) · 版本 `digest-material-921c8844031a96c6239c098e27dd48f1daa309b7ed517dbf535cb82f0431ced5@2`
  > for Sim-to-Real Policy LearningThanks: \*Equal contribution. †Equal advising. — 原文提取

### [MAWAM: A Multi-Agent World-Action Model for Coordinated Manipulation](../../blogs/MAWAM_%20A%20Multi-Agent%20World-Action%20Model%20for%20Coordinated%20Manipulation.md)

2026-11-18 · 来源：NVIDIA LPR Lab · NVIDIA GEAR Lab · HKU · MIT (arXiv:2611.25105v2) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/MAWAM_%20A%20Multi-Agent%20World-Action%20Model%20for%20Coordinated%20Manipulation.md) · [微信原件](../../../../raw/8f1cb39900b03eb9c40d6b280d45b04215ada8fa19eb4759d907fc176ee5b4af) · 固定版本 `digest-material-8f1cb39900b03eb9c40d6b280d45b04215ada8fa19eb4759d907fc176ee5b4af@1`

> Every move in a robot team changes the world in which its teammates must act. Coordinated manipulation therefore calls for predicting the team's actions together with the physical future they jointly create.

> We introduce MAWAM, a multi-agent world-action model that jointly generates each robot's future views and executable action chunks in a single sample. Built from a pretrained single-robot world-action backbone, MAWAM jointly denoises all robots' action and future-view tokens through cross-agent attention, while preserving a separate control interface for each robot.

关联一手材料：

- MAWAM: A Multi-Agent World-Action Model for Coordinated Manipulation (arXiv:2611.25105v2 Full Paper)（NVIDIA LPR Lab · NVIDIA GEAR Lab · HKU · MIT）· [原站](https://arxiv.org/abs/2611.25105v2) · [本地原件](../../../../raw/385309e9c3c241bde580b041e37a9e84963f13a5ada1b77ea36563a156151813) · 版本 `digest-material-385309e9c3c241bde580b041e37a9e84963f13a5ada1b77ea36563a156151813@1`
  > Every move in a robot team changes the world in which its teammates must act. Coordinated manipulation therefore calls for predicting the team’s actions together with the physical future they jointly create. — 原文提取

### [Fall 2026 GRASP SFI - Zhengyi Zen Luo, NVIDIA: From Motion Tracking to World Action Models for Humanoids](../../blogs/Fall%202026%20GRASP%20SFI%20-%20Zhengyi%20Zen%20Luo%2C%20NVIDIA_%20From%20Motion%20Tracking%20to%20World%20Action%20Models%20for%20Humanoids.md)

2026-11-18 · 来源：UPenn GRASP Lab · NVIDIA GEAR Lab · 罗正宜 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Fall%202026%20GRASP%20SFI%20-%20Zhengyi%20Zen%20Luo%2C%20NVIDIA_%20From%20Motion%20Tracking%20to%20World%20Action%20Models%20for%20Humanoids.md) · [微信原件](../../../../raw/49ce94c3013d2b2caf88754c516ea9b27e4385563f67a162687a9bba165d0573) · 固定版本 `digest-material-49ce94c3013d2b2caf88754c516ea9b27e4385563f67a162687a9bba165d0573@1`

> 【信源巡检核心摘要】 NVIDIA GEAR Lab 高级研究科学家罗正宜（Zhengyi Luo）2026年11月18日在宾夕法尼亚大学 GRASP Lab SFI Seminar 的受邀报告录像（其个人主页同步更新了该报告与 X 帖子链接），系统梳理人形机器人研究从全身动作追踪（SONIC）向世界动作模型与全身移动操作（GRAIL、CHIP、CHORD）的演进。

关联一手材料：

- Fall 2026 GRASP SFI: Zhengyi (Zen) Luo, NVIDIA, “From Motion Tracking to World Action Models for Humanoids”（GRASP Lab, University of Pennsylvania）· [原站](https://www.grasp.upenn.edu/events/fall-2026-grasp-sfi-zhengyi-zen-luo/) · [本地原件](../../../../raw/8440823841db017a6b11474c97b1673910d06447cdd285cc1b81ecc63fe137d3) · 版本 `digest-material-8440823841db017a6b11474c97b1673910d06447cdd285cc1b81ecc63fe137d3@1`
  > Language models became general by learning one simple task at enormous scale: predicting the next word. What is the equivalent for humanoid control? In this talk, I will argue that it is motion tracking. — 原文提取

### [英伟达机器人负责人：Agent将加速机器人开发与部署 / 世界模型与动作模型终将融合 / 系统0—3需要端侧与云端协同](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E6%9C%BA%E5%99%A8%E4%BA%BA%E8%B4%9F%E8%B4%A3%E4%BA%BA%EF%BC%9AAgent%E5%B0%86%E5%8A%A0%E9%80%9F%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%BC%80%E5%8F%91%E4%B8%8E%E9%83%A8%E7%BD%B2%20_%20%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E4%B8%8E%E5%8A%A8%E4%BD%9C%E6%A8%A1%E5%9E%8B%E7%BB%88%E5%B0%86%E8%9E%8D%E5%90%88%20_%20%E7%B3%BB%E7%BB%9F0%E2%80%943%E9%9C%80%E8%A6%81%E7%AB%AF%E4%BE%A7%E4%B8%8E%E4%BA%91%E7%AB%AF%E5%8D%8F%E5%90%8C.md)

2026-11-17 · 来源：The Information · AI Deep Dive · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E6%9C%BA%E5%99%A8%E4%BA%BA%E8%B4%9F%E8%B4%A3%E4%BA%BA%EF%BC%9AAgent%E5%B0%86%E5%8A%A0%E9%80%9F%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%BC%80%E5%8F%91%E4%B8%8E%E9%83%A8%E7%BD%B2%20_%20%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E4%B8%8E%E5%8A%A8%E4%BD%9C%E6%A8%A1%E5%9E%8B%E7%BB%88%E5%B0%86%E8%9E%8D%E5%90%88%20_%20%E7%B3%BB%E7%BB%9F0%E2%80%943%E9%9C%80%E8%A6%81%E7%AB%AF%E4%BE%A7%E4%B8%8E%E4%BA%91%E7%AB%AF%E5%8D%8F%E5%90%8C.md) · [微信原件](../../../../raw/18ec3f1264a5699ad42582981f779949281357bb770979557bda3c820a7fc571) · 固定版本 `digest-material-18ec3f1264a5699ad42582981f779949281357bb770979557bda3c820a7fc571@1`

> 而现在，像 Astra 这样的智能体 AI，经过针对物理世界的训练，对世界的物理规律有了不错的理解，也能很好地理解空间与时间的关系，也就是时空关系。因此，它能够研究物体的属性，上网找到可能已有的 CAD 模型，或者利用图片和视频。你并不一定要做一次完整、精确的三维扫描，只要拍一些照片和视频，它就能构建这些环境。 也就是说，过去要耗费几个月才能生成的合成素材和环境，现在一下子提速了 100 倍。

> Microduck 这种情况，我觉得 99%，甚至 98%，可能就可以接受。你让它翻个跟头，它大致做出来了，毕竟它很可爱嘛。 但你说得完全对。如果是工业机器人，要执行极其重要的任务，准确率就必须非常高，比如 99.99% 这样的水平。

关联一手材料：

- The Information AI Deep Dive: Deepu Talla (NVIDIA VP of Robotics & Edge AI) on OpenAI Astra, WAMs & System 0-3（The Information · AI Deep Dive）· [原站](https://www.youtube.com/watch?v=rarKwkLN-Bg) · [本地原件](../../../../raw/0d4741483831eaeaaaa7524e17079bfde7652a2e2fa6b67a7f8de55711e0bd38) · 版本 `digest-material-0d4741483831eaeaaaa7524e17079bfde7652a2e2fa6b67a7f8de55711e0bd38@1`
  > The Information · AI Deep Dive — Interview with Deepu Talla (VP of Robotics & Edge AI, NVIDIA) Primary Source Video URL: https://www.youtube.com/watch?v=rarKwkLN-Bg Channel: The Information (TITV / AI Deep Dive) — — 原文提取

### [英伟达发布GR00T 2：扩展机器人基础模型的泛化、灵巧性与适应能力](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83GR00T%202%EF%BC%9A%E6%89%A9%E5%B1%95%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%9F%BA%E7%A1%80%E6%A8%A1%E5%9E%8B%E7%9A%84%E6%B3%9B%E5%8C%96%E3%80%81%E7%81%B5%E5%B7%A7%E6%80%A7%E4%B8%8E%E9%80%82%E5%BA%94%E8%83%BD%E5%8A%9B.md)

2026-11-10 · 来源：NVIDIA Research (GEAR) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83GR00T%202%EF%BC%9A%E6%89%A9%E5%B1%95%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%9F%BA%E7%A1%80%E6%A8%A1%E5%9E%8B%E7%9A%84%E6%B3%9B%E5%8C%96%E3%80%81%E7%81%B5%E5%B7%A7%E6%80%A7%E4%B8%8E%E9%80%82%E5%BA%94%E8%83%BD%E5%8A%9B.md) · [微信原件](../../../../raw/5fce4929eaa97f54131e41f4c30cfe49f78864d9e7599780c9719b17dafd1bb9) · 固定版本 `digest-material-5fce4929eaa97f54131e41f4c30cfe49f78864d9e7599780c9719b17dafd1bb9@1`

> GR00T 2 使用三类数据组成的统一混合数据进行预训练：402,730 小时的人类工作场景第一视角视频，使用手持 UMI 夹爪、覆盖 2,897 项任务的 10,184 小时演示，以及 23,500 小时的机器人遥操作数据。

> GR00T 2 Turbo 从两个方面降低世界动作建模的开销：使用更小的联合视频动作 Transformer，参数量为 20 亿；以及采用压缩率更高的视频编码器，利用视频中的冗余信息。

关联一手材料：

- GR00T 2: Scaling Robot Foundation Models for Generalization, Dexterity, and Adaptation (Technical Whitepaper, 135 pages)（NVIDIA GEAR Lab）· [原站](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf) · [本地原件](../../../../raw/a7316845d53aa61db023de15ca4f4fad422ed071f256d9fa7e8801aa7376dd50) · 版本 `digest-material-a7316845d53aa61db023de15ca4f4fad422ed071f256d9fa7e8801aa7376dd50@1`
  > 3 GR00T 2 Capabilities 6 3.1 Fast Adaptation: Zero-Shot Generalization and Few-Shot Mastery . . . . . . . . . . . . . . . . 6 3.2 X-Adaptability: Cross-Embodiment Skill Transfer . — PDF p.1
- nvidia/PhysicalAI-Human-1M-100K (Open 100K Hours Egocentric Human Video Dataset)（NVIDIA）· [原站](https://huggingface.co/datasets/nvidia/PhysicalAI-Human-1M-100K) · [本地原件](../../../../raw/bd1a468524e7ffe1837c78a141b0b23b55c0b4d3d92938fa5584fcd5f5db05b2) · 版本 `digest-material-bd1a468524e7ffe1837c78a141b0b23b55c0b4d3d92938fa5584fcd5f5db05b2@1`
  > The worker repeatedly sews white lace fabric with a sewing machine after trimming loose threads. — 原文提取

### [Practice Makes Precise: At CoRL, NVIDIA and Partners Reveal How Robots Rehearse Delicate Work in Simulation](../../blogs/Practice%20Makes%20Precise_%20At%20CoRL%2C%20NVIDIA%20and%20Partners%20Reveal%20How%20Robots%20Rehearse%20Delicate%20Work%20in%20Simulation.md)

2026-11-09 · 来源：NVIDIA · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Practice%20Makes%20Precise_%20At%20CoRL%2C%20NVIDIA%20and%20Partners%20Reveal%20How%20Robots%20Rehearse%20Delicate%20Work%20in%20Simulation.md) · [微信原件](../../../../raw/400db212fe1ffd16742e2206d6709ed55bf4762c504508bb47c7b3e5b2aa10e7) · 固定版本 `digest-material-400db212fe1ffd16742e2206d6709ed55bf4762c504508bb47c7b3e5b2aa10e7@1`

> 【信源巡检核心摘要】 NVIDIA 于 2026 年 11 月 9 日在 CoRL 2026 发布 Isaac Lab 3.0 与开源物理引擎 Newton 的深度集成及 20 亿参数 World Action Model——GR00T 2，标志具身智能向高精度灵巧操作迈进。

关联一手材料：

- Practice Makes Precise: At CoRL, NVIDIA and Partners Reveal How Robots Rehearse Delicate Work in Simulation（NVIDIA）· [原站](https://blogs.nvidia.com/blog/practice-makes-precise-at-corl-nvidia-and-partners-reveal-how-robots-rehearse-delicate-work-in-simulation/) · [本地原件](../../../../raw/d273e5e1d465d065256ddd61e2eba32e967ef39631581e6a9e8eda97ed85da59) · 版本 `digest-material-d273e5e1d465d065256ddd61e2eba32e967ef39631581e6a9e8eda97ed85da59@1`
  > Practice Makes Precise: At CoRL, NVIDIA and Partners Reveal How Robots Rehearse Delicate Work in Simulation Source URL: — 原文提取
- isaac-sim/IsaacLab (Isaac Lab 3.0.0 Open-Source GitHub Repository)（NVIDIA）· [原站](https://github.com/isaac-sim/IsaacLab) · [本地原件](../../../../raw/86e124c8d79ff7f340d711146a9124da7b6a1ba298e9b6d0fe67c2cc1844805a) · 版本 `digest-material-86e124c8d79ff7f340d711146a9124da7b6a1ba298e9b6d0fe67c2cc1844805a@1`
  > GitHub Repository Snapshot: isaac-sim/IsaacLab (Isaac Lab 3.0.0) Repository URL: https://github.com/isaac-sim/IsaacLab Documentation Homepage: https://isaac-sim.github.io/IsaacLab Paper Reference: — 原文提取

### [Jim Fan 与 NVIDIA 在 CoRL 2026 发布 GR00T 2 世界动作模型（WAM）及 10 万小时开源示范数据集](../../blogs/Jim%20Fan%20%E4%B8%8E%20NVIDIA%20%E5%9C%A8%20CoRL%202026%20%E5%8F%91%E5%B8%83%20GR00T%202%20%E4%B8%96%E7%95%8C%E5%8A%A8%E4%BD%9C%E6%A8%A1%E5%9E%8B%EF%BC%88WAM%EF%BC%89%E5%8F%8A%2010%20%E4%B8%87%E5%B0%8F%E6%97%B6%E5%BC%80%E6%BA%90%E7%A4%BA%E8%8C%83%E6%95%B0%E6%8D%AE%E9%9B%86.md)

2026-11-09 · 来源：NVIDIA · CoRL 2026 (GR00T 2 / Isaac Lab 3.0) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Jim%20Fan%20%E4%B8%8E%20NVIDIA%20%E5%9C%A8%20CoRL%202026%20%E5%8F%91%E5%B8%83%20GR00T%202%20%E4%B8%96%E7%95%8C%E5%8A%A8%E4%BD%9C%E6%A8%A1%E5%9E%8B%EF%BC%88WAM%EF%BC%89%E5%8F%8A%2010%20%E4%B8%87%E5%B0%8F%E6%97%B6%E5%BC%80%E6%BA%90%E7%A4%BA%E8%8C%83%E6%95%B0%E6%8D%AE%E9%9B%86.md) · [微信原件](../../../../raw/a9a0c7f0b641c24ae7d02b4233b17baaaeb6b162b4d4fb3764f4aa749fb83793) · 固定版本 `digest-material-a9a0c7f0b641c24ae7d02b4233b17baaaeb6b162b4d4fb3764f4aa749fb83793@1`

> 【信源巡检核心摘要】 NVIDIA 机器人总监 Jim Fan（@DrJimFan）于 2026 年 11 月 9–12 日 CoRL 2026 联合推出基于 Cosmos 架构的新一代世界动作模型（WAM）GR00T 2，采用单一扩散 Transformer 联合预测未来视觉帧与电机动作，支持超 20 步、5 分钟以上长程灵巧操作及 X-Adapt 跨本体迁移。

关联一手材料：

- nvidia/PhysicalAI-Human-1M-100K (Open 100K Hours Egocentric Human Video Dataset)（NVIDIA）· [原站](https://huggingface.co/datasets/nvidia/PhysicalAI-Human-1M-100K) · [本地原件](../../../../raw/bd1a468524e7ffe1837c78a141b0b23b55c0b4d3d92938fa5584fcd5f5db05b2) · 版本 `digest-material-bd1a468524e7ffe1837c78a141b0b23b55c0b4d3d92938fa5584fcd5f5db05b2@1`
  > The worker repeatedly sews white lace fabric with a sewing machine after trimming loose threads. — 原文提取

### [Jim Fan (@DrJimFan)：CoRL 2026 主题演讲与 1.0X 原速真机自主操作预热视频澄清](../../blogs/Jim%20Fan%20%28%40DrJimFan%29%EF%BC%9ACoRL%202026%20%E4%B8%BB%E9%A2%98%E6%BC%94%E8%AE%B2%E4%B8%8E%201.0X%20%E5%8E%9F%E9%80%9F%E7%9C%9F%E6%9C%BA%E8%87%AA%E4%B8%BB%E6%93%8D%E4%BD%9C%E9%A2%84%E7%83%AD%E8%A7%86%E9%A2%91%E6%BE%84%E6%B8%85.md)

2026-11-09 · 来源：NVIDIA GEAR Lab · GR00T 2 Technical Release · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Jim%20Fan%20%28%40DrJimFan%29%EF%BC%9ACoRL%202026%20%E4%B8%BB%E9%A2%98%E6%BC%94%E8%AE%B2%E4%B8%8E%201.0X%20%E5%8E%9F%E9%80%9F%E7%9C%9F%E6%9C%BA%E8%87%AA%E4%B8%BB%E6%93%8D%E4%BD%9C%E9%A2%84%E7%83%AD%E8%A7%86%E9%A2%91%E6%BE%84%E6%B8%85.md) · [微信原件](../../../../raw/0ae571b551bb31cf203097d3d7c04b9a424cb96c7ad108a27b1f0839c3bc9fe5) · 固定版本 `digest-material-0ae571b551bb31cf203097d3d7c04b9a424cb96c7ad108a27b1f0839c3bc9fe5@1`

> 【信源巡检核心摘要】 NVIDIA Project GR00T 联合负责人兼 GEAR 具身智能研究主管 Jim Fan（X 账号 @DrJimFan）在 2026-11-09 至 11-12 德州奥斯汀 CoRL 2026 大会期间及会前在 X 引发广泛传播。

关联一手材料：

- GR00T 2 Official Technical Release: Scaling World-Action Models on 402,000 Hours of Human Video with X-Adapt & Jetson Thor 2B Turbo（NVIDIA GEAR Lab）· [原站](https://research.nvidia.com/labs/gear/gr00t-2/) · [本地原件](../../../../raw/c6f1bcb6d99d80a10ee03de0b047c533b6a55b761aecc635d5dd8bdad433f654) · 版本 `digest-material-c6f1bcb6d99d80a10ee03de0b047c533b6a55b761aecc635d5dd8bdad433f654@1`
  > 【信源巡检核心摘要】 NVIDIA GEAR Lab 在 CoRL 2026 正式上线下一代机器人基础模型 GR00T 2 官方技术页与白皮书（https://research.nvidia.com/labs/gear/gr00t-2/ ，代码栈关联 https://github.com/NVIDIA/Isaac-GR00T ）。 — 原文提取
- World Action Models are Zero-shot Policies (DreamZero)（Seonghyeon Ye, Linxi "Jim" Fan, Joel Jang et al. (NVIDIA / UT Austin / Harvard / Georgia Tech)）· [原站](https://arxiv.org/abs/2602.15922) · [本地原件](../../../../raw/190356dc4ab0a0f71b261411dba4e19f3a3aaa9097b84fababbf90cf4a2e7ce7) · 版本 `digest-material-190356dc4ab0a0f71b261411dba4e19f3a3aaa9097b84fababbf90cf4a2e7ce7@1`
  > Abstract:State-of-the-art Vision-Language-Action (VLA) models excel at semantic generalization but struggle to generalize to unseen physical motions in novel environments. — 原文提取

### [GR00T 2: World-Action Model for Physical AI and Agentic Robotics](../../blogs/GR00T%202_%20World-Action%20Model%20for%20Physical%20AI%20and%20Agentic%20Robotics.md)

2026-11-09 · 来源：NVIDIA GEAR Lab · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/GR00T%202_%20World-Action%20Model%20for%20Physical%20AI%20and%20Agentic%20Robotics.md) · [微信原件](../../../../raw/e8b71a3de7c7aa50d6c424f4d6c54b0560e7f6855fd52d651c51aab56435f417) · 固定版本 `digest-material-e8b71a3de7c7aa50d6c424f4d6c54b0560e7f6855fd52d651c51aab56435f417@1`

> Jim Fan宣布新模型发布，GR00T 2 是面向通用机器人的世界—动作模型（World-Action Model，WAM）。 它接收语言指令、多视角相机画面和机器人状态，通过同一个扩散 Transformer 联合预测未来画面与动作序列，把“世界将如何变化”和“机器人应如何行动”一起学习。

> Cross-Adapt 的重点，是让机器人执行它自己没有示范过的任务。 演讲展示了人体动捕、UMI 夹爪、DexUMI 外骨骼及仿真经验向机器人的迁移。论文将其称为 X-Adapt：联合预测未来视频与动作，为不同身体的经验建立联系。这里的“零样本”针对目标机器人上的新任务；人体动捕和 UMI 路径仍使用目标机器人的其他任务数据来建立身体对应。

关联一手材料：

- GR00T 2: Scaling Robot Foundation Models for Generalization, Dexterity, and Adaptation (Technical Whitepaper, 135 pages)（NVIDIA GEAR Lab）· [原站](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf) · [本地原件](../../../../raw/a7316845d53aa61db023de15ca4f4fad422ed071f256d9fa7e8801aa7376dd50) · 版本 `digest-material-a7316845d53aa61db023de15ca4f4fad422ed071f256d9fa7e8801aa7376dd50@1`
  > 3 GR00T 2 Capabilities 6 3.1 Fast Adaptation: Zero-Shot Generalization and Few-Shot Mastery . . . . . . . . . . . . . . . . 6 3.2 X-Adaptability: Cross-Embodiment Skill Transfer . — PDF p.1
- nvidia/PhysicalAI-Human-1M-100K (Open 100K Hours Egocentric Human Video Dataset)（NVIDIA）· [原站](https://huggingface.co/datasets/nvidia/PhysicalAI-Human-1M-100K) · [本地原件](../../../../raw/bd1a468524e7ffe1837c78a141b0b23b55c0b4d3d92938fa5584fcd5f5db05b2) · 版本 `digest-material-bd1a468524e7ffe1837c78a141b0b23b55c0b4d3d92938fa5584fcd5f5db05b2@1`
  > The worker repeatedly sews white lace fabric with a sewing machine after trimming loose threads. — 原文提取

### [VABAR: A Variational Automation Benchmark for Agentic Robotics](../../blogs/VABAR_%20A%20Variational%20Automation%20Benchmark%20for%20Agentic%20Robotics.md)

2026-11-04 · 来源：UC Berkeley · Siemens · NVIDIA (arXiv:2611.06881) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/VABAR_%20A%20Variational%20Automation%20Benchmark%20for%20Agentic%20Robotics.md) · [微信原件](../../../../raw/00e65d014334737c93bf9c3e2b52fcda93f4e401273dccd91ba418993fabf9f5) · 固定版本 `digest-material-00e65d014334737c93bf9c3e2b52fcda93f4e401273dccd91ba418993fabf9f5@1`

> For robots to operate reliably in commercial and industrial applications, they must persistently perform specific tasks with known variations in object shape and pose. We call this Variational Automation (VA) to differentiate these settings from fixed automation.

> We introduce the Variational Automation Benchmark for Agentic Robotics (VABAR), an open, easily replicable, simulation-based manipulation benchmark to systematically evaluating agentic robotics systems.

关联一手材料：

- VABAR: A Variational Automation Benchmark for Agentic Robotics (arXiv:2611.06881v1 Full Text)（UC Berkeley AUTOLab · Siemens · NVIDIA）· [原站](https://arxiv.org/abs/2611.06881) · [本地原件](../../../../raw/1c81f9b4eafcdde4e0df08aa3d5ba6c4fa556ba8d34b72e97f0e0aacf1482bc4) · 版本 `digest-material-1c81f9b4eafcdde4e0df08aa3d5ba6c4fa556ba8d34b72e97f0e0aacf1482bc4@1`
  > For robots to operate reliably in commercial and industrial applications, they must persistently perform specific tasks with known variations in object shape and pose. — 原文提取

### [GR00T 2 Official Technical Release: Scaling World-Action Models on 402,000 Hours of Human Video with X-Adapt & Jetson Thor 2B Turbo](../../blogs/GR00T%202%20Official%20Technical%20Release_%20Scaling%20World-Action%20Models%20on%20402%2C000%20Hours%20of%20Human%20Video%20with%20X-Adapt%20%26.md)

2026-11-04 · 来源：NVIDIA GEAR Lab · GR00T 2 Technical Release · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/GR00T%202%20Official%20Technical%20Release_%20Scaling%20World-Action%20Models%20on%20402%2C000%20Hours%20of%20Human%20Video%20with%20X-Adapt%20%26.md) · [微信原件](../../../../raw/c6f1bcb6d99d80a10ee03de0b047c533b6a55b761aecc635d5dd8bdad433f654) · 固定版本 `digest-material-c6f1bcb6d99d80a10ee03de0b047c533b6a55b761aecc635d5dd8bdad433f654@1`

> 【信源巡检核心摘要】 NVIDIA GEAR Lab 在 CoRL 2026 正式上线下一代机器人基础模型 GR00T 2 官方技术页与白皮书（https://research.nvidia.com/labs/gear/gr00t-2/ ，代码栈关联 https://github.com/NVIDIA/Isaac-GR00T ）。

关联一手材料：

- GR00T 2 Official Technical Release: Scaling World-Action Models on 402,000 Hours of Human Video with X-Adapt & Jetson Thor 2B Turbo（NVIDIA GEAR Lab）· [原站](https://research.nvidia.com/labs/gear/gr00t-2/) · [本地原件](../../../../raw/c6f1bcb6d99d80a10ee03de0b047c533b6a55b761aecc635d5dd8bdad433f654) · 版本 `digest-material-c6f1bcb6d99d80a10ee03de0b047c533b6a55b761aecc635d5dd8bdad433f654@1`
  > 【信源巡检核心摘要】 NVIDIA GEAR Lab 在 CoRL 2026 正式上线下一代机器人基础模型 GR00T 2 官方技术页与白皮书（https://research.nvidia.com/labs/gear/gr00t-2/ ，代码栈关联 https://github.com/NVIDIA/Isaac-GR00T ）。 — 原文提取

### [使用Pico 4 Ultra采集Egocentric Data：规格、对比与Workflow](../../blogs/%E4%BD%BF%E7%94%A8Pico%204%20Ultra%E9%87%87%E9%9B%86Egocentric%20Data%EF%BC%9A%E8%A7%84%E6%A0%BC%E3%80%81%E5%AF%B9%E6%AF%94%E4%B8%8EWorkflow.md)

2026-09-14 · 来源：Unidata · Production Workflow · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E4%BD%BF%E7%94%A8Pico%204%20Ultra%E9%87%87%E9%9B%86Egocentric%20Data%EF%BC%9A%E8%A7%84%E6%A0%BC%E3%80%81%E5%AF%B9%E6%AF%94%E4%B8%8EWorkflow.md) · [微信原件](../../../../raw/11321de331892daf77b4a57c3b843e745f411f0f96235835315444d9de21061c) · 固定版本 `digest-material-11321de331892daf77b4a57c3b843e745f411f0f96235835315444d9de21061c@1`

> 你可以在 Pico 4 Ultra上部署自己的录制服务，并直接从头显读取其摄像头、手部追踪和全身姿态数据。并非每款头显都允许你触达这些数据，正是这种访问权限让egocentric 数据采集在此变得切实可行。

> 不过，仅靠头显无法覆盖fine manipulation。这需要腕部摄像头，而随之而来的是需要对齐的第二个时钟，以及每个 episode 都要通过的一次检查。这就是我们运行的两套setup ，在采集项目中，选择其中一套是第一个真正的决策。

关联一手材料：

- EgoScale: Scaling Dexterous Manipulation with Diverse Egocentric Human Data（论文作者）· [原站](https://arxiv.org/abs/2602.16710) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1CUTnSUejWUAe8aHEIJZunMgoxTmzCkL1/view?usp=drivesdk) · 版本 `digest-material-39c691baf374a154e26ffc0098b97037875909495013d4017d97761716ff2735@1`
  > Human behavior is among the most scalable sources of data for learning physical intelligence, yet how to effectively leverage it for dexterous manipulation remains unclear. — PDF p.1

### [GR00T N1 & N1.5: An Open Foundation Model for Generalist Humanoid Robots (arXiv:2503.14734)](../../blogs/GR00T%20N1%20%26%20N1.5_%20An%20Open%20Foundation%20Model%20for%20Generalist%20Humanoid%20Robots%20%28arXiv_2503.14734%29.md)

2026-06-15 · 来源：arXiv:2503.14734 · GR00T N1 & N1.5 · 状态：已整理

[单篇导读（blogs/）](../../blogs/GR00T%20N1%20%26%20N1.5_%20An%20Open%20Foundation%20Model%20for%20Generalist%20Humanoid%20Robots%20%28arXiv_2503.14734%29.md) · [微信原件](../../../../raw/c9a0741e776758e779354cc88a1fd8559e8046bff55f8b58cd12e7937629373e) · 固定版本 `digest-material-c9a0741e776758e779354cc88a1fd8559e8046bff55f8b58cd12e7937629373e@2`

> 【信源巡检核心摘要】 NVIDIA GEAR Lab 发布通用人形机器人开源基础模型 GR00T N1 与 N1.5 技术报告（https://arxiv.org/abs/2503.14734）及官方代码库 https://github.com/NVIDIA/Isaac-GR00T 与全身控制框架 https://github.com/NVlabs/GR00T-WholeBodyControl 。

关联一手材料：

- GR00T N1 & N1.5: An Open Foundation Model for Generalist Humanoid Robots (arXiv:2503.14734)（NVIDIA GEAR Lab）· [原站](https://arxiv.org/abs/2503.14734) · [本地原件](../../../../raw/c9a0741e776758e779354cc88a1fd8559e8046bff55f8b58cd12e7937629373e) · 版本 `digest-material-c9a0741e776758e779354cc88a1fd8559e8046bff55f8b58cd12e7937629373e@2`
  > 【信源巡检核心摘要】 NVIDIA GEAR Lab 发布通用人形机器人开源基础模型 GR00T N1 与 N1.5 技术报告（https://arxiv.org/abs/2503.14734）及官方代码库 https://github.com/NVIDIA/Isaac-GR00T 与全身控制框架 https://github.com/NVlabs/GR00T-WholeBodyControl 。 — 原文提取

### [专访Danfei Xu：人类数据是伪装成另一种形式的机器人数据](../../blogs/%E4%B8%93%E8%AE%BFDanfei%20Xu%EF%BC%9A%E4%BA%BA%E7%B1%BB%E6%95%B0%E6%8D%AE%E6%98%AF%E4%BC%AA%E8%A3%85%E6%88%90%E5%8F%A6%E4%B8%80%E7%A7%8D%E5%BD%A2%E5%BC%8F%E7%9A%84%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%95%B0%E6%8D%AE.md)

2026-03-23 · 来源：NVIDIA & Georgia Tech · EgoScale (arXiv:2602.16710) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E4%B8%93%E8%AE%BFDanfei%20Xu%EF%BC%9A%E4%BA%BA%E7%B1%BB%E6%95%B0%E6%8D%AE%E6%98%AF%E4%BC%AA%E8%A3%85%E6%88%90%E5%8F%A6%E4%B8%80%E7%A7%8D%E5%BD%A2%E5%BC%8F%E7%9A%84%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%95%B0%E6%8D%AE.md) · [微信原件](../../../../raw/6b994c422a6b5ed6332abda16ec1d5b63ec609df2cc1b637063d998161f90937) · 固定版本 `digest-material-6b994c422a6b5ed6332abda16ec1d5b63ec609df2cc1b637063d998161f90937@1`

> 关于Human Data，我们在2025年用了大半年的时间去展现以及科普一些最前沿的学术工作，集锦可以参考总结篇：Human Data—The “Key” to Robot Data。去年的工作汇总更多的是在全身运动控制，在进入2026年，随着EgoScale等工作发布，我们看到了人类数据在机器人操作上的可能性。

> Danfei Xu是Georgia Tech的助理教授，同时也参与NVIDIA Research的部分研究工作。他于 2021 年在斯坦福大学获得计算机科学博士学位，师从李飞飞（Fei-Fei Li）和 Silvio Savarese，本科毕业于哥伦比亚大学工程与应用科学学院。

关联一手材料：

- EgoScale: Scaling Dexterous Manipulation with Diverse Egocentric Human Data（论文作者）· [原站](https://arxiv.org/abs/2602.16710) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1CUTnSUejWUAe8aHEIJZunMgoxTmzCkL1/view?usp=drivesdk) · 版本 `digest-material-39c691baf374a154e26ffc0098b97037875909495013d4017d97761716ff2735@1`
  > Human behavior is among the most scalable sources of data for learning physical intelligence, yet how to effectively leverage it for dexterous manipulation remains unclear. — PDF p.1

### [Cosmos Policy: Fine-Tuning Video Models for Visuomotor Control and Planning](../../blogs/Cosmos%20Policy_%20Fine-Tuning%20Video%20Models%20for%20Visuomotor%20Control%20and%20Planning.md)

2026-01-22 · 来源：NVIDIA · Stanford University (arXiv:2601.16163) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Cosmos%20Policy_%20Fine-Tuning%20Video%20Models%20for%20Visuomotor%20Control%20and%20Planning.md) · [微信原件](../../../../raw/88ec9eecf87c6fe35d1c951d82fda0d2c4f4dd5ad0f43a724a6fab40dc217150) · 固定版本 `digest-material-88ec9eecf87c6fe35d1c951d82fda0d2c4f4dd5ad0f43a724a6fab40dc217150@1`

> Abstract:Recent video generation models demonstrate remarkable ability to capture complex physical interactions and scene evolution over time.

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.

关联一手材料：

- nvidia/Cosmos-Policy-ALOHA-Predict2-2B Model Card（NVIDIA）· [原站](https://huggingface.co/nvidia/Cosmos-Policy-ALOHA-Predict2-2B/raw/main/README.md) · [本地原件](../../../../raw/8537c3c114ed433aa5e68e407be04c222e0d0a65d7748328a1b8acd49edf9abe) · 版本 `digest-material-8537c3c114ed433aa5e68e407be04c222e0d0a65d7748328a1b8acd49edf9abe@1`
  > Cosmos-Policy-ALOHA-Predict2-2B is a 2B-parameter bimanual robot manipulation policy model fine-tuned from the NVIDIA Cosmos-Predict2-2B-Video2World video foundation model. — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 💬 追问与核查：《英伟达机器人负责人：Agent将加速机器人开发与部署 / 世界模型与动作模型…》

- nv怎么这么多机器人团队这么多负责人，还有啥比较重要的负责人吗

关联文章：[《英伟达机器人负责人：Agent将加速机器人开发与部署 / 世界模型与动作模型终将融合 / 系统0—3需要端侧与云端协同》](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E6%9C%BA%E5%99%A8%E4%BA%BA%E8%B4%9F%E8%B4%A3%E4%BA%BA%EF%BC%9AAgent%E5%B0%86%E5%8A%A0%E9%80%9F%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%BC%80%E5%8F%91%E4%B8%8E%E9%83%A8%E7%BD%B2%20_%20%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E4%B8%8E%E5%8A%A8%E4%BD%9C%E6%A8%A1%E5%9E%8B%E7%BB%88%E5%B0%86%E8%9E%8D%E5%90%88%20_%20%E7%B3%BB%E7%BB%9F0%E2%80%943%E9%9C%80%E8%A6%81%E7%AB%AF%E4%BE%A7%E4%B8%8E%E4%BA%91%E7%AB%AF%E5%8D%8F%E5%90%8C.md)

> 追查结论摘要：NVIDIA 具身智能计算栈与 System 0-3 架构（核心定义）：由 NVIDIA Robotics 与 Edge AI 负责人 Deepu Talla 在 The Information AI Deep Dive 访谈中提出，以 Three Computers（DGX 训练集群、Omniverse/Isaac/Newton 物理仿真、Jetson 与 RTX Spark PC 端侧推理）为底座，结合代理式仿真工作流（如 OpenAI Astra 生成 CAD/Blen…

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：GitHub 仓库 github.com/robota-ai/robota 当前仅公开 README 与展示素材，明确标注完整代码将在两周后释放；双臂 YAM 真机任务（Mahjong Kong 与 Logo Assembly）仅展示定性演示，未披露真机试次数、成功率分母及连续运行 MTBF。 [线索](https://github.com/robota-ai/robota)（关联：[《NVIDIA Robota-RSI：Robot-Use Agents的统一 Harness 预训练、整合与后训练》](../../blogs/NVIDIA%20Robota-RSI%EF%BC%9ARobot-Use%20Agents%E7%9A%84%E7%BB%9F%E4%B8%80%20Harness%20%E9%A2%84%E8%AE%AD%E7%BB%83%E3%80%81%E6%95%B4%E5%90%88%E4%B8%8E%E5%90%8E%E8%AE%AD%E7%BB%83.md)）
- `pending_verification`：RoboDojo 评测经物理审查从 42 项剔除 15 项后余 27 项/34 配置，Opus 5.5 49.4% 成功率属开发集布局口径；RoboWild 十项 Mobile ALOHA 任务在最终独立测试集上原生成功率仅 6/40（15.0%），10 项中有 7 项测试原生成功率为 0/4。 [线索](https://arxiv.org/abs/2612.13193)（关联：[《NVIDIA Robota-RSI：Robot-Use Agents的统一 Harness 预训练、整合与后训练》](../../blogs/NVIDIA%20Robota-RSI%EF%BC%9ARobot-Use%20Agents%E7%9A%84%E7%BB%9F%E4%B8%80%20Harness%20%E9%A2%84%E8%AE%AD%E7%BB%83%E3%80%81%E6%95%B4%E5%90%88%E4%B8%8E%E5%90%8E%E8%AE%AD%E7%BB%83.md)）
- `not_disclosed`：NeDO 开源仓库当前仅释出简化推理代码（infer.py）与预训练权重，完整的无监督训练脚本、数据集预处理管线及可配置历史窗口长度（k\_his）支持尚未公开。 [线索](https://github.com/zhojyu/nedo)（关联：[《英伟达研究员说“仿真已解决”：柔体仿真跑进手机浏览器，具身训练卡点松动了？》](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E7%A0%94%E7%A9%B6%E5%91%98%E8%AF%B4%E2%80%9C%E4%BB%BF%E7%9C%9F%E5%B7%B2%E8%A7%A3%E5%86%B3%E2%80%9D%EF%BC%9A%E6%9F%94%E4%BD%93%E4%BB%BF%E7%9C%9F%E8%B7%91%E8%BF%9B%E6%89%8B%E6%9C%BA%E6%B5%8F%E8%A7%88%E5%99%A8%EF%BC%8C%E5%85%B7%E8%BA%AB%E8%AE%AD%E7%BB%83%E5%8D%A1%E7%82%B9%E6%9D%BE%E5%8A%A8%E4%BA%86%EF%BC%9F.md)）
- `pending_verification`：当前全部性能与穿模基准对比（VBD、GIPC、ContourCraft、SENC、ClothTransformer）均由作者团队在自设场景下测得，尚未有第三方在机器人真机策略训练（如 Newton 或 Isaac Lab 闭环）中独立复现其 Sim2Real 迁移收益。 [线索](https://zhoujingyu.com/nedo.pdf)（关联：[《英伟达研究员说“仿真已解决”：柔体仿真跑进手机浏览器，具身训练卡点松动了？》](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E7%A0%94%E7%A9%B6%E5%91%98%E8%AF%B4%E2%80%9C%E4%BB%BF%E7%9C%9F%E5%B7%B2%E8%A7%A3%E5%86%B3%E2%80%9D%EF%BC%9A%E6%9F%94%E4%BD%93%E4%BB%BF%E7%9C%9F%E8%B7%91%E8%BF%9B%E6%89%8B%E6%9C%BA%E6%B5%8F%E8%A7%88%E5%99%A8%EF%BC%8C%E5%85%B7%E8%BA%AB%E8%AE%AD%E7%BB%83%E5%8D%A1%E7%82%B9%E6%9D%BE%E5%8A%A8%E4%BA%86%EF%BC%9F.md)）
- `not_disclosed`：Robot Learning 2026 榜单未纳入无公开 API 的 Google Scholar 引用数，且 Top 50 中第 4 至第 50 名除此前工作台已单独收录篇目外，其余 40 余篇仅基于 papers.json 元数据核验引用/机构/Stars，未逐篇穿透全文 PDF 验证真机消融边界。 [线索](https://jiafei1224.github.io/top10robotlearning2026.github.io/)（关联：[《2026 年具身智能领域引用量最高的 50 篇论文》](../../blogs/2026%20%E5%B9%B4%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD%E9%A2%86%E5%9F%9F%E5%BC%95%E7%94%A8%E9%87%8F%E6%9C%80%E9%AB%98%E7%9A%84%2050%20%E7%AF%87%E8%AE%BA%E6%96%87.md)）
- `unavailable`：Deepak Pathak（Skild AI）2026 年 AI Engineer 演讲视频页面返回脚本壳，未能自动提取完整逐字稿，仅核验视频标题与引用归属。 [线索](https://www.youtube.com/watch?v=jFHteJjRl8A)（关联：[《机器人需要多少训练数据？如何真正提升策略成功率？》](../../blogs/%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%9C%80%E8%A6%81%E5%A4%9A%E5%B0%91%E8%AE%AD%E7%BB%83%E6%95%B0%E6%8D%AE%EF%BC%9F%E5%A6%82%E4%BD%95%E7%9C%9F%E6%AD%A3%E6%8F%90%E5%8D%87%E7%AD%96%E7%95%A5%E6%88%90%E5%8A%9F%E7%8E%87%EF%BC%9F.md)）
- `pending_verification`：原文参考资料中仅列书目未附直链的文献（Ken Goldberg Science Robotics 2025 与 ICRA 2026 主旨演讲、Jim Fan MACHINA 2026 主旨演讲、Physical Intelligence π\*0.6、SCIZOR、DemInf、Geometric Entropy、Is Diversity All You Need）本次仅核验摘要或 Voxel51 转述口径，未逐页审计 PDF 全文实验表。 [线索](https://voxel51.com/blog/robot-policy-training-data)（关联：[《机器人需要多少训练数据？如何真正提升策略成功率？》](../../blogs/%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%9C%80%E8%A6%81%E5%A4%9A%E5%B0%91%E8%AE%AD%E7%BB%83%E6%95%B0%E6%8D%AE%EF%BC%9F%E5%A6%82%E4%BD%95%E7%9C%9F%E6%AD%A3%E6%8F%90%E5%8D%87%E7%AD%96%E7%95%A5%E6%88%90%E5%8A%9F%E7%8E%87%EF%BC%9F.md)）
- `not_disclosed`：Dream Machines 与 Voxel51 均未披露工业现场连续无监督运行千小时级平均无故障时间（MTBF）及跨多厂区产线泛化数据。 [线索](https://dream-machines.eu/blog/pi05-fine-tuning)（关联：[《机器人需要多少训练数据？如何真正提升策略成功率？》](../../blogs/%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%9C%80%E8%A6%81%E5%A4%9A%E5%B0%91%E8%AE%AD%E7%BB%83%E6%95%B0%E6%8D%AE%EF%BC%9F%E5%A6%82%E4%BD%95%E7%9C%9F%E6%AD%A3%E6%8F%90%E5%8D%87%E7%AD%96%E7%95%A5%E6%88%90%E5%8A%9F%E7%8E%87%EF%BC%9F.md)）
- `unverified_claim`：实体关系入库跳过 (Mohamad Louai Shehab --affiliated\_with--\> Voxel51)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《机器人需要多少训练数据？如何真正提升策略成功率？》](../../blogs/%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%9C%80%E8%A6%81%E5%A4%9A%E5%B0%91%E8%AE%AD%E7%BB%83%E6%95%B0%E6%8D%AE%EF%BC%9F%E5%A6%82%E4%BD%95%E7%9C%9F%E6%AD%A3%E6%8F%90%E5%8D%87%E7%AD%96%E7%95%A5%E6%88%90%E5%8A%9F%E7%8E%87%EF%BC%9F.md)）
- `unverified_claim`：实体关系入库跳过 (Seohong Park --affiliated\_with--\> BAIR (Berkeley AI Research))：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《机器人需要多少训练数据？如何真正提升策略成功率？》](../../blogs/%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%9C%80%E8%A6%81%E5%A4%9A%E5%B0%91%E8%AE%AD%E7%BB%83%E6%95%B0%E6%8D%AE%EF%BC%9F%E5%A6%82%E4%BD%95%E7%9C%9F%E6%AD%A3%E6%8F%90%E5%8D%87%E7%AD%96%E7%95%A5%E6%88%90%E5%8A%9F%E7%8E%87%EF%BC%9F.md)）
- `unverified_claim`：实体关系入库跳过 (Ken Goldberg --founded--\> Ambi Robotics)：谓词 'founded' 不允许 from 实体类型 'company'（仅允许 \['person'\]）（关联：[《机器人需要多少训练数据？如何真正提升策略成功率？》](../../blogs/%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%9C%80%E8%A6%81%E5%A4%9A%E5%B0%91%E8%AE%AD%E7%BB%83%E6%95%B0%E6%8D%AE%EF%BC%9F%E5%A6%82%E4%BD%95%E7%9C%9F%E6%AD%A3%E6%8F%90%E5%8D%87%E7%AD%96%E7%95%A5%E6%88%90%E5%8A%9F%E7%8E%87%EF%BC%9F.md)）
- `not_disclosed`：GitHub 仓库 ARISE-Initiative/simscale 仅开源 Isaac Lab 3.0.0 仿真环境、DexMimicGen 扩展脚本、YAM 动力学标定及并行评测基建，未包含 AssetEngine（三子智能体搜索与程序化生成器编写闭环）与 DemoEngine（分镜提取及并行脚本适配智能体）的 LLM Agent 编排源码；项目页交互生成器仅暴露已生成的类别参数面板。 [线索](https://github.com/ARISE-Initiative/simscale)（关联：[《UT Austin&英伟达发布SimScale: 用Agent 扩展仿真数据，训练Sim-to-Real策略》](../../blogs/UT%20Austin%26%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83SimScale_%20%E7%94%A8Agent%20%E6%89%A9%E5%B1%95%E4%BB%BF%E7%9C%9F%E6%95%B0%E6%8D%AE%EF%BC%8C%E8%AE%AD%E7%BB%83Sim-to-Real%E7%AD%96%E7%95%A5.md)）
- `not_disclosed`：Hugging Face 公开的 56,908 条轨迹（401.07 小时）由 Isaac Lab 2 生成，而当前开源代码库基于 Isaac Lab 3.0.0 与 Isaac Sim 6.2，仓库明确提示重放轨迹可能存在动作差异；同时论文未在公开仓库披露 AssetEngine 编写 20 类生成器所消耗的 GPT-5.6 API 美元成本与失败重试统计明细。 [线索](https://github.com/ARISE-Initiative/simscale)（关联：[《UT Austin&英伟达发布SimScale: 用Agent 扩展仿真数据，训练Sim-to-Real策略》](../../blogs/UT%20Austin%26%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83SimScale_%20%E7%94%A8Agent%20%E6%89%A9%E5%B1%95%E4%BB%BF%E7%9C%9F%E6%95%B0%E6%8D%AE%EF%BC%8C%E8%AE%AD%E7%BB%83Sim-to-Real%E7%AD%96%E7%95%A5.md)）
- `unavailable`：触发线索注释 \[5\]\[7\]\[9\] 引用的 X（Twitter）原帖（x.com/i/web/status/2128197078417625222 及 @RogerDai1217 帖文）受 X 平台前端登录墙限制未抓取独立全文，核心事实已通过 arXiv:2611.41502v1、官方项目页及 GitHub/Hugging Face 一手档案穿透核实。 [线索](https://x.com/RogerDai1217/status/2128165123982344701)（关联：[《UT Austin&英伟达发布SimScale: 用Agent 扩展仿真数据，训练Sim-to-Real策略》](../../blogs/UT%20Austin%26%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83SimScale_%20%E7%94%A8Agent%20%E6%89%A9%E5%B1%95%E4%BB%BF%E7%9C%9F%E6%95%B0%E6%8D%AE%EF%BC%8C%E8%AE%AD%E7%BB%83Sim-to-Real%E7%AD%96%E7%95%A5.md)）
- `unverified_claim`：实体关系入库跳过 (Tianyuan Dai --affiliated\_with--\> UT Austin)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《UT Austin&英伟达发布SimScale: 用Agent 扩展仿真数据，训练Sim-to-Real策略》](../../blogs/UT%20Austin%26%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83SimScale_%20%E7%94%A8Agent%20%E6%89%A9%E5%B1%95%E4%BB%BF%E7%9C%9F%E6%95%B0%E6%8D%AE%EF%BC%8C%E8%AE%AD%E7%BB%83Sim-to-Real%E7%AD%96%E7%95%A5.md)）
- `unverified_claim`：实体关系入库跳过 (Tianyuan Dai --mentored\_by--\> Yuke Zhu)：谓词 'mentored\_by' 不允许 from 实体类型 'company'（仅允许 \['person'\]）（关联：[《UT Austin&英伟达发布SimScale: 用Agent 扩展仿真数据，训练Sim-to-Real策略》](../../blogs/UT%20Austin%26%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83SimScale_%20%E7%94%A8Agent%20%E6%89%A9%E5%B1%95%E4%BB%BF%E7%9C%9F%E6%95%B0%E6%8D%AE%EF%BC%8C%E8%AE%AD%E7%BB%83Sim-to-Real%E7%AD%96%E7%95%A5.md)）
- `unverified_claim`：实体关系入库跳过 (Ajay Mandlekar --affiliated\_with--\> NVIDIA)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《UT Austin&英伟达发布SimScale: 用Agent 扩展仿真数据，训练Sim-to-Real策略》](../../blogs/UT%20Austin%26%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83SimScale_%20%E7%94%A8Agent%20%E6%89%A9%E5%B1%95%E4%BB%BF%E7%9C%9F%E6%95%B0%E6%8D%AE%EF%BC%8C%E8%AE%AD%E7%BB%83Sim-to-Real%E7%AD%96%E7%95%A5.md)）
- `not_disclosed`：NVIDIA LPR Lab 项目页与 arXiv:2611.25105v2 均未开放 MAWAM 的训练/推理代码仓、2.76B 团队微调权重及 Galaxea R1 Pro 双机同步遥操作数据集，且其底座 GR00T 2 权重在官方页亦标示预计 2026 年 12 月开源，外部团队暂无法独立复现真机 67.8% 与仿真 90.3% 指标。 [线索](https://research.nvidia.com/labs/lpr/mawam/)（关联：[《MAWAM: A Multi-Agent World-Action Model for Coordinated Manipulation》](../../blogs/MAWAM_%20A%20Multi-Agent%20World-Action%20Model%20for%20Coordinated%20Manipulation.md)）
- `pending_verification`：MAWAM 真机实验仅在两台锁死底盘与躯干的同构 Galaxea R1 Pro 上各测 30 次、无指尖触觉或腕部力矩传感，且依赖单卡 H100 集中式推理（0.32 s 模型耗时未含网络往返）与固定 \<= 4 台智能体的正则单形池；端侧 Jetson Thor 部署、异构多机及动态编队尚未经真机验证。 [线索](https://arxiv.org/html/2611.25105v2)（关联：[《MAWAM: A Multi-Agent World-Action Model for Coordinated Manipulation》](../../blogs/MAWAM_%20A%20Multi-Agent%20World-Action%20Model%20for%20Coordinated%20Manipulation.md)）
- `unavailable`：YouTube 视频（https://www.youtube.com/watch?v=LAG26MUdH3w）触发反机器人验证拦截（Sign in to confirm you're not a bot），未能获取讲座原声字幕与现场 QA 文本；当前依据 UPenn GRASP SFI 官方讲座页、罗正宜个人主页及 PHC/HOVER/SONIC/CHIP/GRAIL/CHORD 论文摘要完成拆解。 [线索](https://www.youtube.com/watch?v=LAG26MUdH3w)（关联：[《Fall 2026 GRASP SFI - Zhengyi Zen Luo, NVIDIA: From Motion Tracking to World Action Models for Humanoids》](../../blogs/Fall%202026%20GRASP%20SFI%20-%20Zhengyi%20Zen%20Luo%2C%20NVIDIA_%20From%20Motion%20Tracking%20to%20World%20Action%20Models%20for%20Humanoids.md)）
- `pending_verification`：GRAIL（84% pick-up、90% 爬梯）、CHORD（1,831 任务 82.12%、90.77% 全身泛化）与 CHIP 指标均取自论文摘要与作者团队自测环境，完整 PDF 消融表与独立第三方真机复现仍待核验。 [线索](https://arxiv.org/abs/2606.05160)（关联：[《Fall 2026 GRASP SFI - Zhengyi Zen Luo, NVIDIA: From Motion Tracking to World Action Models for Humanoids》](../../blogs/Fall%202026%20GRASP%20SFI%20-%20Zhengyi%20Zen%20Luo%2C%20NVIDIA_%20From%20Motion%20Tracking%20to%20World%20Action%20Models%20for%20Humanoids.md)）
- `unavailable`：YouTube 原视频（https://www.youtube.com/watch?v=rarKwkLN-Bg）未在本地提取英文逐字音轨字幕，仅完成 The Information 官方栏目报道、主持人 Rocket Drew 及 GTC Berlin 2026（2026-10-21）公开事实交叉核验；详细对话以触发稿件全本留存。 [线索](https://www.youtube.com/watch?v=rarKwkLN-Bg)（关联：[《英伟达机器人负责人：Agent将加速机器人开发与部署 / 世界模型与动作模型终将融合 / 系统0—3需要端侧与云端协同》](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E6%9C%BA%E5%99%A8%E4%BA%BA%E8%B4%9F%E8%B4%A3%E4%BA%BA%EF%BC%9AAgent%E5%B0%86%E5%8A%A0%E9%80%9F%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%BC%80%E5%8F%91%E4%B8%8E%E9%83%A8%E7%BD%B2%20_%20%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E4%B8%8E%E5%8A%A8%E4%BD%9C%E6%A8%A1%E5%9E%8B%E7%BB%88%E5%B0%86%E8%9E%8D%E5%90%88%20_%20%E7%B3%BB%E7%BB%9F0%E2%80%943%E9%9C%80%E8%A6%81%E7%AB%AF%E4%BE%A7%E4%B8%8E%E4%BA%91%E7%AB%AF%E5%8D%8F%E5%90%8C.md)）
- `not_disclosed`：Deepu Talla 所称的 Astra 资产与胶水代码提速 100 倍、未来一至三年到达通用机器人 ChatGPT 时刻，以及 6–12 个月百亿参数以下端侧蒸馏预期，均缺乏独立基准任务分母与可审计产线对照实验数据。 [线索](https://www.youtube.com/watch?v=rarKwkLN-Bg)（关联：[《英伟达机器人负责人：Agent将加速机器人开发与部署 / 世界模型与动作模型终将融合 / 系统0—3需要端侧与云端协同》](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E6%9C%BA%E5%99%A8%E4%BA%BA%E8%B4%9F%E8%B4%A3%E4%BA%BA%EF%BC%9AAgent%E5%B0%86%E5%8A%A0%E9%80%9F%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%BC%80%E5%8F%91%E4%B8%8E%E9%83%A8%E7%BD%B2%20_%20%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E4%B8%8E%E5%8A%A8%E4%BD%9C%E6%A8%A1%E5%9E%8B%E7%BB%88%E5%B0%86%E8%9E%8D%E5%90%88%20_%20%E7%B3%BB%E7%BB%9F0%E2%80%943%E9%9C%80%E8%A6%81%E7%AB%AF%E4%BE%A7%E4%B8%8E%E4%BA%91%E7%AB%AF%E5%8D%8F%E5%90%8C.md)）
- `not_disclosed`：GR00T 2 模型代码与权重在 2026 年 11 月发布时标注计划于 12 月公开，截至当前收录时点尚未完成开源校验；白皮书亦未公开完整的预训练算力集群总卡时与训练成本，以及 Human-1M 其余 90 万小时闭源部分的开源时间表。 [线索](https://research.nvidia.com/labs/gear/gr00t-2/)（关联：[《英伟达发布GR00T 2：扩展机器人基础模型的泛化、灵巧性与适应能力》](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83GR00T%202%EF%BC%9A%E6%89%A9%E5%B1%95%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%9F%BA%E7%A1%80%E6%A8%A1%E5%9E%8B%E7%9A%84%E6%B3%9B%E5%8C%96%E3%80%81%E7%81%B5%E5%B7%A7%E6%80%A7%E4%B8%8E%E9%80%82%E5%BA%94%E8%83%BD%E5%8A%9B.md)）
- `not_disclosed`：当前所有真机成功率、Elo 评分与延迟加速数据均来自 NVIDIA GEAR 内部实验环境与 GearArena 评测平台，尚缺独立第三方实验室或外部工业产线在非受控环境下的跨平台复现基准。 [线索](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf)（关联：[《英伟达发布GR00T 2：扩展机器人基础模型的泛化、灵巧性与适应能力》](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83GR00T%202%EF%BC%9A%E6%89%A9%E5%B1%95%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%9F%BA%E7%A1%80%E6%A8%A1%E5%9E%8B%E7%9A%84%E6%B3%9B%E5%8C%96%E3%80%81%E7%81%B5%E5%B7%A7%E6%80%A7%E4%B8%8E%E9%80%82%E5%BA%94%E8%83%BD%E5%8A%9B.md)）
- `unavailable`：一手获取失败：GR00T Data Hardware Prototypes (GEAR UMI & GEAR DexUMI) (ValueError) [线索](https://research.nvidia.com/labs/gear/hardware-prototypes/)（关联：[《英伟达发布GR00T 2：扩展机器人基础模型的泛化、灵巧性与适应能力》](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83GR00T%202%EF%BC%9A%E6%89%A9%E5%B1%95%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%9F%BA%E7%A1%80%E6%A8%A1%E5%9E%8B%E7%9A%84%E6%B3%9B%E5%8C%96%E3%80%81%E7%81%B5%E5%B7%A7%E6%80%A7%E4%B8%8E%E9%80%82%E5%BA%94%E8%83%BD%E5%8A%9B.md)）
- `unverified_claim`：实体关系入库跳过 (NVIDIA GEAR Lab --produces--\> GR00T 2)：valid\_from 非法日期（需完整 YYYY-MM-DD）（关联：[《英伟达发布GR00T 2：扩展机器人基础模型的泛化、灵巧性与适应能力》](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83GR00T%202%EF%BC%9A%E6%89%A9%E5%B1%95%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%9F%BA%E7%A1%80%E6%A8%A1%E5%9E%8B%E7%9A%84%E6%B3%9B%E5%8C%96%E3%80%81%E7%81%B5%E5%B7%A7%E6%80%A7%E4%B8%8E%E9%80%82%E5%BA%94%E8%83%BD%E5%8A%9B.md)）
- `unavailable`：受沙箱网络白名单限制，未能直连拉取 blogs.nvidia.com 原文完整 HTML 网页；当前已通过多源检索交叉核验关键指标，并经 GitHub API 直拉 isaac-sim/IsaacLab（v3.0.0）与 newton-physics/newton（v1.8.0）开源仓实时规格与 README 归档。 [线索](https://blogs.nvidia.com/blog/practice-makes-precise-at-corl-nvidia-and-partners-reveal-how-robots-rehearse-delicate-work-in-simulation/)（关联：[《Practice Makes Precise: At CoRL, NVIDIA and Partners Reveal How Robots Rehearse Delicate Work in Simulation》](../../blogs/Practice%20Makes%20Precise_%20At%20CoRL%2C%20NVIDIA%20and%20Partners%20Reveal%20How%20Robots%20Rehearse%20Delicate%20Work%20in%20Simulation.md)）
- `not_disclosed`：AlphaNIST 在 NIST Assembly Task Board 20 项任务上的分项成功率分布、接触物理超参边界（如接触刚度与摩擦系数容差）及真机迁移未剪辑长程良率尚未随官方博客披露。 [线索](https://blogs.nvidia.com/blog/practice-makes-precise-at-corl-nvidia-and-partners-reveal-how-robots-rehearse-delicate-work-in-simulation/)（关联：[《Practice Makes Precise: At CoRL, NVIDIA and Partners Reveal How Robots Rehearse Delicate Work in Simulation》](../../blogs/Practice%20Makes%20Precise_%20At%20CoRL%2C%20NVIDIA%20and%20Partners%20Reveal%20How%20Robots%20Rehearse%20Delicate%20Work%20in%20Simulation.md)）
- `not_disclosed`：DexBench（15 项任务）与 VABAR（6 类标准化工业任务变体）在 PhysX、Newton（MuJoCo-Warp / VBD / Steel）等不同物理后端上的跨引擎绝对基线分值表，以及 Foxconn、Siemens 早期产线验证的节拍时间、良率与平均故障间隔时间（MTBF）均未公开披露。 [线索](https://blogs.nvidia.com/blog/practice-makes-precise-at-corl-nvidia-and-partners-reveal-how-robots-rehearse-delicate-work-in-simulation/)（关联：[《Practice Makes Precise: At CoRL, NVIDIA and Partners Reveal How Robots Rehearse Delicate Work in Simulation》](../../blogs/Practice%20Makes%20Precise_%20At%20CoRL%2C%20NVIDIA%20and%20Partners%20Reveal%20How%20Robots%20Rehearse%20Delicate%20Work%20in%20Simulation.md)）
- `unavailable`：原巡检条目标注链接 https://blogs.nvidia.com/blog/2026/11/09/practice-makes-precise-corl/ 返回失效错误，已穿透定位并归档官方实际发布页 https://blogs.nvidia.com/blog/robotics-simulation-advancements-corl/ 与 GEAR Lab 项目页全文。 [线索](https://blogs.nvidia.com/blog/robotics-simulation-advancements-corl/)（关联：[《Jim Fan 与 NVIDIA 在 CoRL 2026 发布 GR00T 2 世界动作模型（WAM）及 10 万小时开源示范数据集》](../../blogs/Jim%20Fan%20%E4%B8%8E%20NVIDIA%20%E5%9C%A8%20CoRL%202026%20%E5%8F%91%E5%B8%83%20GR00T%202%20%E4%B8%96%E7%95%8C%E5%8A%A8%E4%BD%9C%E6%A8%A1%E5%9E%8B%EF%BC%88WAM%EF%BC%89%E5%8F%8A%2010%20%E4%B8%87%E5%B0%8F%E6%97%B6%E5%BC%80%E6%BA%90%E7%A4%BA%E8%8C%83%E6%95%B0%E6%8D%AE%E9%9B%86.md)）
- `not_disclosed`：GR00T 2 与 GR00T 2 Turbo 模型权重及 Cross-Adapt 代码在官网仍标示为 Available in December（预计 2026 年 12 月开源）；白皮书 50 项少样本任务来自至少达 80% 可学性的预筛选池，且合作企业 Foxconn、Siemens、Nexuni 等未披露产线良率、UPH 节拍与多小时连续运行 MTBF。 [线索](https://research.nvidia.com/labs/gear/gr00t-2/)（关联：[《Jim Fan 与 NVIDIA 在 CoRL 2026 发布 GR00T 2 世界动作模型（WAM）及 10 万小时开源示范数据集》](../../blogs/Jim%20Fan%20%E4%B8%8E%20NVIDIA%20%E5%9C%A8%20CoRL%202026%20%E5%8F%91%E5%B8%83%20GR00T%202%20%E4%B8%96%E7%95%8C%E5%8A%A8%E4%BD%9C%E6%A8%A1%E5%9E%8B%EF%BC%88WAM%EF%BC%89%E5%8F%8A%2010%20%E4%B8%87%E5%B0%8F%E6%97%B6%E5%BC%80%E6%BA%90%E7%A4%BA%E8%8C%83%E6%95%B0%E6%8D%AE%E9%9B%86.md)）
- `unavailable`：@DrJimFan 在 X 平台发布的具体 CoRL 2026 预热帖原始 status 链接、帖文全文及内嵌 1.0X 原速真机演示视频流，因 X 前端 JS 渲染与登录墙限制未在本地抓回全本（x.com/DrJimFan 仅返回 605.3K 粉丝主页外壳）；当前以 NVIDIA GEAR Lab GR00T 2 官方发布页、DreamDojo (arXiv:2602.06949) 及 DreamZero (arXiv:2602.15922) 一手资料穿透补全。 [线索](https://x.com/DrJimFan)（关联：[《Jim Fan (@DrJimFan)：CoRL 2026 主题演讲与 1.0X 原速真机自主操作预热视频澄清》](../../blogs/Jim%20Fan%20%28%40DrJimFan%29%EF%BC%9ACoRL%202026%20%E4%B8%BB%E9%A2%98%E6%BC%94%E8%AE%B2%E4%B8%8E%201.0X%20%E5%8E%9F%E9%80%9F%E7%9C%9F%E6%9C%BA%E8%87%AA%E4%B8%BB%E6%93%8D%E4%BD%9C%E9%A2%84%E7%83%AD%E8%A7%86%E9%A2%91%E6%BE%84%E6%B8%85.md)）
- `pending_verification`：1.0X 原速无剪辑真机演示虽可排除倍速剪辑疑虑，但单段演示之外的连续多小时平均故障间隔时间（MTBF）及人工接管率仍待 2026 年 12 月权重与 X-Adapt 代码正式开源后由独立第三方实验室复测验证。（关联：[《Jim Fan (@DrJimFan)：CoRL 2026 主题演讲与 1.0X 原速真机自主操作预热视频澄清》](../../blogs/Jim%20Fan%20%28%40DrJimFan%29%EF%BC%9ACoRL%202026%20%E4%B8%BB%E9%A2%98%E6%BC%94%E8%AE%B2%E4%B8%8E%201.0X%20%E5%8E%9F%E9%80%9F%E7%9C%9F%E6%9C%BA%E8%87%AA%E4%B8%BB%E6%93%8D%E4%BD%9C%E9%A2%84%E7%83%AD%E8%A7%86%E9%A2%91%E6%BE%84%E6%B8%85.md)）
- `unavailable`：NVIDIA 官方 CoRL 2026 博客文章（https://blogs.nvidia.com/blog/2026/11/09/practice-makes-precise-corl/，涵盖 Isaac Lab 3.0 + Newton 物理引擎及 DexBench / VABAR 工业基准）在直接抓取时返回 HTTP 403 Forbidden，本工作台仅通过联网检索与库内既有登记摘要核对核心事实，未获取该博文完整正文。 [线索](https://blogs.nvidia.com/blog/2026/11/09/practice-makes-precise-corl/)（关联：[《GR00T 2: World-Action Model for Physical AI and Agentic Robotics》](../../blogs/GR00T%202_%20World-Action%20Model%20for%20Physical%20AI%20and%20Agentic%20Robotics.md)）
- `not_disclosed`：GR00T 2 与 GR00T 2 Turbo 模型权重以及 Cross-Adapt（X-Adapt）完整代码在官方项目页仍标示为 Available in December（预计 2026 年 12 月开源）；同时白皮书未披露长时程连续运行（如整夜装配演示）超过 8 小时的平均故障间隔时间（MTBF）及人工接管率。 [线索](https://research.nvidia.com/labs/gear/gr00t-2/)（关联：[《GR00T 2: World-Action Model for Physical AI and Agentic Robotics》](../../blogs/GR00T%202_%20World-Action%20Model%20for%20Physical%20AI%20and%20Agentic%20Robotics.md)）
- `not_disclosed`：VABAR（arXiv:2611.06881v1）全部定量基线结果均来自 Newton 与 Isaac Lab-Arena（ILA）仿真环境（N=30/条件），论文未披露 6 类任务在 Franka 与双臂 YAM 实体真机上的迁移成功率、真机力触闭环节拍与长程 MTBF，亦未对纯端到端 VLA/WAM 策略进行同台对比测试。 [线索](https://arxiv.org/abs/2611.06881)（关联：[《VABAR: A Variational Automation Benchmark for Agentic Robotics》](../../blogs/VABAR_%20A%20Variational%20Automation%20Benchmark%20for%20Agentic%20Robotics.md)）
- `not_disclosed`：GR00T 2 白皮书披露 50 项评测任务系从「5 条演示微调可达 ≥80% 成功率」的可学池中预筛选得出，未披露未筛选全量工业长尾任务分母得分、DexBench/VABAR 分项绝对分值及连续 8 小时无剪辑运行 MTBF；核心模型权重与 X-Adapt 代码需待 2026 年 12 月正式开源后独立复现。 [线索](https://research.nvidia.com/labs/gear/gr00t-2/)（关联：[《GR00T 2 Official Technical Release: Scaling World-Action Models on 402,000 Hours of Human Video with X-Adapt & Jetson Thor 2B Turbo》](../../blogs/GR00T%202%20Official%20Technical%20Release_%20Scaling%20World-Action%20Models%20on%20402%2C000%20Hours%20of%20Human%20Video%20with%20X-Adapt%20%26.md)）
- `pending_verification`：Unidata 明确披露其仅规模化运营 Pico 4 Ultra 设备群，对 Meta Quest 3、Apple Vision Pro 与 Project Aria 的对照均基于官方开发文档与 EgoKit 论文而非同场实测；跨设备真实规模化单小时成本及“20 地点各 500 小时优于单一地点 2,000 小时”的经验法则尚缺对照消融实验。（关联：[《使用Pico 4 Ultra采集Egocentric Data：规格、对比与Workflow》](../../blogs/%E4%BD%BF%E7%94%A8Pico%204%20Ultra%E9%87%87%E9%9B%86Egocentric%20Data%EF%BC%9A%E8%A7%84%E6%A0%BC%E3%80%81%E5%AF%B9%E6%AF%94%E4%B8%8EWorkflow.md)）
- `not_disclosed`：Unidata 未公开其 4,050 小时 Egocentric Video Dataset 与 1,000 小时 Robotic Household Activities Dataset 的商业售价、每班次人工审核报废率（pass rate）以及经第三方策略训练验证的下游成功率收益。（关联：[《使用Pico 4 Ultra采集Egocentric Data：规格、对比与Workflow》](../../blogs/%E4%BD%BF%E7%94%A8Pico%204%20Ultra%E9%87%87%E9%9B%86Egocentric%20Data%EF%BC%9A%E8%A7%84%E6%A0%BC%E3%80%81%E5%AF%B9%E6%AF%94%E4%B8%8EWorkflow.md)）
- `unverified_claim`：实体关系入库跳过 (Unidata --produces--\> Egocentric Video Dataset (4,050h))：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《使用Pico 4 Ultra采集Egocentric Data：规格、对比与Workflow》](../../blogs/%E4%BD%BF%E7%94%A8Pico%204%20Ultra%E9%87%87%E9%9B%86Egocentric%20Data%EF%BC%9A%E8%A7%84%E6%A0%BC%E3%80%81%E5%AF%B9%E6%AF%94%E4%B8%8EWorkflow.md)）
- `unverified_claim`：实体关系入库跳过 (Unidata --uses\_artifact--\> ZED SDK)：谓词 'uses\_artifact' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《使用Pico 4 Ultra采集Egocentric Data：规格、对比与Workflow》](../../blogs/%E4%BD%BF%E7%94%A8Pico%204%20Ultra%E9%87%87%E9%9B%86Egocentric%20Data%EF%BC%9A%E8%A7%84%E6%A0%BC%E3%80%81%E5%AF%B9%E6%AF%94%E4%B8%8EWorkflow.md)）
- `unavailable`：Danfei Xu于2026-02-26发表在X平台的长文《To Summon a Sensorimotor Ghost》受平台登录墙限制未形成开放HTTP全文存档，关键框架（Sensorimotor Ghost与makeshift System 2）系经专访引述交叉转述。（关联：[《专访Danfei Xu：人类数据是伪装成另一种形式的机器人数据》](../../blogs/%E4%B8%93%E8%AE%BFDanfei%20Xu%EF%BC%9A%E4%BA%BA%E7%B1%BB%E6%95%B0%E6%8D%AE%E6%98%AF%E4%BC%AA%E8%A3%85%E6%88%90%E5%8F%A6%E4%B8%80%E7%A7%8D%E5%BD%A2%E5%BC%8F%E7%9A%84%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%95%B0%E6%8D%AE.md)）
- `pending_verification`：EgoScale（arXiv:2602.16710v1）所示对数线性Scaling规律依赖Stage II 50h对齐人手+4h真机中训（裸预训练成功率即由56%降至38%）及256 GB200高算力投入，该效应在低预算团队或纯无接触长尾工厂装配场景下的独立复现尚待验证。（关联：[《专访Danfei Xu：人类数据是伪装成另一种形式的机器人数据》](../../blogs/%E4%B8%93%E8%AE%BFDanfei%20Xu%EF%BC%9A%E4%BA%BA%E7%B1%BB%E6%95%B0%E6%8D%AE%E6%98%AF%E4%BC%AA%E8%A3%85%E6%88%90%E5%8F%A6%E4%B8%80%E7%A7%8D%E5%BD%A2%E5%BC%8F%E7%9A%84%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%95%B0%E6%8D%AE.md)）
- `not_disclosed`：模型权重虽已公开于 Hugging Face，但受 NVIDIA One-Way Noncommercial License (NSCLv1) 约束严禁用于商业场景，商用需另行向 cosmos-license@nvidia.com 申请定制授权。 [线索](https://huggingface.co/nvidia/Cosmos-Policy-ALOHA-Predict2-2B)（关联：[《Cosmos Policy: Fine-Tuning Video Models for Visuomotor Control and Planning》](../../blogs/Cosmos%20Policy_%20Fine-Tuning%20Video%20Models%20for%20Visuomotor%20Control%20and%20Planning.md)）
- `pending_verification`：ALOHA 真机 101 次评估全部在静态桌面双臂 25 Hz 节拍下执行（每次动作块 2 秒对应 0.95 秒停顿推理，规划模式需 8 张 H100 并行 4.9 秒搜索），且论文中 Cosmos Policy 未跨入多指灵巧手（如 20-DoF）或高速动态接抛/移动全身控制测试；端侧 Jetson 量化延迟与真实 OOD 分布下对 π0.5 的泛化短板（89.3 vs 92.5）有待后续 2.5 代骨干与端侧版本检验。 [线索](https://arxiv.org/html/2601.16163v1)（关联：[《Cosmos Policy: Fine-Tuning Video Models for Visuomotor Control and Planning》](../../blogs/Cosmos%20Policy_%20Fine-Tuning%20Video%20Models%20for%20Visuomotor%20Control%20and%20Planning.md)）

- [《NVIDIA Robota-RSI：Robot-Use Agents的统一 Harness 预训练、整合与后训练》](../../blogs/NVIDIA%20Robota-RSI%EF%BC%9ARobot-Use%20Agents%E7%9A%84%E7%BB%9F%E4%B8%80%20Harness%20%E9%A2%84%E8%AE%AD%E7%BB%83%E3%80%81%E6%95%B4%E5%90%88%E4%B8%8E%E5%90%8E%E8%AE%AD%E7%BB%83.md)：已穿透核验 NVIDIA 一手技术论文 arXiv:2612.13193v1（2026-12-08 提交）HTML 全文、官方项目页及研究博客（robota-ai.github.io/robota-rsi/）与 GitHub 仓库（github.com/robota-ai/robota），完成 RoboDojo 42 选 27 物理审校明细、Consolidation 成本公式与 Token 账本、跨 Backbone 与 LIBERO 迁移、RoboWild 开发/测试落差及双臂 YAM 真机披露边界核查；触发微信编译稿退居 trigger\_source。
- [《英伟达研究员说“仿真已解决”：柔体仿真跑进手机浏览器，具身训练卡点松动了？》](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E7%A0%94%E7%A9%B6%E5%91%98%E8%AF%B4%E2%80%9C%E4%BB%BF%E7%9C%9F%E5%B7%B2%E8%A7%A3%E5%86%B3%E2%80%9D%EF%BC%9A%E6%9F%94%E4%BD%93%E4%BB%BF%E7%9C%9F%E8%B7%91%E8%BF%9B%E6%89%8B%E6%9C%BA%E6%B5%8F%E8%A7%88%E5%99%A8%EF%BC%8C%E5%85%B7%E8%BA%AB%E8%AE%AD%E7%BB%83%E5%8D%A1%E7%82%B9%E6%9D%BE%E5%8A%A8%E4%BA%86%EF%BC%9F.md)：已穿透定位至上游一手项目主页（zhoujingyu.com/nedo/）、一手技术论文全文（zhoujingyu.com/nedo.pdf）、GitHub 开源推理仓库（github.com/zhojyu/nedo）及通讯作者 Anka He Chen 在 X 平台的公开宣发帖，核对完成核心数值、耗时拆解与宣传口径边界；完整训练脚本尚未开源及第三方真机闭环复现缺口已计入 gaps。
- [《2026 年具身智能领域引用量最高的 50 篇论文》](../../blogs/2026%20%E5%B9%B4%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD%E9%A2%86%E5%9F%9F%E5%BC%95%E7%94%A8%E9%87%8F%E6%9C%80%E9%AB%98%E7%9A%84%2050%20%E7%AF%87%E8%AE%BA%E6%96%87.md)：已穿透定位上游项目 Top 10 in Robot Learning 2026（Jiafei Duan 维护），拉取 README.md 方法论与 papers.json 全量 10,308 篇原始记录校验 Top 50、国别/机构分布、Citations/day 及 GitHub Stars，并核查前 3 名高引论文 arXiv 原文摘要；微信触发稿（human five）退居 trigger\_source。
- [《机器人需要多少训练数据？如何真正提升策略成功率？》](../../blogs/%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%9C%80%E8%A6%81%E5%A4%9A%E5%B0%91%E8%AE%AD%E7%BB%83%E6%95%B0%E6%8D%AE%EF%BC%9F%E5%A6%82%E4%BD%95%E7%9C%9F%E6%AD%A3%E6%8F%90%E5%8D%87%E7%AD%96%E7%95%A5%E6%88%90%E5%8A%9F%E7%8E%87%EF%BC%9F.md)：已穿透公众号「human five」转载线索至原发英文博客 Voxel51（Mohamad Louai Shehab，2026-11-04），并逐一拉取核验 EgoScale (arXiv:2602.16710)、ABC (arXiv:2606.27375)、Dream Machines π0.5 微调实证、Seohong Park《Behavioral cloning mystery》、Lin et al. (arXiv:2410.18647)、CUPID (arXiv:2506.19121)、DataMIL (arXiv:2505.09603)、Mulligan (arXiv:2610.05882)、Voxel51 Sim-to-Real Gap 及 Google DeepMind IMO 博客原文；发现 Dream Machines 干预实验与服务推理设置的关键边界条件。
- [《UT Austin&英伟达发布SimScale: 用Agent 扩展仿真数据，训练Sim-to-Real策略》](../../blogs/UT%20Austin%26%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83SimScale_%20%E7%94%A8Agent%20%E6%89%A9%E5%B1%95%E4%BB%BF%E7%9C%9F%E6%95%B0%E6%8D%AE%EF%BC%8C%E8%AE%AD%E7%BB%83Sim-to-Real%E7%AD%96%E7%95%A5.md)：已穿透核查 arXiv:2611.41502v1 全文 HTML、官方项目页（simscale-agentic.github.io 及 figures.js 图表原始数据）、GitHub 仿真基建仓库（ARISE-Initiative/simscale README 与目录树）及 Hugging Face 开源数据集（simscale-agentic/simscale-datasets）。将微信公众号 SourceMind 降级为中文编译触发线索（trigger\_source），主信源归属 UT Austin 与 NVIDIA 研究团队；补充核对出 30.0%/31.7% 跨策略均差计算口径、Isaac Lab 2 生成数据与 Isaac Lab 3 开源代码版本差异，以及 AssetEngine/DemoEngine 智能体编写管线尚未随仓库开源的边界缺口。
- [《MAWAM: A Multi-Agent World-Action Model for Coordinated Manipulation》](../../blogs/MAWAM_%20A%20Multi-Agent%20World-Action%20Model%20for%20Coordinated%20Manipulation.md)：已通过 ingest.fetch 抓回 arXiv:2611.25105v2 HTML 全文（83,418 字符）及 PDF 首页（23 页）、NVIDIA LPR Lab 官方项目页（research.nvidia.com/labs/lpr/mawam/，10,340 字符）完成全量穿透核查：13 位作者中 11 位署名 NVIDIA（横跨 Jan Kautz / Zhiding Yu 的 LPR Lab 与 Jim Fan / Johan Bjorck 的 GEAR Lab），仅 Xianzhe Fan / Hengshuang Zhao 兼署或署名香港大学（HKU）、Yecheng Wu 兼署 MIT，确认为 NVIDIA 主导的工业实验室联合成果而非纯高校学术论文；拆解了 4D RoPE 正单形身份编码、Action-to-Video Bias、两阶段训练、Table 1/2/3/7/8/9/11 全量定量消融，并定位出「推理期冻结未来帧几乎不损性能但删去未来 token 即归零」的共享工作区机理与 0.32 s H100 集中式推理边界；训练/部署代码与团队权重尚未开源及异构/触觉局限保留规范缺口。
- [《Fall 2026 GRASP SFI - Zhengyi Zen Luo, NVIDIA: From Motion Tracking to World Action Models for Humanoids》](../../blogs/Fall%202026%20GRASP%20SFI%20-%20Zhengyi%20Zen%20Luo%2C%20NVIDIA_%20From%20Motion%20Tracking%20to%20World%20Action%20Models%20for%20Humanoids.md)：已穿透宾夕法尼亚大学 GRASP SFI 官方讲座页（grasp.upenn.edu）、罗正宜个人主页（zhengyiluo.com）及 PHC、HOVER、SONIC、CHIP、GRAIL、CHORD 六篇一手论文摘要；YouTube 原视频（LAG26MUdH3w）因反机器人拦截无法获取原声字幕，已如实保留 unavailable 缺口。
- [《英伟达机器人负责人：Agent将加速机器人开发与部署 / 世界模型与动作模型终将融合 / 系统0—3需要端侧与云端协同》](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E6%9C%BA%E5%99%A8%E4%BA%BA%E8%B4%9F%E8%B4%A3%E4%BA%BA%EF%BC%9AAgent%E5%B0%86%E5%8A%A0%E9%80%9F%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%BC%80%E5%8F%91%E4%B8%8E%E9%83%A8%E7%BD%B2%20_%20%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E4%B8%8E%E5%8A%A8%E4%BD%9C%E6%A8%A1%E5%9E%8B%E7%BB%88%E5%B0%86%E8%9E%8D%E5%90%88%20_%20%E7%B3%BB%E7%BB%9F0%E2%80%943%E9%9C%80%E8%A6%81%E7%AB%AF%E4%BE%A7%E4%B8%8E%E4%BA%91%E7%AB%AF%E5%8D%8F%E5%90%8C.md)：已穿透至 The Information AI Deep Dive 原视频（YouTube watch?v=rarKwkLN-Bg，主持人 Rocket Drew，受访人 Deepu Talla，2026-10-21 GTC Berlin 主题演讲后于 2026 年 11 月发布），并结合网络取证核实 2025-2026 年英伟达机器人与物理 AI 商业线、仿真底座及 Research 各实验室最新负责人与离任动态；中文转述公号 SourceMind 降级为 trigger\_source。
- [《英伟达发布GR00T 2：扩展机器人基础模型的泛化、灵巧性与适应能力》](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83GR00T%202%EF%BC%9A%E6%89%A9%E5%B1%95%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%9F%BA%E7%A1%80%E6%A8%A1%E5%9E%8B%E7%9A%84%E6%B3%9B%E5%8C%96%E3%80%81%E7%81%B5%E5%B7%A7%E6%80%A7%E4%B8%8E%E9%80%82%E5%BA%94%E8%83%BD%E5%8A%9B.md)：已穿透核查 NVIDIA GEAR 官方项目主页、完整 133 页技术白皮书 PDF（gr00t2\_whitepaper.pdf）、Hugging Face 开源数据集 nvidia/PhysicalAI-Human-1M-100K 及 GR00T Data Hardware Prototypes 硬件开源文档；完成架构参数、数据构成、实验边界与样本筛选口径核对，无核心缺口。
- [《Practice Makes Precise: At CoRL, NVIDIA and Partners Reveal How Robots Rehearse Delicate Work in Simulation》](../../blogs/Practice%20Makes%20Precise_%20At%20CoRL%2C%20NVIDIA%20and%20Partners%20Reveal%20How%20Robots%20Rehearse%20Delicate%20Work%20in%20Simulation.md)：穿透核查 NVIDIA 于 2026-11-09 在 CoRL 2026 发布的仿真与灵巧操作排练全栈博客（blogs.nvidia.com 一手链接已替代 vertexaisearch 重定向），并直拉 GitHub API 归档 isaac-sim/IsaacLab（v3.0.0，8,679 Stars）与 Linux Foundation 开源引擎 newton-physics/newton（v1.8.0，5,968 Stars）。重点拆解 Isaac Lab 3.0 多后端解耦与 Agentic 环境编排（视觉灵巧操作吞吐最高达 PhysX 的 2.5 倍）、Newton 对缆线/线束/织物柔体与多指手接触的 VBD/MPM/MuJoCo-Warp 建模、AlphaNIST（UW 合作，Success-Guided Sampling 单策略掌握 20 项 NIST 毫米级装配任务，训练成功率 \>98% / 98.2%，GPU 算力耗时降约 39 倍）、Video to Data 人类视频转仿真管线、工业基准 DexBench（RLWRLD 合作，4 类场景 15 项任务）与 VABAR（UC Berkeley/Siemens 合作，6 类标准化工业变体），以及 Skild AI 开源 STEEL 求解器（Newton 实装 SolverSteel，单任务均速 3.8 倍、20 任务异构混批 13.0 倍、显存降 62%）与 Foxconn/Siemens 产线协同；与兄弟导读 GR00T 2（20 亿参数 WAM）及 NVIDIA 主体档案完成互链，受沙箱白名单及披露粒度限制保留 3 项来源缺口。
- [《Jim Fan 与 NVIDIA 在 CoRL 2026 发布 GR00T 2 世界动作模型（WAM）及 10 万小时开源示范数据集》](../../blogs/Jim%20Fan%20%E4%B8%8E%20NVIDIA%20%E5%9C%A8%20CoRL%202026%20%E5%8F%91%E5%B8%83%20GR00T%202%20%E4%B8%96%E7%95%8C%E5%8A%A8%E4%BD%9C%E6%A8%A1%E5%9E%8B%EF%BC%88WAM%EF%BC%89%E5%8F%8A%2010%20%E4%B8%87%E5%B0%8F%E6%97%B6%E5%BC%80%E6%BA%90%E7%A4%BA%E8%8C%83%E6%95%B0%E6%8D%AE%E9%9B%86.md)：已穿透纠正原巡检失效链接并抓取 NVIDIA CoRL 2026 官方发布页（blogs.nvidia.com/blog/robotics-simulation-advancements-corl/）、NVIDIA GEAR Lab GR00T 2 技术发布页（research.nvidia.com/labs/gear/gr00t-2/）与 Hugging Face PhysicalAI-Human-1M-100K 数据集页面；系统梳理 100,000 小时开源子集与 402,730 小时内部全集层级、2B 参数 GR00T 2 Turbo 在 Unitree G1 机载 Jetson Thor 的 124 ms / 80 步动作块控制回路，以及 Nexuni、Foxconn、Siemens、MicroAGI、Skild AI、RLWRLD 等生态合作矩阵；权重预计 2026 年 12 月开源与 5-Shot 95% 任务池预筛选偏差保留缺口。
- [《Jim Fan (@DrJimFan)：CoRL 2026 主题演讲与 1.0X 原速真机自主操作预热视频澄清》](../../blogs/Jim%20Fan%20%28%40DrJimFan%29%EF%BC%9ACoRL%202026%20%E4%B8%BB%E9%A2%98%E6%BC%94%E8%AE%B2%E4%B8%8E%201.0X%20%E5%8E%9F%E9%80%9F%E7%9C%9F%E6%9C%BA%E8%87%AA%E4%B8%BB%E6%93%8D%E4%BD%9C%E9%A2%84%E7%83%AD%E8%A7%86%E9%A2%91%E6%BE%84%E6%B8%85.md)：替换原 vertexaisearch 重定向，复用并关联库内已归档 NVIDIA GEAR Lab GR00T 2 官方发布页（https://research.nvidia.com/labs/gear/gr00t-2/），并新抓归档 DreamDojo（arXiv:2602.06949）与 DreamZero（arXiv:2602.15922）一手网页；系统梳理 Jim Fan (@DrJimFan) 在 CoRL 2026 强调的「1.0X 原速真机自主运行透明准则」及从 44k 小时人类视频世界模型（DreamDojo）到 14B WAM（DreamZero 7 Hz）再收敛至端侧 2B GR00T 2 Turbo（System 1 执行 × System 2 Astra WAM API 规划）的技术栈跃迁，并与库内 GR00T 2 技术白皮书及 CoRL 演讲全文导读交叉链接；X 原始单条 status 链接及独立长时 MTBF 复测保留来源缺口。
- [《GR00T 2: World-Action Model for Physical AI and Agentic Robotics》](../../blogs/GR00T%202_%20World-Action%20Model%20for%20Physical%20AI%20and%20Agentic%20Robotics.md)：本次核查穿透 CoRL 2026 演讲全文（6,903 字）、NVIDIA GEAR GR00T 2 官方项目页、135 页白皮书 gr00t2\_whitepaper.pdf、SimFoundry（arXiv:2606.28276）、GEAR DexUMI 硬件文档及 Hugging Face 数据集 PhysicalAI-Human-1M-100K：纠偏开源数据集正式仓名为 nvidia/PhysicalAI-Human-1M-100K（区分于 402,730 小时内部全集），核实 DexUMI 为单手 15 磁编码器+五指法向/剪切力传感+OAK 相机多协议开源，补齐 GR00T 2 Turbo 跨任务胜负分化、WAM API/ASPIRE 连续百次实测及白皮书触觉/汇率局限；blogs.nvidia.com CoRL 博客（Isaac Lab 3.0 / Newton / DexBench / VABAR）直抓遇 403，GR00T 2 权重标示 2026 年 12 月开源。
- [《VABAR: A Variational Automation Benchmark for Agentic Robotics》](../../blogs/VABAR_%20A%20Variational%20Automation%20Benchmark%20for%20Agentic%20Robotics.md)：已抓取并归档 arXiv:2611.06881v1 HTML 全文及 UC Berkeley 官方 VABAR 项目页与 GitHub 仓库元数据，完整核验 VA 形式化六元组、33 项 MORSL 技能库、Newton/ILA 双后端及 Table I–III 全部 12 项条件量化结果；论文纯仿真未含真机迁移与端到端 VLA 对照实验，已登记 not\_disclosed 缺口。
- [《GR00T 2 Official Technical Release: Scaling World-Action Models on 402,000 Hours of Human Video with X-Adapt & Jetson Thor 2B Turbo》](../../blogs/GR00T%202%20Official%20Technical%20Release_%20Scaling%20World-Action%20Models%20on%20402%2C000%20Hours%20of%20Human%20Video%20with%20X-Adapt%20%26.md)：完成 NVIDIA GEAR Lab（Jim Fan / Yuke Zhu 团队）GR00T 2 与 GR00T 2 Turbo 官方项目页及技术白皮书穿透核查：拆解 436,414 小时三源异构数据（402,730h 第一视角人类无标签视频 + 23,500h 真机遥操作 + 10,184h/2,897 任务手持 UMI，含 Hugging Face 开源 100,000h Human-1M 子集与 1/125 标注成本 FLORA 套件）、Cosmos-Predict2.5-2B 统一序列掩码流匹配机制（与 GR00T N1/N1.5、DreamZero 14B、VFlash、Ego4WAM、π0.5 横向对账）、Wan 2.2 VAE 1/4 视觉压缩在机载 Jetson Thor 上的 124 ms 实时闭环（驱动 Jetson Orin 50Hz SONIC 全身控制及 Astra WAM API/Edit/ASPIRE 协同），并复核 5-Shot 95% 成功率背后的 ≥80% 可学任务预筛选口径偏差与接触力控盲区。
- [《使用Pico 4 Ultra采集Egocentric Data：规格、对比与Workflow》](../../blogs/%E4%BD%BF%E7%94%A8Pico%204%20Ultra%E9%87%87%E9%9B%86Egocentric%20Data%EF%BC%9A%E8%A7%84%E6%A0%BC%E3%80%81%E5%AF%B9%E6%AF%94%E4%B8%8EWorkflow.md)：完成一手信源核验与分诊：复用 Unidata 官方工程博客(2026-08-21)及被引全部 7 篇 arXiv 一手论文(EgoMimic、EgoScale、EgoKit、TWIST2、EgoHumanoid、GMR、Data Scaling Laws)；核对 Pico 4 Ultra 生产参数(2,321h 仅头显 + 1,729h 多相机 = 4,050h)、软件同步阈值(2–3 ms 典型 / 11 ms P95)与 4-平台 SDK 差异，保留 Quest 3 跨设备实测成本与法规适用性待核查缺口。
- [《GR00T N1 & N1.5: An Open Foundation Model for Generalist Humanoid Robots (arXiv:2503.14734)》](../../blogs/GR00T%20N1%20%26%20N1.5_%20An%20Open%20Foundation%20Model%20for%20Generalist%20Humanoid%20Robots%20%28arXiv_2503.14734%29.md)：NVIDIA GEAR Lab 发布通用人形机器人开源基础模型 GR00T N1 与 N1.5 技术报告（https://arxiv.org/abs/2503.14734）及官方代码库 https://github.com/NVIDIA/Isaac-GR00T 与全身控制框架 https://github.com/NVlabs/GR00T-WholeBodyControl 。架构采用 Eagle VLM (System 2) + Diffusion Transformer (System 1) 双系统设计，融合真机…
- [《专访Danfei Xu：人类数据是伪装成另一种形式的机器人数据》](../../blogs/%E4%B8%93%E8%AE%BFDanfei%20Xu%EF%BC%9A%E4%BA%BA%E7%B1%BB%E6%95%B0%E6%8D%AE%E6%98%AF%E4%BC%AA%E8%A3%85%E6%88%90%E5%8F%A6%E4%B8%80%E7%A7%8D%E5%BD%A2%E5%BC%8F%E7%9A%84%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%95%B0%E6%8D%AE.md)：完成专访（2026-03-23）与一手论文EgoScale（arXiv:2602.16710v1，官网发布2026-02-19，修正原有通用publisher字段）的全量实证比对：实测20,854h商业第一视角（零售20.1%为主导分布）+50h/4h对齐中训在Sharpa 22-DoF手拉动5项任务均值至56%（vs 2%，One-shot叠衣88%、拧瓶55%）且对数损失R^2=0.9983扎实；同步核对Aria Gen 2（96% SLAM精度）与对50–60家数采初创过剩的判断，保留X长文原生抓取及第三方低算力复现缺口。
- [《Cosmos Policy: Fine-Tuning Video Models for Visuomotor Control and Planning》](../../blogs/Cosmos%20Policy_%20Fine-Tuning%20Video%20Models%20for%20Visuomotor%20Control%20and%20Planning.md)：NVIDIA × Stanford University 于 2026-01-22 发布 Cosmos Policy（arXiv:2601.16163v1），验证了无需魔改视频扩散模型结构、仅凭隐空间帧注入（Latent Frame Injection）即可把 2B 预训练视频模型 Cosmos-Predict2-2B-Video2World 单阶段微调为兼具「动作策略 + 世界模型 + 价值函数」的统一具身策略。实证层面，在 LIBERO（6,000 次试验）达 98.5%、RoboCasa 仅用 50 条人类示范/任务达 67.1%（超越 300 条示范的 GR00T-N1.5 与 FLARE）、ALOHA 双臂真机 101 次试验全集平均 93.6 分（领先 π0.5 的 88.6 分），并在 648 条回放微调后靠 Best-of-8 模型规划再涨 12.5 分；关键局限在于全参数微调高算力门槛（LIBERO 需 64× H100 跑 48 小时）、串行 chunk 间推理停顿（单 H100 0.95 秒/规划 8× H100 4.9 秒）、ALOHA OOD 分布下略逊 π0.5（89.3 vs 92.5），以及权重受限于 NSCLv1 非商用协议。
