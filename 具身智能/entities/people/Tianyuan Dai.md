# Tianyuan Dai

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：—
- 关联账号与官方入口：—

<!-- curated-profile:begin -->
Tianyuan Dai 为德克萨斯大学奥斯汀分校（UT Austin）计算机科学博士生，导师为 Yuke Zhu（同时与 NVIDIA 研究团队深度合作）。研究方向聚焦具身操作中的仿真资产生成、Digital Cousins（可控数字近亲）以及智能体驱动的 Sim-to-Real 合成数据扩展框架；其作为共同第一作者主导了 SimScale（arXiv:2611.41502），将单任务单条人类遥操作示范与程序化类别资产空间结合以突破实机数据采集瓶颈。
<!-- curated-profile:end -->

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [UT Austin 与 NVIDIA SimScale：智能体程序化仿真缩放与 Sim-to-Real 策略](../../blogs/UT%20Austin%26%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83SimScale_%20%E7%94%A8Agent%20%E6%89%A9%E5%B1%95%E4%BB%BF%E7%9C%9F%E6%95%B0%E6%8D%AE%EF%BC%8C%E8%AE%AD%E7%BB%83Sim-to-Real%E7%AD%96%E7%95%A5.md)

2026-12-03 · 来源：UT Austin · NVIDIA · SimScale (arXiv:2611.41502) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/UT%20Austin%26%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83SimScale_%20%E7%94%A8Agent%20%E6%89%A9%E5%B1%95%E4%BB%BF%E7%9C%9F%E6%95%B0%E6%8D%AE%EF%BC%8C%E8%AE%AD%E7%BB%83Sim-to-Real%E7%AD%96%E7%95%A5.md) · [微信原件](../../../../raw/59bb63caffa8ed4eeb8db765decb964187a3cdb8de0c380bc7e40f785d2591e7) · 固定版本 `digest-material-59bb63caffa8ed4eeb8db765decb964187a3cdb8de0c380bc7e40f785d2591e7@1`

> UT Austin 与 NVIDIA 团队提出的 SimScale\[1\]，把每个任务的一条人类仿真演示扩展成跨物体形状、跨初始位姿的训练数据，让视觉动作策略直接迁移到此前未见的真实物体。

> 为什么重要：扩大仿真数据时，物体要覆盖真实世界的变化，动作也要随几何改变。SimScale 将两端连接起来：智能体编写能够反复采样的物体生成器，再把人类示范中的操作顺序、观察动作和节奏适配到新物体上。它展示了如何让训练规模增长，同时减少逐个建模、逐个采集示范的人工投入。


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：GitHub 仓库 ARISE-Initiative/simscale 仅开源 Isaac Lab 3.0.0 仿真环境、DexMimicGen 扩展脚本、YAM 动力学标定及并行评测基建，未包含 AssetEngine（三子智能体搜索与程序化生成器编写闭环）与 DemoEngine（分镜提取及并行脚本适配智能体）的 LLM Agent 编排源码；项目页交互生成器仅暴露已生成的类别参数面板。 [线索](https://github.com/ARISE-Initiative/simscale)（关联：[《UT Austin 与 NVIDIA SimScale：智能体程序化仿真缩放与 Sim-to-Real 策略》](../../blogs/UT%20Austin%26%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83SimScale_%20%E7%94%A8Agent%20%E6%89%A9%E5%B1%95%E4%BB%BF%E7%9C%9F%E6%95%B0%E6%8D%AE%EF%BC%8C%E8%AE%AD%E7%BB%83Sim-to-Real%E7%AD%96%E7%95%A5.md)）
- `not_disclosed`：Hugging Face 公开的 56,908 条轨迹（401.07 小时）由 Isaac Lab 2 生成，而当前开源代码库基于 Isaac Lab 3.0.0 与 Isaac Sim 6.2，仓库明确提示重放轨迹可能存在动作差异；同时论文未在公开仓库披露 AssetEngine 编写 20 类生成器所消耗的 GPT-5.6 API 美元成本与失败重试统计明细。 [线索](https://github.com/ARISE-Initiative/simscale)（关联：[《UT Austin 与 NVIDIA SimScale：智能体程序化仿真缩放与 Sim-to-Real 策略》](../../blogs/UT%20Austin%26%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83SimScale_%20%E7%94%A8Agent%20%E6%89%A9%E5%B1%95%E4%BB%BF%E7%9C%9F%E6%95%B0%E6%8D%AE%EF%BC%8C%E8%AE%AD%E7%BB%83Sim-to-Real%E7%AD%96%E7%95%A5.md)）
- `unavailable`：触发线索注释 \[5\]\[7\]\[9\] 引用的 X（Twitter）原帖（x.com/i/web/status/2128197078417625222 及 @RogerDai1217 帖文）受 X 平台前端登录墙限制未抓取独立全文，核心事实已通过 arXiv:2611.41502v1、官方项目页及 GitHub/Hugging Face 一手档案穿透核实。 [线索](https://x.com/RogerDai1217/status/2128165123982344701)（关联：[《UT Austin 与 NVIDIA SimScale：智能体程序化仿真缩放与 Sim-to-Real 策略》](../../blogs/UT%20Austin%26%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83SimScale_%20%E7%94%A8Agent%20%E6%89%A9%E5%B1%95%E4%BB%BF%E7%9C%9F%E6%95%B0%E6%8D%AE%EF%BC%8C%E8%AE%AD%E7%BB%83Sim-to-Real%E7%AD%96%E7%95%A5.md)）
- `pending_verification`：实体关系入库跳过 (Tianyuan Dai --affiliated\_with--\> UT Austin)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《UT Austin 与 NVIDIA SimScale：智能体程序化仿真缩放与 Sim-to-Real 策略》](../../blogs/UT%20Austin%26%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83SimScale_%20%E7%94%A8Agent%20%E6%89%A9%E5%B1%95%E4%BB%BF%E7%9C%9F%E6%95%B0%E6%8D%AE%EF%BC%8C%E8%AE%AD%E7%BB%83Sim-to-Real%E7%AD%96%E7%95%A5.md)）
- `pending_verification`：实体关系入库跳过 (Tianyuan Dai --mentored\_by--\> Yuke Zhu)：谓词 'mentored\_by' 不允许 from 实体类型 'company'（仅允许 \['person'\]）（关联：[《UT Austin 与 NVIDIA SimScale：智能体程序化仿真缩放与 Sim-to-Real 策略》](../../blogs/UT%20Austin%26%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83SimScale_%20%E7%94%A8Agent%20%E6%89%A9%E5%B1%95%E4%BB%BF%E7%9C%9F%E6%95%B0%E6%8D%AE%EF%BC%8C%E8%AE%AD%E7%BB%83Sim-to-Real%E7%AD%96%E7%95%A5.md)）
- `pending_verification`：实体关系入库跳过 (Ajay Mandlekar --affiliated\_with--\> NVIDIA)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《UT Austin 与 NVIDIA SimScale：智能体程序化仿真缩放与 Sim-to-Real 策略》](../../blogs/UT%20Austin%26%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83SimScale_%20%E7%94%A8Agent%20%E6%89%A9%E5%B1%95%E4%BB%BF%E7%9C%9F%E6%95%B0%E6%8D%AE%EF%BC%8C%E8%AE%AD%E7%BB%83Sim-to-Real%E7%AD%96%E7%95%A5.md)）

- [《UT Austin 与 NVIDIA SimScale：智能体程序化仿真缩放与 Sim-to-Real 策略》](../../blogs/UT%20Austin%26%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%8F%91%E5%B8%83SimScale_%20%E7%94%A8Agent%20%E6%89%A9%E5%B1%95%E4%BB%BF%E7%9C%9F%E6%95%B0%E6%8D%AE%EF%BC%8C%E8%AE%AD%E7%BB%83Sim-to-Real%E7%AD%96%E7%95%A5.md)：已穿透核查 arXiv:2611.41502v1 全文 HTML、官方项目页（simscale-agentic.github.io 及 figures.js 图表原始数据）、GitHub 仿真基建仓库（ARISE-Initiative/simscale README 与目录树）及 Hugging Face 开源数据集（simscale-agentic/simscale-datasets）。将微信公众号 SourceMind 降级为中文编译触发线索（trigger\_source），主信源归属 UT Austin 与 NVIDIA 研究团队；补充核对出 30.0%/31.7% 跨策略均差计算口径、Isaac Lab 2 生成数据与 Isaac Lab 3 开源代码版本差异，以及 AssetEngine/DemoEngine 智能体编写管线尚未随仓库开源的边界缺口。
