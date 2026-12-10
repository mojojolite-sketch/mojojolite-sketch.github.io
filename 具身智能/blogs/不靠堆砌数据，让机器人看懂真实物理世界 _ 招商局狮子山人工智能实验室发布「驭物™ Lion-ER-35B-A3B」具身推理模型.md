---
title: "不靠堆砌数据，让机器人看懂真实物理世界 | 招商局狮子山人工智能实验室发布「驭物™ Lion-ER-35B-A3B」具身推理模型"
type: blog_digest
sector: "具身智能"
source: "招商局狮子山实验室 · HuggingFace Lion-ER"
published_at: "2026-11-04"
raw_sha256: "37c78e5bb251da44a5c5206d08753f6d0d21e6c6e7f1ffd8d8ba3efd83bda85f"
material_version: "digest-material-37c78e5bb251da44a5c5206d08753f6d0d21e6c6e7f1ffd8d8ba3efd83bda85f@1"
origin_url: "https://huggingface.co/cmriat/lion-ER-35B-A3B"
trigger_source: "量子位"
trigger_url: "https://mp.weixin.qq.com/s/CcjW1ex5OUFP9X2yVPSQxQ"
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
# 不靠堆砌数据，让机器人看懂真实物理世界 | 招商局狮子山人工智能实验室发布「驭物™ Lion-ER-35B-A3B」具身推理模型

2026-11-04 · 招商局狮子山实验室 · HuggingFace Lion-ER · 有来源缺口

[本地原件归档](../../../raw/37c78e5bb251da44a5c5206d08753f6d0d21e6c6e7f1ffd8d8ba3efd83bda85f) · 固定材料版本 `digest-material-37c78e5bb251da44a5c5206d08753f6d0d21e6c6e7f1ffd8d8ba3efd83bda85f@1` · [一手原站](https://huggingface.co/cmriat/lion-ER-35B-A3B) · [触发线索（量子位）](https://mp.weixin.qq.com/s/CcjW1ex5OUFP9X2yVPSQxQ)

> [!IMPORTANT]
> 用户关注点（TG）：已有研究表明，在既有机器人数据集内，仅调整不同数据域的训练权重，就能明显影响下游任务表现。围绕模型需要掌握的能力做正向设计，再依靠评测发现短板，闭环迭代优化数据。听起来有点太理想了，是真的吗？

## 针对性追查与回应

### 核心定义、背景归属与实证边界

- ==驭物™ Lion-ER-35B-A3B 是什么（核心定义）==：招商局先进技术研究院狮子山人工智能实验室基于阿里 Qwen3.6-35B-A3B 稀疏 MoE 底座微调开源的具身推理视觉语言模型（总参数约 35B、每 Token 激活约 3B 参数），定位于输出三维空间关系、视角变化、轨迹可行性与任务进度判断的高层“具身大脑”，通过 8 大领域 39 项二级能力蓝图与评测驱动数据迭代机制从 430 万条候选池中提纯 312,380 条监督样本，解决多模态大模型直接堆砌图文或轨迹数据时易发的能力跷跷板与三维物理误判缺口。
- 背景与归属：[cmriat/lion-ER-35B-A3B](https://huggingface.co/cmriat/lion-ER-35B-A3B) 由招商局集团（招商创科）旗下招商局先进技术研究院（CMRIAT）狮子山人工智能实验室（LionRock AI Lab）于 2026 年 11 月 4 日在 Hugging Face 发布，采用 BF16 Safetensors 格式与 Apache 2.0 开源协议，原生兼容 Transformers（AutoModelForMultimodalLM / AutoProcessor）、vLLM 与 SGLang 推理生态；围绕“数据配比决定下游表现”机制的学理核验来自斯坦福大学 ILIAD 实验室与 UC Berkeley 发表于 CoRL 2024 的 [Re-Mix（arXiv:2408.14037）](https://arxiv.org/abs/2408.14037)，并交叉对照 [Octo（arXiv:2405.12213）](https://arxiv.org/abs/2405.12213)、[OpenVLA（arXiv:2406.09246）](https://arxiv.org/abs/2406.09246) 与 [Cambrian-1（arXiv:2406.16860）](https://arxiv.org/abs/2406.16860) 一手消融实验。
- 核心实证与边界：在 avg@4 独立评测协议下，Lion-ER-35B-A3B 在 10 项公开具身与空间基准上取得等权综合均分 65.29，全数优于基座 Qwen3.6-35B-A3B，其中 Where2Place 空间放置达 64.28（+9.30，基座 54.98）、ERQA 具身推理达 64.38（+6.19，基座 58.19；轨迹理解子类达 68.18，+12.12，基座 56.06）、SAT 空间推理达 89.33，并在 4 项诊断案例中实现 4/4 稳定答对（对比基座与 Qwen3.6-27B 的 0/4 至 2/4）；在学理基线上，Re-Mix 通过分布鲁棒优化（Group DRO）调节 Open X-Embodiment（OXE）数据域权重，真机平均成功率较均匀采样提升 38%–40%、较专家手调权重提升 32%，并在裁剪至 25% 数据预算时维持 82.5% 成功率（对比专家权重 52.5% 与均匀权重 37.5%）。实验与公开边界方面，Lion-ER-35B-A3B 输出文本与坐标推理 Token（不直接输出 50Hz–500Hz 连续关节力矩控制信号），当前仅披露离线视觉语言基准成绩，尚未披露接入 VLA 或扩散策略底层控制器后的真机物理操作成功率、推理控制频率与长程失败恢复实测；312,380 条训练样本本体、39 项能力完整编译细则及其余 7 项基准的逐项对比分值表亦未在仓库完整公开；同时 Octo Table VII 实证表明，单纯调整既有数据配比在分布内与新物体上可达 85% 与 80% 成功率，但遇到训练集中未覆盖的新物理技能时成功率跌至 5%（零支撑集边界）。

> 口径与利益披露：模型卡与评测指标由发布方招商局先进技术研究院狮子山人工智能实验室自报，尚未见第三方独立复现报告；Re-Mix、Octo、OpenVLA 与 Cambrian-1 为公开发表的学术论文与开源技术报告，不存在商业赞助冲突，但各真机测试平台（如 WidowX、BridgeData V2）任务集与评估回合数各异，跨论文数值不可直接横向等权换算。

<!-- primary-visual-gallery:begin -->
![原论文 p.8 · Figure 1: Results for curating the RT-X training mix. We test policies trained on dif…](assets/auto_pdf_37c78e5b_fig1.webp)
![原论文 p.9 · Figure 3: Results sub-setting datasets via different strategies until they reach 25%…](assets/auto_pdf_37c78e5b_fig3.webp)
![原论文 p.10 · Figure 4: Ablations for design choices in Re-Mix. We ablate the effects of left: ref…](assets/auto_pdf_37c78e5b_fig4.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

#### 1. Lion-ER-35B-A3B 的“能力驱动”数据引擎与架构定位

根据 [cmriat/lion-ER-35B-A3B 模型卡](https://huggingface.co/cmriat/lion-ER-35B-A3B)，该模型基于阿里 Qwen3.6-35B-A3B（混合 Gated DeltaNet 与稀疏 MoE 多模态架构，总参数约 35B、每 Token 激活约 3B 参数）进行后训练，定位为具身系统中的 System-2 空间与任务推理层（处理单视角、多视角图像或视频帧）。其数据工程分为四个阶段：

- 能力蓝图（Capability Blueprint）：将具身视觉推理拆解为 8 个一级领域与 39 项二级能力——实体（Entities：物体恒常性、跨视角身份不变性、部件-整体属性）、空间（Space：3D 相对高度与 2D 图像纵轴位置区分、自中心与他中心坐标系转换、遮挡与深度排序）、时序（Time/Temporal：动作先后、状态变化、相机自运动与物体位移消歧）、物理（Physics：支撑稳定性、包容关系、碰撞与接触约束）、可供性（Affordances：Where2Place 空闲可放置区域定位、可抓取部位标定）、任务（Tasks：子目标拆解、轨迹可行性判断、步骤完成状态判别）、社会（Social：人机共享空间与意图线索）、证据（Evidence：判断当前视觉信息是否足以确定作答）；每条样本并列标注推理方式、输入形式（单图、多视角、视频片段）、输出形式（单选题、点/框坐标、思维链）以及主能力与辅助能力。
- 能力编译（Capability Compilation）：将抽象能力条目编译为可执行构题规范，显式约束所需场景几何结构、相机机位、目标物体、观察者参考系（位置与朝向）以及证据充分性校验，剔除关键视野被遮挡、只能靠猜测作答的欠定样本。
- 三大构题与人工核验路线：包括数据提纯（修复帧序颠倒、指代歧义、选项与答案错配并去重高频模板）、几何构题（Geometric Question Synthesis，先利用真实相机位姿、深度图、分割掩码与 3D 物体对应关系算出精确几何答案与中间空间关系，再约束模型生成与几何事实一致的题干与解析）、定向合成（Targeted Synthesis，在监督稀缺的真实图像/视频资产上补题并经独立验证，不直接信任合成模型自产标签），并配套支持多视角比对、时间轴回放与证据标记的人机协同视觉核验平台，将模型反复出错的样本拆分为“标注噪声”与“真实能力短板”。
- 训练预算分配与评测驱动数据迭代（Eval-Driven Data Harness）：从跨越 31 个数据源、约 430 万条记录的候选素材池中按能力需求配额采样（压低同质化重复题、上调稀缺空间/几何/轨迹样本权重），最终形成 312,380 条监督训练样本；评测阶段发现系统性能力盲区后，定向从 430 万素材池中检索逻辑同构但视角与遮挡条件多样的真实场景补充训练（例如针对模型混淆 2D 图像 Y 轴高度与 3D 物理高度的问题，定向抽取多层货架透视与遮挡样本）。

在 4 道公开基准诊断对比案例（avg@4 独立作答 4 次）中，Lion-ER-35B-A3B 对基座模型与同代稠密模型 Qwen3.6-27B 展现出一致优势：

- 相机自运动消歧（腕部/自中心视角瓶子在 2D 画面中上移）：物理真值为相机向下俯仰旋转，Qwen3.6-35B-A3B 答对 1/4、Qwen3.6-27B 为 0/4，Lion-ER-35B-A3B 为 4/4。
- 视觉轨迹接触可行性选择（拔下插线板上的充电器并放至右侧）：紫色轨迹直接越过充电器弧线通向右侧落点，仅橙色轨迹先接触充电器再移至右侧；两个 Qwen 基线均被紫色误导，Lion-ER-35B-A3B 以 4/4 排除干扰项选中橙色轨迹。
- 跨视角他中心向自中心空间重构（3 张室内照片，蝴蝶挂画仅出现在第 3 张客厅墙面）：判断第 1 张照片拍摄者面朝楼梯上行时挂画位于“后方（Behind）”；Qwen3.6-35B-A3B 与 Qwen3.6-27B 均以 0/4 错选“左侧”，Lion-ER-35B-A3B 取得 4/4 正确。
- 时序任务进度核验（“将桌上寿司卷放入锅中”视频中判断第 1 步“移动至寿司卷”是否完成）：真值为夹爪仍在接近中“尚未完成”，Qwen3.6-35B-A3B 3 次误判已完成（仅 1/4 正确）、Qwen3.6-27B 为 2/4，Lion-ER-35B-A3B 稳定输出 4/4 正确。

#### 2. “只调数据域权重就能显著改写下游表现”的学理依据与真实边界

仅调节既有数据集内部各子域采样权重即显著影响策略表现，已在三项具身模仿学习与一项视觉语言多模态研究中得到量化证实，同时各消融实验也划定了该范式的物理与工程边界：

- 分布鲁棒自动配比（[Re-Mix, arXiv:2408.14037](https://arxiv.org/abs/2408.14037)）：针对 Open X-Embodiment（OXE）与 BridgeData V2 中高频重复桌面任务淹没长尾数据的失衡问题，作者将采样权重优化建模为 Group DRO（最小最大分布鲁棒优化），并引入跨本体动作归一化（Action Normalization）、动作离散化（Action Discretization）与代理训练早停（Early Stopping）。在 Bridge V2 与 OXE/RT-X 真机操作评测中，Re-Mix 学得的域权重平均成功率较均匀采样高出 +38% 至 +40%，较人类专家手调权重（RT-X / Octo 启发式配比）高出 +32%；在将训练集裁剪至仅 25% 数据量预算时，Re-Mix 在四项核心真机任务上仍保持 82.5% 平均成功率，分别领先人类专家手调权重（52.5%）+30.0 个百分点与均匀/随机权重（37.5%）+45.0 个百分点；在 25% 预算的 RT-X 上 Re-Mix 仅掉点 2.5%，而人工手调权重掉点超过 10%。
- 启发式手工加权与零支撑集悬崖（[Octo, arXiv:2405.12213](https://arxiv.org/abs/2405.12213) Section III-B & Table II/III/VI/VII）：Octo 从原始 OXE 中筛选出约 800k 条轨迹的 25 个数据集，将任务与环境多样化的数据集采样权重手工翻倍（2x）并压低重复集（最终 Fractal 17.0%、Kuka 17.0%、Bridge 17.0%、BC-Z 9.1%、Stanford Hydra 6.0%、Language Table 5.9%、Taco Play 3.6%、Furniture Bench 3.3%）。WidowX 40 次测试显示，Octo-Small 在 25 数据集加权混合上取得 83% 综合成功率，比未筛选的 11 数据集 RT-X 混合（60%）高出 +23 个百分点，比单机器人 Bridge Data（43%）高出 +40 个百分点。但 Table VII 同时暴露出重配权的刚性边界：分布内任务平均成功率为 85%（放胡萝卜 80%、放茄子 90%），新物体为 80%（70%/90%），新环境降至 40%（20%/60%），而当面对 WidowX 训练集从未涵盖的新物理技能（Novel Skill：将杯子侧翻 10%、方块插入槽口 0%）时，成功率骤降至 5%。
- 训练后期动态清零负迁移源（[OpenVLA, arXiv:2406.09246](https://arxiv.org/abs/2406.09246) Section 3.3, Table 3 脚注 6 & Table 9）：OpenVLA 在 27 个 OXE 数据集、约 970k 条轨迹上训练 7B Prismatic-VLM（Fractal 12.7%、Kuka 12.7%、Bridge 13.3%、DROID 10.0%、BC-Z 7.5%、FMB 7.1%）。WidowX 8 任务 80 次评测表明完整 OpenX 加权混合达到 76.3 ± 4.8% 成功率，而仅用 BridgeData V2 降至 45.6 ± 5.6%（-30.7 个百分点）。但论文第 21 页脚注 6 披露，即便是高质量高多样性的 DROID 数据集（原占 10.0% 权重），也会拖慢目标本体收敛速度，团队不得不在训练最后 1/3 阶段将 DROID 权重强制砍为 0% 并重分配至其余数据集以消除跨本体负迁移。
- 多模态指令集“缩量提质”（[Cambrian-1, arXiv:2406.16860](https://arxiv.org/abs/2406.16860)）：针对视觉语言模型直接合并 10M 公开样本（Cambrian-10M）引发的能力跷跷板（如过量 OCR 与图表数据稀释 3D 空间感知），研究将指令池过滤并重平衡至 7M（Cambrian-7M），在包括 CV-Bench（2D/3D 视觉空间推理）在内的全套基准上反超体量更大的 10M 原始池。

### 横向对比

| 模型 / 研究 | 任务层与基座 | 数据规模与配比策略 | 关键量化增益 | 已披露边界与局限 |
| --- | --- | --- | --- | --- |
| Lion-ER-35B-A3B | 具身视觉语言推理（System-2 大脑）；Qwen3.6-35B-A3B 稀疏 MoE（35B/3B） | 430 万条（31 源）能力蓝图提纯至 312,380 条 + Eval-Driven Data Harness | 10 项基准 avg@4 均分 65.29；Where2Place 64.28（+9.30）；ERQA 64.38（+6.19，轨迹子类 68.18 +12.12）；SAT 89.33 | 仅公开离线 VLM 基准，无真机控制器闭环成功率、控制频率与样本本体公开 |
| Re-Mix（CoRL 2024） | 具身模仿学习数据配比算法；BridgeData V2 & OXE | Group DRO 自动学权重 + 动作归一化/离散化/早停 | 真机均胜均匀采样 +38%–40%、胜专家权重 +32%；25% 数据预算维持 82.5% 成功率（对比 52.5% / 37.5%） | 依赖参考模型与代理训练超参，无法凭空生成训练集外的新技能支撑 |
| Octo（RSS 2024） | 通用具身策略（Action）；OXE 25 数据集（约 800k 轨迹） | 人工划分高/低多样性桶，高多样子集权重 2x 翻倍 | WidowX 达 83% 成功率（对比未筛选 RT-X 11 集 60%、单 Bridge 43%） | Table VII 揭示新环境跌至 40%，训练集未见新物理技能仅 5%（0%–10%） |
| OpenVLA（CoRL 2024） | 端到端 VLA（7B Prismatic-VLM）；OXE 27 数据集（约 970k 轨迹） | 启发式混合，训练最后 1/3 阶段动态剔除 DROID（10.0% 归 0%） | WidowX 8 任务达 76.3 ± 4.8%（仅 BridgeData V2 为 45.6 ± 5.6%） | 高多样性跨本体数据（DROID）在收敛末期产生负迁移，需人工干预清零 |
| Cambrian-1（NeurIPS 2024） | 多模态视觉语言指令微调；Cambrian-10M → Cambrian-7M | 过滤失衡模板并重平衡视觉空间指令权重 | 7M 精选池在 CV-Bench 等基准全面反超 10M 全量池 | 仍属离线 VLM 感知基准范畴，不直接覆盖低层物理动作控制 |

### 核心观点

- ==观点==：本工作台推断，“能力蓝图正向编译 + 评测驱动补洞”在具身大模型感知推理层（System-2）具备可验证的工程可行性，但其本质是最大化压榨既有数据支撑集内的信息密度（无法替代物理覆盖率本身）；当研究对象从离线空间问答（Lion-ER-35B-A3B）下沉至真机高频力控与未见动作技能（Octo / OpenVLA）时，单纯调整数据配比仍受制于跨本体负迁移与零支撑集 5% 成功率悬崖，该路线的真正价值在于先把 430 万条存量资产中的几何与时序歧义压榨干净，后续能否转化为真机端到端节拍提升，仍取决于 Lion-ER 与低层控制小脑联合评测的实测验证。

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
