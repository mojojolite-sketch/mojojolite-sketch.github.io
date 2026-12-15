# UT Austin

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏛️ 实验室、高校与机构平台 (Labs & Institutions)
- 定位与说明：UT Austin
- 关联账号与官方入口：
  - Official Website（UT Austin）：[机构／作者主页](https://www.utexas.edu/) · 登记对象 `digest-publisher-7c355c52365679f7197939c8` — UT Austin

## 1. 关联实体网络（Verified Entity Ontology）

- ← [Soroush Nasiriany](../people/Soroush%20Nasiriany.md) · 任职 / 隶属（rule_verified/verified）
- ← [Dwarkesh Patel](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/people/Dwarkesh%20Patel.md) · 任职 / 隶属 · Alumnus (CS 2021)（曾任） [已离任/曾任]（rule_verified/verified）
- ← [NVIDIA GEAR Lab](../labs/NVIDIA%20GEAR%20Lab.md) · 合作 / 联合研发 · RoboTTT（rule_verified/verified）
- ← [Yuke Zhu](../people/Yuke%20Zhu.md) · 任职 / 隶属 · Faculty / Co-author（rule_verified/verified）
- ← [Devvrit Khatri](../../../%E5%88%86%E5%B8%83%E5%BC%8F%E8%AE%A1%E7%AE%97/entities/people/Devvrit%20Khatri.md) · 任职 / 隶属 · researcher（rule_verified/verified）
- ← [Meta](../../../%E5%88%86%E5%B8%83%E5%BC%8F%E8%AE%A1%E7%AE%97/entities/companies/Meta.md) · 合作 / 联合研发 · The Art of Scaling Reinforcement Learning Compute for LLMs（rule_verified/verified）
- ← Inderjit S. Dhillon · 任职 / 隶属 · researcher（rule_verified/verified）
- → [NVIDIA](../companies/NVIDIA.md) · 合作 / 联合研发 · SimScale · joint\_research（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [UT Austin 与 NVIDIA SimScale：智能体程序化仿真缩放与 Sim-to-Real 策略](../../blogs/UT%20Austin%26%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83SimScale_%20%E7%94%A8Agent%20%E6%89%A9%E5%B1%95%E4%BB%BF%E7%9C%9F%E6%95%B0%E6%8D%AE%EF%BC%8C%E8%AE%AD%E7%BB%83Sim-to-Real%E7%AD%96%E7%95%A5.md)

2026-12-03 · 来源：UT Austin · NVIDIA · SimScale (arXiv:2611.41502) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/UT%20Austin%26%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83SimScale_%20%E7%94%A8Agent%20%E6%89%A9%E5%B1%95%E4%BB%BF%E7%9C%9F%E6%95%B0%E6%8D%AE%EF%BC%8C%E8%AE%AD%E7%BB%83Sim-to-Real%E7%AD%96%E7%95%A5.md) · [微信原件](../../../../raw/59bb63caffa8ed4eeb8db765decb964187a3cdb8de0c380bc7e40f785d2591e7) · 固定版本 `digest-material-59bb63caffa8ed4eeb8db765decb964187a3cdb8de0c380bc7e40f785d2591e7@1`

> UT Austin 与 NVIDIA 团队提出的 SimScale\[1\]，把每个任务的一条人类仿真演示扩展成跨物体形状、跨初始位姿的训练数据，让视觉动作策略直接迁移到此前未见的真实物体。

> 为什么重要：扩大仿真数据时，物体要覆盖真实世界的变化，动作也要随几何改变。SimScale 将两端连接起来：智能体编写能够反复采样的物体生成器，再把人类示范中的操作顺序、观察动作和节奏适配到新物体上。它展示了如何让训练规模增长，同时减少逐个建模、逐个采集示范的人工投入。

关联一手材料：

- SimScale: Agentic Simulation Data Scaling for Sim-to-Real Policy Learning (arXiv:2611.41502v1) · UT Austin（NVIDIA）· [原站](https://arxiv.org/abs/2611.41502v1) · [本地原件](../../../../raw/921c8844031a96c6239c098e27dd48f1daa309b7ed517dbf535cb82f0431ced5) · 版本 `digest-material-921c8844031a96c6239c098e27dd48f1daa309b7ed517dbf535cb82f0431ced5@2`
  > for Sim-to-Real Policy LearningThanks: \*Equal contribution. †Equal advising. — 原文提取
- SimScale: Agentic Simulation Data Scaling for Sim-to-Real Policy Learning (Project Page) · UT Austin（NVIDIA (SimScale Team)）· [原站](https://simscale-agentic.github.io/) · [本地原件](../../../../raw/66fd62c9f51c628f3f29e1b1d7e9339380a54d1bc8083d84ee6c9df487f1e6cb) · 版本 `digest-material-66fd62c9f51c628f3f29e1b1d7e9339380a54d1bc8083d84ee6c9df487f1e6cb@2`
  > SimScale scales up simulation data across diverse and physically plausible assets from only one human demonstration per task. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：GitHub 仓库 ARISE-Initiative/simscale 仅开源 Isaac Lab 3.0.0 仿真环境、DexMimicGen 扩展脚本、YAM 动力学标定及并行评测基建，未包含 AssetEngine（三子智能体搜索与程序化生成器编写闭环）与 DemoEngine（分镜提取及并行脚本适配智能体）的 LLM Agent 编排源码；项目页交互生成器仅暴露已生成的类别参数面板。 [线索](https://github.com/ARISE-Initiative/simscale)（关联：[《UT Austin 与 NVIDIA SimScale：智能体程序化仿真缩放与 Sim-to-Real 策略》](../../blogs/UT%20Austin%26%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83SimScale_%20%E7%94%A8Agent%20%E6%89%A9%E5%B1%95%E4%BB%BF%E7%9C%9F%E6%95%B0%E6%8D%AE%EF%BC%8C%E8%AE%AD%E7%BB%83Sim-to-Real%E7%AD%96%E7%95%A5.md)）
- `not_disclosed`：Hugging Face 公开的 56,908 条轨迹（401.07 小时）由 Isaac Lab 2 生成，而当前开源代码库基于 Isaac Lab 3.0.0 与 Isaac Sim 6.2，仓库明确提示重放轨迹可能存在动作差异；同时论文未在公开仓库披露 AssetEngine 编写 20 类生成器所消耗的 GPT-5.6 API 美元成本与失败重试统计明细。 [线索](https://github.com/ARISE-Initiative/simscale)（关联：[《UT Austin 与 NVIDIA SimScale：智能体程序化仿真缩放与 Sim-to-Real 策略》](../../blogs/UT%20Austin%26%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83SimScale_%20%E7%94%A8Agent%20%E6%89%A9%E5%B1%95%E4%BB%BF%E7%9C%9F%E6%95%B0%E6%8D%AE%EF%BC%8C%E8%AE%AD%E7%BB%83Sim-to-Real%E7%AD%96%E7%95%A5.md)）
- `unavailable`：触发线索注释 \[5\]\[7\]\[9\] 引用的 X（Twitter）原帖（x.com/i/web/status/2128197078417625222 及 @RogerDai1217 帖文）受 X 平台前端登录墙限制未抓取独立全文，核心事实已通过 arXiv:2611.41502v1、官方项目页及 GitHub/Hugging Face 一手档案穿透核实。 [线索](https://x.com/RogerDai1217/status/2128165123982344701)（关联：[《UT Austin 与 NVIDIA SimScale：智能体程序化仿真缩放与 Sim-to-Real 策略》](../../blogs/UT%20Austin%26%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83SimScale_%20%E7%94%A8Agent%20%E6%89%A9%E5%B1%95%E4%BB%BF%E7%9C%9F%E6%95%B0%E6%8D%AE%EF%BC%8C%E8%AE%AD%E7%BB%83Sim-to-Real%E7%AD%96%E7%95%A5.md)）
- `pending_verification`：实体关系入库跳过 (Tianyuan Dai --affiliated\_with--\> UT Austin)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《UT Austin 与 NVIDIA SimScale：智能体程序化仿真缩放与 Sim-to-Real 策略》](../../blogs/UT%20Austin%26%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83SimScale_%20%E7%94%A8Agent%20%E6%89%A9%E5%B1%95%E4%BB%BF%E7%9C%9F%E6%95%B0%E6%8D%AE%EF%BC%8C%E8%AE%AD%E7%BB%83Sim-to-Real%E7%AD%96%E7%95%A5.md)）
- `pending_verification`：实体关系入库跳过 (Tianyuan Dai --mentored\_by--\> Yuke Zhu)：谓词 'mentored\_by' 不允许 from 实体类型 'company'（仅允许 \['person'\]）（关联：[《UT Austin 与 NVIDIA SimScale：智能体程序化仿真缩放与 Sim-to-Real 策略》](../../blogs/UT%20Austin%26%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83SimScale_%20%E7%94%A8Agent%20%E6%89%A9%E5%B1%95%E4%BB%BF%E7%9C%9F%E6%95%B0%E6%8D%AE%EF%BC%8C%E8%AE%AD%E7%BB%83Sim-to-Real%E7%AD%96%E7%95%A5.md)）
- `pending_verification`：实体关系入库跳过 (Ajay Mandlekar --affiliated\_with--\> NVIDIA)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《UT Austin 与 NVIDIA SimScale：智能体程序化仿真缩放与 Sim-to-Real 策略》](../../blogs/UT%20Austin%26%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83SimScale_%20%E7%94%A8Agent%20%E6%89%A9%E5%B1%95%E4%BB%BF%E7%9C%9F%E6%95%B0%E6%8D%AE%EF%BC%8C%E8%AE%AD%E7%BB%83Sim-to-Real%E7%AD%96%E7%95%A5.md)）

- [《UT Austin 与 NVIDIA SimScale：智能体程序化仿真缩放与 Sim-to-Real 策略》](../../blogs/UT%20Austin%26%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83SimScale_%20%E7%94%A8Agent%20%E6%89%A9%E5%B1%95%E4%BB%BF%E7%9C%9F%E6%95%B0%E6%8D%AE%EF%BC%8C%E8%AE%AD%E7%BB%83Sim-to-Real%E7%AD%96%E7%95%A5.md)：已穿透核查 arXiv:2611.41502v1 全文 HTML、官方项目页（simscale-agentic.github.io 及 figures.js 图表原始数据）、GitHub 仿真基建仓库（ARISE-Initiative/simscale README 与目录树）及 Hugging Face 开源数据集（simscale-agentic/simscale-datasets）。将微信公众号 SourceMind 降级为中文编译触发线索（trigger\_source），主信源归属 UT Austin 与 NVIDIA 研究团队；补充核对出 30.0%/31.7% 跨策略均差计算口径、Isaac Lab 2 生成数据与 Isaac Lab 3 开源代码版本差异，以及 AssetEngine/DemoEngine 智能体编写管线尚未随仓库开源的边界缺口。
