---
title: "招商局狮子山实验室发布 Lion-ER-35B-A3B：数据配比如何驱动具身大脑与零支撑集边界"
type: blog_digest
sector: "具身智能"
source: "招商局狮子山实验室 · HuggingFace Lion-ER"
published_at: "2026-11-04"
raw_sha256: "37c78e5bb251da44a5c5206d08753f6d0d21e6c6e7f1ffd8d8ba3efd83bda85f"
material_version: "digest-material-37c78e5bb251da44a5c5206d08753f6d0d21e6c6e7f1ffd8d8ba3efd83bda85f@1"
origin_url: "https://huggingface.co/cmriat/lion-ER-35B-A3B"
trigger_source: "量子位"
trigger_url: "https://mp.weixin.qq.com/s/CcjW1ex5OUFP9X2yVPSQxQ"
trigger_title: "不靠堆砌数据，让机器人看懂真实物理世界 | 招商局狮子山人工智能实验室发布「驭物™ Lion-ER-35B-A3B」具身推理模型"
user_comments: "已有研究表明，在既有机器人数据集内，仅调整不同数据域的训练权重，就能明显影响下游任务表现。围绕模型需要掌握的能力做正向设计，再依靠评测发现短板，闭环迭代优化数据。听起来有点太理想了，是真的吗？"
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.635
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "Lion-ER-35B-A3B", "entity": "招商局狮子山人工智能实验室 (LionRock AI Lab)", "mechanism": "基于 Qwen3.6-35B-A3B MoE 底座微调（每 Token 激活 3B 参数），作为 System 2 具身推理大脑执行多视角空间几何问答、2D 点选与任务成功检测，支持 vLLM/SGLang BF16 推理。", "metric_or_tradeoff": "10 项离线具身 VQA 基准均分 65.29（Where2Place 64.28 / ERQA 64.38）；尚无任何真机闭环控制实测，不含动力学力觉表征。", "source_url": "https://mp.weixin.qq.com/s/CcjW1ex5OUFP9X2yVPSQxQ"}]
---

<a id="digest-37c78e5bb251da44"></a>
# 招商局狮子山实验室发布 Lion-ER-35B-A3B：数据配比如何驱动具身大脑与零支撑集边界

2026-11-04 · 招商局狮子山实验室 · HuggingFace Lion-ER · 有来源缺口

[本地原件归档](../../../raw/37c78e5bb251da44a5c5206d08753f6d0d21e6c6e7f1ffd8d8ba3efd83bda85f) · 固定材料版本 `digest-material-37c78e5bb251da44a5c5206d08753f6d0d21e6c6e7f1ffd8d8ba3efd83bda85f@1` · [一手原站](https://huggingface.co/cmriat/lion-ER-35B-A3B) · [触发线索（量子位）](https://mp.weixin.qq.com/s/CcjW1ex5OUFP9X2yVPSQxQ)

> [!IMPORTANT]
> 用户关注点（TG）：已有研究表明，在既有机器人数据集内，仅调整不同数据域的训练权重，就能明显影响下游任务表现。围绕模型需要掌握的能力做正向设计，再依靠评测发现短板，闭环迭代优化数据。听起来有点太理想了，是真的吗？

## 观点

- 观点：招商局狮子山实验室开源 35B 稀疏 MoE 具身推理模型 Lion-ER-35B-A3B（激活 3B），以 31.2 万条能力提纯样本在 10 项基准取得 65.29 均分并全面压过基座；==但交叉核查显示数据重配虽能高效修复空间幻觉，遇训练集未覆盖的新物理技能仍会跌至 5% 零支撑悬崖==。
- 定义：基于 Qwen3.6-35B-A3B 后训练的具身 System-2 高层推理模型，输出 3D 空间关系、轨迹可行性与任务进度，不直接输出 50–500 Hz 关节力矩。
- 背景与归属：2026-11-04 发布于 Hugging Face `cmriat/lion-ER-35B-A3B`（Apache 2.0 协议），并交叉核验 Re-Mix、Octo、OpenVLA 与 Cambrian-1 消融实验。

<!-- primary-visual-gallery:begin -->
![原论文 p.8 · Figure 1: Results for curating the RT-X training mix. We test policies trained on dif…](assets/auto_pdf_37c78e5b_fig1.webp)
![原论文 p.9 · Figure 3: Results sub-setting datasets via different strategies until they reach 25%…](assets/auto_pdf_37c78e5b_fig3.webp)
![原论文 p.10 · Figure 4: Ablations for design choices in Re-Mix. We ablate the effects of left: ref…](assets/auto_pdf_37c78e5b_fig4.webp)
<!-- primary-visual-gallery:end -->

## 上代基线与关键增量速览

Lion-ER-35B-A3B 沿用阿里 Qwen3.6-35B-A3B 的混合 Gated DeltaNet + 稀疏 MoE 底座（总参约 35B、单 token 激活约 3B，原生兼容 BF16 Safetensors / vLLM / SGLang），未改动底层模型结构，全部增量来自「能力驱动数据提纯引擎」。它在具身栈中充当 System-2（慢思考高层空间与任务规划层），专注把多视角图像与指令转为可执行空间判断，底层高频运动控制仍由下游执行策略承担。

对照基座 Qwen3.6-35B-A3B 与 27B 稠密模型，模型卡在 avg@4（每题独立采样 4 次取均分）口径下给出 10 项基准均值 65.29（含 Where2Place 64.28、ERQA 64.38）及 4 道具身诊断题的直观分差：

| 诊断维度 | 物理判定机制与陷阱 | Qwen3.6-35B-A3B | Qwen3.6-27B | Lion-ER-35B-A3B |
| --- | --- | --- | --- | --- |
| 自运动消歧 | 区分相机自身运动与物体位移 | 1/4 | 0/4 | 4/4 |
| 插线板接触轨迹 | 四条彩线中仅橙线先接触插头再移位，紫线直飞目标 | 误选紫线 | 误选紫线 | 4/4（选橙线） |
| 跨视角空间重构 | 据 3 张室内照推算拍第 1 张时挂画在拍摄者后方 | 0/4（错答左侧） | 0/4（错答左侧） | 4/4（后方） |
| 任务进度核验 | 从操作视频判断当前步骤是否真实完成 | 0/4–1/4 | 0/4–2/4 | 4/4 |

- 四阶段数据提纯引擎：先建「能力蓝图」（实体、空间、时序、物理、可供性、任务、社会、证据 8 域 39 项二级能力）并经「能力编译」剔除遮挡欠定题，再结合数据提纯、几何构题（Geometric Question Synthesis，利用真实 3D 位姿与深度图自动生成带精确物理真值的空间问答）与定向合成加人工核验 → 最终从 31 源 430 万条原始池按评测盲区配额浓缩为 312,380 条训练样本。

## 数据配比学理核查与零支撑集悬崖

为检验「少而精的数据配比」究竟能走多远，本工作台横向核对了具身与多模态领域四项经典配比消融实证：

| 基准研究 | 数据配比机制 | 量化增益实证 | 揭示的硬边界 |
| --- | --- | --- | --- |
| Re-Mix（CoRL 2024） | Group DRO（群体分布鲁棒优化，自动抬高最难子集权重）重配 OXE 与 BridgeData V2 | 真机成功率较均匀采样高 38%–40%、较专家手调高 32%；仅用 25% 预算仍保 82.5%（专家 52.5%/均匀 37.5%） | 依赖候选池内已存在目标技能分布 |
| Octo（arXiv:2405.12213） | 25 数据集 80 万轨迹手工加权（Fractal/Kuka/Bridge 各 17.0%、BC-Z 9.1%、Hydra 6.0% 等） | WidowX 达 83%（对 RT-X 60%、单源 Bridge 43%）；已见任务 85%、新物体 80% | 新环境跌至 40%，遇训练集未见新物理技能（Novel Skill）骤降至 5% |
| OpenVLA（7B） | 97 万轨迹混合，但在训练末 1/3 动态清零旗舰数据集 DROID（原占 10%） | 完整加权达 76.3%（仅 BridgeData V2 仅 45.6%，差 30.7pp） | 即使高多样性数据集也可能拖慢末段收敛，配比须动态调整 |
| Cambrian-1（NeurIPS 2024） | 将 10M 混合 VQA 过滤重平衡缩减至 Cambrian-7M | 7M 精选池在 CV-Bench 2D/3D 空间推理全线超越 10M 原始池 | 朴素堆料引发能力跷跷板（过量 OCR 损害 3D 空间感知） |

- 零支撑集悬崖（Zero-Support Cliff）：Re-Mix 与 Cambrian-1 共同证明重加权与提纯能显著放大已有分布的样本效率，但 Octo 从 85%、80% 跌至 40% 与 5% 的衰减曲线同时划出物理硬墙——==数据配比只能重排已有技能权重，无法凭空合成训练集完全缺失的新物理交互技能==。

## 工程边界与可复现条件

- 开源与评测口径缺口：本工作台核查确认，模型卡 65.29 均分及 4 道诊断题为发布方自报，312,380 条提纯样本本体、39 项编译细则及另外 7 项基准明细均未开源。
- 真机闭环缺席：Lion-ER-35B-A3B 仅止步于离线 VLM 空间问答与轨迹选优，尚未披露接入底层 VLA 或扩散控制器后的真机操作成功率、推理延迟与控制频率实测。
- 选型判断：本工作台推断，该模型适合作为低延迟开源 System-2 空间规划组件验证，但产线级物理泛化仍须靠真机力控与新技能采集补齐零支撑区。

---

## 原文摘录与一手信源存证

> 视频画面中物体位置看上去更高，并不等同于它在真实三维空间里处于更高位置；更换拍摄角度，家具外观发生改变，但它仍是同一个物体；画面内物体发生位移，有可能是物体本身发生移动，也可能仅仅是相机镜头产生转动......
> — 原文摘录，文字段落 1；证据 `digest-material-37c78e5bb251da44a5c5206d08753f6d0d21e6c6e7f1ffd8d8ba3efd83bda85f-excerpt-1@1`

> 想要机器人可靠完成现实任务，模型不能仅仅做到“看见物体”，更要 读懂三维空间关系 、 捕捉物体状态变化 、 研判任务所处阶段 。
> — 原文摘录，文字段落 2；证据 `digest-material-37c78e5bb251da44a5c5206d08753f6d0d21e6c6e7f1ffd8d8ba3efd83bda85f-excerpt-2@1`

一手材料：

- cmriat/lion-ER-35B-A3B (驭物™ Lion-ER-35B-A3B — LionRock Embodied Reasoner Model Card & Release Specification) · 招商局先进技术研究院狮子山人工智能实验室 (China Merchants Research Institute of Advanced Technology / LionRock AI Lab) · [原站](https://huggingface.co/cmriat/lion-ER-35B-A3B) · [主体档案：招商局集团 (China Merchants Group)](../entities/companies/%E6%8B%9B%E5%95%86%E5%B1%80%E9%9B%86%E5%9B%A2%20%28China%20Merchants%20Group%29.md) / [主体档案：招商局狮子山人工智能实验室 (LionRock AI Lab)](../entities/labs/%E6%8B%9B%E5%95%86%E5%B1%80%E7%8B%AE%E5%AD%90%E5%B1%B1%E4%BA%BA%E5%B7%A5%E6%99%BA%E8%83%BD%E5%AE%9E%E9%AA%8C%E5%AE%A4%20%28LionRock%20AI%20Lab%29.md) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/file/d/1iXIx93psFiM2r5t72SchzC_VPTvXwDav/view?usp=drivesdk)
  材料版本 `digest-material-8add2770c48924595bc085e93d1050621ad0eee4df44abaeecf6df6ad7de7d6c@1`；获取方式 `primary_source_dossier_compilation`。
  > -------------------------------------------------------------------------------- 1. — 原文提取
  > -------------------------------------------------------------------------------- 2. — 原文提取
- Re-Mix: Optimizing Data Mixtures for Large Scale Imitation Learning (with Cross-Referenced OXE Mixture Ablations from Octo & OpenVLA) · Joey Hejna, Chethan Bhateja, Yichen Jiang, Karl Pertsch, Dorsa Sadigh / Stanford University (ILIAD Lab) & UC Berkeley · [原站](https://arxiv.org/abs/2408.14037) · [主体档案：Stanford ILIAD Lab (Dorsa Sadigh)](../entities/labs/Stanford%20ILIAD%20Lab%20%28Dorsa%20Sadigh%29.md) / [主体档案：Joey Hejna](../entities/people/Joey%20Hejna.md) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/file/d/14GawASFIdDJO5efpQI3AvtCos6Msa9ac/view?usp=drivesdk)
  材料版本 `digest-material-d314cf998f457681794e647127516bd4f6a8822b42495ea32b8e53a99af9c107@1`；获取方式 `primary_source_dossier_compilation`。
  > Cross-Referenced Primary Robotics & VLM Data Mixture Papers in Workbench: 1. — 原文提取
  > -------------------------------------------------------------------------------- 1. DIRECT VERIFICATION OF THE ARTICLE CLAIM: "已有研究表明，在既有机器人数据集内，仅调整不同数据域的训练权重，就能明显影响下游任务表现。 — 原文提取

归属与范围：完成招商局狮子山人工智能实验室「驭物™ Lion-ER-35B-A3B」具身推理模型一手信源归档与用户核心方法论追问深度复核：（1）核实 Hugging Face 开源仓库 cmriat/lion-ER-35B-A3B（基于 Qwen3.6-35B-A3B 的 MoE 架构，35B 总参数/3B 激活参数，312,380 条精选样本，10 项具身推理基准等权均分 65.29）；（2）追溯并核实文中“仅调整不同数据域训练权重即可明显影响下游表现”的三大一手学术实证——Stanford ILIAD 团队 Re-Mix（arXiv:2408.14037，Group DRO 重调 OXE/Bridge 权重提升真机成功率 +38%–40%，25% 裁剪数据下达 82.5% vs 均匀权重 37.5%）、Octo（arXiv:2405.12213，25 数据集加权 83% vs RT-X 混合 60%）与 OpenVLA（arXiv:2406.09246，训练后 1/3 阶段动态砍掉 10% DROID 权重以消除负迁移）；（3）从第一性原理拆解为什么“正向设计能力→评测找短板→闭环补数据”在离线视觉问答（System 2 VQA，即 Lion-ER-35B-A3B 的真实身份）中可行（面向 Benchmark 的错题本配比工程），但在真机闭环控制（System 1 VLA）中面临离线评测失真与归因黑盒、零支撑集天花板（0×w=0，如 Octo Table VII 新物理技能成功率仅 5%）及 3B 激活参数下的能力跷跷板三道刚性边界。

来源缺口：

- `not_disclosed`：「驭物™ Lion-ER-35B-A3B」目前仅开源披露了离线具身视觉语言问答与空间点选基准成绩（10 项基准等权 avg@4 均分 65.29），尚未披露任何将该模型接入真实机器人底层控制器（如 VLA 或扩散策略小脑）后的真机闭环物理操作成功率、推理控制频率及长程失败恢复实测数据。
- `unavailable`：狮子山人工智能实验室构建的 312,380 条监督训练样本集本体、8 大一级领域 39 项二级能力的完整「能力编译」细则文档，以及除 Where2Place（64.28）、ERQA（64.38）、SAT（89.33）之外其余 7 项公开评测基准的逐项对比分值表，目前尚未在 Hugging Face 仓库中完整公开。

[返回赛道总览](../赛道总览.md#digest-37c78e5bb251da44) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
