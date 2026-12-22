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
- 观点：==PhysicsX 借多智能体反演破解闭源求解器在 PLAID 基准达成零误差==
- 定义：本文拆解伦敦物理 AI 公司 PhysicsX 如何用多智能体编程循环从 500 组网格数据逆向还原闭源有限元求解器 Z-set 的本构方程，并对比四条工业 CAE 与 AI 融合路线。
- 背景与归属：2026 年 11 月 8 日由 PhysicsX 研究员 Douglas Boubert 发布；公司由 Jacomo Corbo 与 Robin Tuluie 于 2019 年创立，获 Temasek、Atomico、NVIDIA NVentures、Siemens 与 Applied Materials 投资。

<!-- primary-visual-gallery:begin -->
![原论文 p.3 · Figure 1. PLAID files structure (CGNS backend).](assets/auto_pdf_fca947a7_fig1.webp)
![原论文 p.5 · Figure 2. Tensile2d (left) and 2D\_MultiScHypEl (right).](assets/auto_pdf_fca947a7_fig2.webp)
![原论文 p.6 · Figure 4. 2D\_profile (left) and VKI-LS59 (right).](assets/auto_pdf_fca947a7_fig4.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照
传统计算机辅助工程（CAE）仿真高度依赖昂贵的商业闭源求解器，单次高精度网格计算耗时漫长；而过去数年主流的科学机器学习替代方案，通常用神经网络端到端拟合输入网格到物理场的映射，虽能提速却始终存在泛化衰减与数个百分点的预测残差，难以满足航空与材料工程的严苛公差。

- 端到端神经网络代理模型受限于黑盒拟合残差 → 难以突破物理守恒精度天花板 → ==多智能体直接逆向推导有限元物理代码，在 Tensile2D 全 8 项指标收敛至 10^-8 量级==
- 公开榜单 200 组测试集出现 2.1% 莫名偏差 → 暴力枚举 2^200 种切分在计算上不可行 → ==智能体沿人类启发式检验 85 个假设，锁定榜单仅评估偶数索引样本并登顶零误差==

据 Dealroom 记录，PhysicsX 于 2026 年 6 月完成 \$300M C 轮融资（估值 \$2.4B），此前 2025 年 11 月 B 轮扩展累计超 \$155M、估值约 \$1B。此次挑战的标靶是法国赛峰集团技术中心（Safran Tech）联合 Mines ParisTech 与 ONERA 等机构发布的 PLAID 物理基准（由 Casenave 等人发表于 arXiv:2505.02974，归属 France 法国航空工业联合团队，统一采用 CGNS 通用计算流体与网格数据标准）。该基准除本次求解的二维弹塑性 Tensile2D 外，还涵盖叶轮机械空气动力学算例 VKI-LS59（涡轮静叶栅二维跨音速流场）与 Rotor37（跨音速轴流压气机转子三维流场）。

## Tensile2D 多智能体方程反演与 85 步榜单破局
Tensile2D 设定为带半圆缺口的二维准静态弹塑性方形板，顶部施加负压 P，真值由闭源有限元求解器 Z-set 生成，共含 500 组训练样本与 200 组测试样本。输入包含网格几何、载荷 P 及 5 个材料参数（`p_1` 至 `p_5`），论文表 3 与表 4 刻意隐去了具体本构关系。榜单按 5 个物理场（`U_x`、`U_y`、`sigma_xx`、`sigma_xy`、`sigma_yy`）与 3 个标量极值（顶部最大 `U_y`、最大 `sigma_yy`、最大等效应力 von Mises）的平均相对均方根误差排名。

- 首轮突破：此前 PhysicsX 凭借物理增强型 Transolver 模型已领跑 PLAID 榜单长达 9 个月。本次实验中，研究员向 Composer 2.5 Fast 下达指令逆向还原 Z-set，其首个 Python 有限元脚本便击败最佳机器学习代理模型，并识别出 `p_5` 对应杨氏模量。
- 双智能体分工：Composer 2.5 Fast 负责维护交接文档与实验循环，并调用高思考预算的 Opus 5 / Sonnet 5 充当计算力学顾问。
- 物理先验剔除伪常数：在迭代各向同性硬化本构形式时，系统主动拒绝了缺乏物理解释的拟合常数（例如 1.0535），将近似值 1.42 精准规整为精确数学常数 `sqrt(2)`。最终反演出的求解器在 500 组训练与验证样本的全部 8 项指标上收敛至 10^-8（轴向应力误差 `±10^-5%`），单次求解中位耗时仅 0.437 秒（95% 置信区间 `[0.261, 0.689]` 秒），且可直接编译运行于浏览器前端。
- 85 步锁定测试集偶数索引机制：将零误差求解器提交至 200 组测试集时，公开榜单却返回了 2.1% 的异常偏差。面对 `2^200` 种天文级子集组合，智能体按人类科学家排查逻辑依次检验了 85 个结构化切分假设，最终精准证实公开排行榜仅抽取偶数索引测试样本计分，一举拿下 Hugging Face 榜单零误差第 1 名。

## 工业物理 AI 四条工程路线对照
围绕“高保真仿真提速与智能体介入”这一共同目标，行业已分化出方程反演、架构搜索、几何算子与传统商业软件原生接入四类典型路径：

| 代表厂商与产品 | 技术路径与机制 | 公开精度与性能指标 | 资本或商业化状态 |
| --- | --- | --- | --- |
| PhysicsX（大物理模型与反演） | 多智能体逆向求解器代码 + 物理增强 Transolver | Tensile2D 全 8 项误差 10^-8，中位耗时 0.437 秒 | 据 Dealroom 2026 年 6 月 C 轮 \$300M，估值 \$2.4B |
| BeyondMath Physics Factory | Forge 五智能体协同自动架构搜索 | DrivAerML 压力场误差 3.53%，阻力系数 Cd R^2 达 0.985 | 种子轮融资 \$18.5M |
| NVIDIA CANTO | NURBS 曲面几何神经算子 | HiLiftAeroML 压力场误差降低 19.8%，去裁剪耗时 2,800 秒 | 英伟达物理 AI 平台生态组件 |
| Siemens STAR-CCM+ 2612 | 商业求解器原生内置 MCP Server | 表面网格划分提速 6.4 倍 | 依托 Simcenter X SaaS 商业化分发 |

注：工业空气动力学与复杂多物理场仿真中，三维 RANS（雷诺平均纳维—斯托克斯湍流方程）求解与多尺度边界层处理（常涉及 NiN 嵌套网络特征提取与 ENS 集合集成降噪等混合技术）在非线性耦合复杂度上远高于二维准静态算例。

## 交叉核查与口径边界
- 本工作台核查：PLAID 论文编号 arXiv:2505.02974、Tensile2D 样本划分（500 训练 / 200 测试）、0.437 秒中位耗时与 85 步假设验证细节均与官方博客及论文口径一致。
- 关键披露缺口：PhysicsX 并未披露其余三维流体算例（如 VKI-LS59、Rotor37）是否实现同等反演精度，也未公布多智能体全流程的推理算力消耗与 API 费用。
- 本工作台推断：Tensile2D 属于二维准静态小变形问题，且实验依赖研究员初始提示与 500 组带标签 Z-set 样本，距离在三维 RANS 湍流与复杂接触问题上替代商业求解器仍有显著距离；西门子一边连投 PhysicsX B/C 轮对冲底座被蒸馏风险，一边借原生 MCP 守住工程工作流入口。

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
