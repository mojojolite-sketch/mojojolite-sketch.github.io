---
title: "PhysicsX 多 Agent 逆向重构 PLAID Tensile2D 求解器：工业仿真蒸馏风险与路线对照"
type: blog_digest
sector: "AI应用与开发工具"
source: "PhysicsX Official Blog (Douglas Boubert)"
published_at: "2026-11-11"
raw_sha256: "fca947a738c17591c791a6746aef60e1b8e1b69c9c6b43bef1d16ae47b0da3ca"
material_version: "digest-material-fca947a738c17591c791a6746aef60e1b8e1b69c9c6b43bef1d16ae47b0da3ca@1"
origin_url: "https://www.physicsx.ai/resources/how-an-ai-agent-cracked-an-industry-benchmark"
trigger_source: "AIE 加速工业进化"
trigger_url: "https://mp.weixin.qq.com/s/mqUyhL49_N31gMNQ7GXz-Q"
trigger_title: "AI模型预测仿真结果0误差，隐含的是下一代AI仿真方向"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "垂直与工业物理工作流"
topic_confidence: 0.669
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "model_inference_routing", "pattern_id": "lead_sidekick_fusion", "system": "PhysicsX Composer 2.5 Fast + Opus 5", "entity": "PhysicsX", "mechanism": "Composer 2.5 Fast 执行多轮代码实验与交接文档维护，按需调用 Opus 5 / Sonnet 5 高推理模式担任计算力学顾问提出本构假设", "metric_or_tradeoff": "在 PLAID Tensile2D 将 Python 代理仿真压至中位 0.437s 并达 10^-8 精度，但依赖人工先启动逆向指令且仅验证 2D 准静态工况", "source_url": "https://www.physicsx.ai/resources/how-an-ai-agent-cracked-an-industry-benchmark"}]
---

<a id="digest-fca947a738c17591"></a>
# PhysicsX 多 Agent 逆向重构 PLAID Tensile2D 求解器：工业仿真蒸馏风险与路线对照

2026-11-11 · PhysicsX Official Blog (Douglas Boubert) · 有来源缺口

[本地原件归档](../../../raw/fca947a738c17591c791a6746aef60e1b8e1b69c9c6b43bef1d16ae47b0da3ca) · 固定材料版本 `digest-material-fca947a738c17591c791a6746aef60e1b8e1b69c9c6b43bef1d16ae47b0da3ca@1` · [一手原站](https://www.physicsx.ai/resources/how-an-ai-agent-cracked-an-industry-benchmark) · [触发线索（AIE 加速工业进化）](https://mp.weixin.qq.com/s/mqUyhL49_N31gMNQ7GXz-Q)

## 观点

- 观点：PhysicsX 用代码 Agent 协同高推理大模型，仅凭 500 组仿真样本在隐藏本构方程的前提下逆向写出 Python 有限元求解器，以 10^-8 精度和 0.437 秒单次耗时拿下 PLAID Tensile2D 零误差第一；这既倒逼物理基准向高耦合三维难题升级，也暴露了商业闭源 CAE 物理库被观测蒸馏的长期风险。
- 定义：伦敦物理 AI 公司 PhysicsX 在赛峰旗下 Safran Tech 牵头的 PLAID 基准上开展的多 Agent 自主方程反演实验，在未知本构方程条件下复现闭源商业求解器 Z-set 的计算结果。
- 背景与归属：核自 PhysicsX 2026-11-08 博客、PLAID 论文（arXiv:2505.02974）及 C 轮 \$300M/\$2.4B 披露；兼具能力展示与护城河重锚立场。

<!-- primary-visual-gallery:begin -->
![原论文 p.3 · Figure 1. PLAID files structure (CGNS backend).](assets/auto_pdf_fca947a7_fig1.webp)
![原论文 p.5 · Figure 2. Tensile2d (left) and 2D\_MultiScHypEl (right).](assets/auto_pdf_fca947a7_fig2.webp)
![原论文 p.6 · Figure 4. 2D\_profile (left) and VKI-LS59 (right).](assets/auto_pdf_fca947a7_fig4.webp)
<!-- primary-visual-gallery:end -->

## 多 Agent 逆向反演机制与 85 步切分锁定

1. PLAID 基准设定与保密假设：Safran Tech 牵头的 PLAID 旨在为物理 AI 提供盲测标尺，测试真值留存 Hugging Face 后台，论文明确隐去高保真求解器细节以防作弊。Tensile2D 考核二维带不同半径半圆缺口正方形在顶部负压 P 拉伸弯曲下的弹塑性响应，真值由巴黎高科矿业学院与 ONERA 开发的闭源有限元软件 Z-set 生成，开放 500 训练样本 + 200 测试样本、网格、压力 P 与 5 个材料参数（p_1 至 p_5），隐藏本构方程；按 5 个全场量（位移 U_x、U_y，应力 sigma_xx、sigma_xy、sigma_yy）及 3 个工程极值（顶边最大 U_y、最大 sigma_yy、全网格最大 von Mises 应力）的相对 RMSE 均值排名。
2. 从参数识别到物理审美自检：PhysicsX 此前凭物理增强 Transolver 连续 9 个月居 PLAID 榜首。本次实验由研究员指令 Composer 2.5 Fast 尝试逆向求解器：首轮生成的 Python 求解器即超越榜单最优纯机器学习代理，并立即识别 p_5 为杨氏模量（Young's modulus）。随后 Composer 2.5 Fast 维护交接文档，按需调用高推理 Opus 5 或 Sonnet 5 担任资深计算力学顾问。收敛各向同性硬化规律与 p_1 至 p_4 映射时，若拟合出现 1.0535 等违背物理直觉的怪异常数，Agent 拒绝数值过拟合而主动修正方程结构，并将 1.42 对齐至精确值 sqrt(2)。最终全 500 训练样本与验证集在 8 项指标达约 10^-8 精度（轴向应力 +-10^-5%），中位单次耗时 0.437 秒（95% 置信区间 [0.261, 0.689] 秒），可于浏览器实时运行。
3. 85 步锁定隐藏计分规则：比对 200 组测试集历史榜单误差出现 2.1% 偏差后，Agent 未穷举 2^200 组合，而是模拟基准作者切分直觉仅测 85 组假设便锁定「公开榜单仅对偶数编号测试样本计分」，提交后在榜单精度内达成 0 误差第一。

## 物理 AI 四条工业仿真路线对比

| 维度 | PhysicsX（逆向重构 / LPM） | BeyondMath Physics Factory | NVIDIA CANTO | Siemens STAR-CCM+ 2612 |
| :--- | :--- | :--- | :--- | :--- |
| Agent 介入层 | 算法与物理建模层：提本构假设并写求解器 | 模型工程层：Forge 五组 Agent 搜架构超参 | 模型结构层：直接编码 NURBS 几何参数 | 软件工作流层：原生 MCP Server 控仿真 |
| 对物理方程态度 | 显式反演可解释、可运行符号/数值方程 | 黑盒组合代理模型，优先保压力与阻力排序 | 连续几何算子学 CAD 到物理场可微映射 | 完整保留商业确定性求解器与物理模型 |
| 实证与边界 | Tensile2D 达 10^-8 / 0.437s，仅限 2D 准静态 | DrivAerML 表面压力误差 3.53%、Cd R^2 0.985 | HiLiftAeroML 压力误差降 19.8%；去裁剪耗 2,800s | 表面网格并行加速 6.4x；外部 LLM 需出境合规 |
| 商业与资本生态 | 获 Temasek、NVIDIA、Siemens 重注（估值 \$2.4B） | 累计种子轮 \$18.5M，自助平台按 Credits 计费 | 强化 H100/GB200 在 CAE 训推侧算力消耗 | 工业软件龙头，靠 Simcenter X SaaS 变现 |

补充机构背景与基准构型：PhysicsX 于 2019 年由前 F1 科学家 Jacomo Corbo 与理论物理学家 Robin Tuluie 在伦敦创立，累计获 Temasek、Atomico、NVIDIA NVentures、Siemens 与 Applied Materials 投资（Dealroom 报道 2026 年 6 月 C 轮融资 \$300M、估值 \$2.4B）。PLAID（arXiv:2505.02974）由 Safran Tech 牵头，Tensile2D 评估二维半圆缺口正方形在顶部负压 P 拉伸下的平面应变弹塑性响应（500 训练样本 + 200 测试样本），真值由巴黎高科矿业学院（Mines ParisTech）与 ONERA 开发的闭源有限元软件 Z-set 生成，仅开放网格、压力 P 与五个材料参数 p_1 至 p_5，刻意在 Table 3/4 隐去本构方程细节。Agent 通过测试 85 个子集假设识别出公开榜单仅对偶数编号测试样本计分，使 8 项相对均方根误差在 0.437 秒（95% 区间 [0.261, 0.689] 秒）内收敛至 10^-8 级。

4. 工程落地与基准升级启示：对工业 CAE 买方而言，本次反演说明在网格规则、控制方程结构可辨识的二维静力学工况下，结合领域代码 Agent 与高推理模型即可快速生成毫秒级可微替代求解器，大幅压缩参数寻优与多目标迭代周期；对基准设计方而言，单纯隐藏商业求解器源码已不足以阻止观测蒸馏，下一代物理 AI 评测需向强非定常湍流、多相流耦合及大变形接触非线性等三维高维难题迁移，并在测试集引入分布外几何拓扑与未知边界条件以防逆向方程拟合透支基准区分度，确保物理 AI 评测真正检验跨工况泛化与多物理场耦合求解能力。

## 交叉核查与口径边界

- 本工作台核查：Tensile2D 属相对简单的二维准静态小变形结构力学工况，PLAID 其余多物理场与复杂三维湍流/接触非线性基准中仅此 1 项达 0 误差；实验由研究员显式指令触发且依赖 500 组高质量标注真值样本，尚不能脱离底层求解器独立推演。
- 本工作台推断：Siemens 一面通过 MCP 守住工业软件工作流入口，一面连投 PhysicsX B/C 轮，实质是在位龙头以股权对冲闭源物理库被观测蒸馏的代际风险。

---

## 原文摘录与一手信源存证

> 通常AI仿真代理模型的预测结果，与求解器误差达到5%以内已经是很好的结果。但PhysicsX公司发现他们的一个仿真AI的预测结果与求解器实现了0误差，这并不寻常。
> — 原文摘录，文字段落 1；证据 `digest-material-fca947a738c17591c791a6746aef60e1b8e1b69c9c6b43bef1d16ae47b0da3ca-excerpt-1@1`

> PLAID是由法国Safran Tech公司研究人员牵头提出的，一项评估AI代理模型能力的测评系统。
> — 原文摘录，文字段落 2；证据 `digest-material-fca947a738c17591c791a6746aef60e1b8e1b69c9c6b43bef1d16ae47b0da3ca-excerpt-2@1`

一手材料：

- How an AI Agent Cracked an Industry Benchmark · PhysicsX · [原站](https://www.physicsx.ai/resources/how-an-ai-agent-cracked-an-industry-benchmark) · [主体档案：PhysicsX](../entities/companies/PhysicsX.md) · [本地原件](../../../raw/d19293fe205dd98fd09ee9215dcf91e3125f686af3777436313696fbd8e08551)
  材料版本 `digest-material-d19293fe205dd98fd09ee9215dcf91e3125f686af3777436313696fbd8e08551@1`；获取方式 `http_full_text`。
  > Physics simulations are the engine of modern engineering — they're also one of its biggest bottlenecks. Running a single simulation can take minutes, hours, or even days. — 原文提取
  > As physics AI matures, one question matters more than any other: which model architecture is actually best? The answer isn't just about accuracy. — 原文提取
- PLAID: A Unified Data Model for Machine Learning on Heterogeneous Physics Simulations · Safran Tech (Fabien Casenave et al.) · [原站](https://arxiv.org/abs/2505.02974) · [主体档案：Safran Tech](../entities/companies/Safran%20Tech.md) · [本地原件](../../../raw/97415221a1dfb75deab0c8638ab6b2f355a60e5e3c814653983a6c87f62a2f3f)
  材料版本 `digest-material-97415221a1dfb75deab0c8638ab6b2f355a60e5e3c814653983a6c87f62a2f3f@1`；获取方式 `http_full_text`。
  > Machine learning-based surrogate models have emerged as a powerful tool to accelerate simulation-driven scientific workflows, but their adoption is limited by the lack of large-scale, diverse, and standardized datasets for physics-based simulations. — 原文提取
  > We introduce PLAID (Physics-Learning AI Data model), a unified and extensible data layer for heterogeneous physics simulations. — 原文提取
- PhysicsX Announces Series B Round Extension · PhysicsX · [原站](https://www.physicsx.ai/resources/physicsx-announces-extension-to-series-b-round) · [主体档案：PhysicsX](../entities/companies/PhysicsX.md) · [本地原件](../../../raw/740122fc3b89708e991cb919cc3170dbdb3c060d3bd4e6831d1492ebeb507302)
  材料版本 `digest-material-740122fc3b89708e991cb919cc3170dbdb3c060d3bd4e6831d1492ebeb507302@1`；获取方式 `http_full_text`。
  > London, UK — 19 November 2025 — PhysicsX, the physical AI company redefining the future of engineering and manufacturing, today announced an extension to its Series B funding round, with a new investment from NVentures, NVIDIA’s venture capital arm. — 原文提取
  > This brings PhysicsX’s total Series B funding to more than USD 155M, valuing the company at nearly USD 1B. — 原文提取

归属与范围：已穿透 PhysicsX 2026-11-08 官方技术博客、Safran Tech PLAID 原论文 arXiv:2505.02974 及 PhysicsX B 轮扩展官方公告，完整核实 Composer 2.5 Fast + Opus 5/Sonnet 5 协作链、0.437s 耗时、10^-8 精度及偶数测试样本评分机制，显式交叉引用同批 CANTO 与 Siemens 导读；微信触发稿退居 trigger\_source。

来源缺口：

- `not_disclosed`：PhysicsX 未公开驱动逆向实验的完整 Composer 2.5 Fast 多智能体调度提示词模板、自主生成的 Python Z-set 复现源码及 LPM 商业客户付费规模与验收精度数据。 [线索](https://www.physicsx.ai/resources/how-an-ai-agent-cracked-an-industry-benchmark)
- `pending_verification`：逆向重构仅在二维准静态弹塑性工况 Tensile2D（PLAID 单一任务）上达成 0 误差，该机制在三维高雷诺数湍流、非线性接触与耦合热流固场景下的可推广性尚未验证。 [线索](https://www.physicsx.ai/resources/how-an-ai-agent-cracked-an-industry-benchmark)

[返回赛道总览](../赛道总览.md#digest-fca947a738c17591) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
