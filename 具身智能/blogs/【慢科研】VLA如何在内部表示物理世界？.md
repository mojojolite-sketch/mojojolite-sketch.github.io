---
title: "【慢科研】VLA如何在内部表示物理世界？"
type: blog_digest
sector: "具身智能"
source: "arXiv:2610.20840 · Goodfire AI & Harvard/Stanford"
published_at: "2026-10-16"
raw_sha256: "7a8f304705ef4aa6fe127da3930a592bc15a055c9eb3cb84d3705e30a2a229aa"
material_version: "digest-material-7a8f304705ef4aa6fe127da3930a592bc15a055c9eb3cb84d3705e30a2a229aa@1"
origin_url: "https://arxiv.org/abs/2610.20840"
trigger_source: "human five"
trigger_url: "https://mp.weixin.qq.com/s/cdTzurPq6TqqSOT6TZHnGA"
user_comments: "看不懂..."
status: "completed"
primary_topic: "模型与策略架构"
topic_confidence: 0.9273
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "vla_autoregressive", "system": "MolmoBot / MolmoAct2 / π0.5", "entity": "Goodfire AI / Ai2 / Physical Intelligence", "mechanism": "对 VLM 主干加 Flow-Matching Action Expert 架构做受控扫描与激活干预，测绘其 3D 位置子空间（VLM 20–21 层）、15 cm 正交双尺度距离尺及 Action Expert 阶段表征。", "metric_or_tradeoff": "夹爪位置解码 R^2=0.92，远近距尺余弦 0.04；但无时间记忆导致冻结机械臂时误判阶段（夹爪误闭合 +43% / 误张开 -68%）。", "source_url": "https://mp.weixin.qq.com/s/cdTzurPq6TqqSOT6TZHnGA"}, {"layer_id": "sim_verification", "pattern_id": "sim2real_domain_rand", "system": "MolmoBot (MolmoSpaces -> DROID)", "entity": "Allen Institute for AI (Ai2)", "mechanism": "在 MolmoSpaces 合成仿真与真实世界 DROID 轨迹上对比 VLA 神经几何一致性，使用正交 Procrustes 与岭回归探针评估纯仿真策略向真实场景迁移时的视觉距离表征退化。", "metric_or_tradeoff": "纯仿真训练的 MolmoBot 视觉距离标尺 R^2 从仿真 0.81(m)/0.70(cm) 跌至真机 DROID 的 0.39/0.44，显著低于真机训练的 π0.5（0.71/0.62）。", "source_url": "https://mp.weixin.qq.com/s/cdTzurPq6TqqSOT6TZHnGA"}]
---

<a id="digest-7a8f304705ef4aa6"></a>
# 【慢科研】VLA如何在内部表示物理世界？

2026-10-16 · arXiv:2610.20840 · Goodfire AI & Harvard/Stanford · 已整理

[本地原件归档](../../../raw/7a8f304705ef4aa6fe127da3930a592bc15a055c9eb3cb84d3705e30a2a229aa) · 固定材料版本 `digest-material-7a8f304705ef4aa6fe127da3930a592bc15a055c9eb3cb84d3705e30a2a229aa@1` · [一手原站](https://arxiv.org/abs/2610.20840) · [触发线索（human five）](https://mp.weixin.qq.com/s/cdTzurPq6TqqSOT6TZHnGA)

> [!IMPORTANT]
> 用户关注点（TG）：看不懂...

## 针对性追查与回应

### 核心定义、背景归属与实证边界

- ==VLA 内部物理几何与表征介入（Realized Geometry）是什么（核心定义）==：由 Goodfire AI 联合高校研究团队在 [arXiv:2610.20840](https://arxiv.org/abs/2610.20840) 中提出的机械可解释性测绘与因果介入框架，通过在激活空间中刻画视觉-语言-动作（VLA）模型对 7 项核心控制变量所形成的流形形状、曲率与拓扑结构，解决以往线性探针仅证明信息存在、却无法区分「感知状态信念（State Belief）」与「电机动作指令（Action Command）」的机制盲区。
- 背景与归属：论文主体来自 AI 可解释性公司 Goodfire AI（联合创始人兼首席科学家 Thomas McGrath 曾任 Google DeepMind Interpretability Lead）与 Harvard University（Kempner Institute 等，Mozes Jacobs、Fenil R. Doshi、Usha Bhalla、Demba Ba、Ekdeep Singh Lubana、Thomas Fel 等）、Stanford University（Aiden Swann、Thomas Icard）、UC Santa Barbara（UCSB Geometric Intelligence Lab，Mathilde Papillon、Nina Miolane）及 UC San Diego（Leon Bergen）；Mozes Jacobs、Aiden Swann 与 Mathilde Papillon 为共同第一作者，Matthew Kowal 与 Thomas Fel 为共同资深作者。该工作于 2026-10-14 提交 v1 并于 2026-11-02 更新 v3（共 41 页，含 8 张主图与 Appendices A–D），同时配套发表了聚焦多维特征器精细引导与数据塑形的 [arXiv:2610.20767](https://arxiv.org/abs/2610.20767)（Multi-Dimensional Featurizers Yield Fine-Grained Steering and Data Shaping in Robot Foundation Models）及因果层剪枝提效的 [arXiv:2610.20750](https://arxiv.org/abs/2610.20750)（Causal Analysis of Robot Foundation Models Enables Efficiency Gains）。
- 核心实证与边界：在 MolmoSpaces 仿真环境中对 Ai2 的 MolmoBot（VLM + Flow Matching Action Expert，arXiv:2603.16861）测绘全部 7 项变量，并在真实机器人轨迹数据集 DROID 上跨 MolmoBot、Physical Intelligence 的 π0.5（arXiv:2504.16054）与 Ai2 的 MolmoAct2 完成跨架构对齐验证（夹爪指令 Procrustes 相似度 0.82–0.93，末端位置 0.71–0.73，抓取距离 0.60–0.77，显著高于置乱空基线 Null Baseline 的 0.00–0.18）。实验边界在于当前仅在 MolmoSpaces 仿真器与离线 DROID 轨迹上完成了表征测绘与开环/仿真闭环干预，尚未披露在真实物理机械臂硬件（如 Franka 或 UR5）上实时注入拉回引导向量（Pullback Action Steering）或进行状态信念编辑时的闭环控制频率开销、端到端抓取成功率变化与碰撞安全边界数据。

> 口径与利益披露：本导读依据一手英文论文 [arXiv:2610.20840v3](https://arxiv.org/abs/2610.20840)（[PDF 原文](https://arxiv.org/pdf/2610.20840)）整理。Goodfire AI 主导核心可解释性工具链与同系列配套论文，研究团队横跨 Goodfire AI 与多所高校实验室，原文未披露外部机器人本体厂商或商业赞助绑定，所评测策略模型均来自 Ai2 与 Physical Intelligence 的公开权重。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1: Control variables realize distinct geometries in a VLA policy. MolmoBot (De…](assets/auto_pdf_7a8f3047_fig1.webp)
![原论文 p.4 · Figure 2: MolmoBot’s VLM encodes its end-effector (layer 20) and the target object (l…](assets/auto_pdf_7a8f3047_fig2.webp)
![原论文 p.5 · Figure 3: MolmoBot’s VLM encodes distance to the target in nearly orthogonal near- an…](assets/auto_pdf_7a8f3047_fig3.webp)
![原论文 p.6 · Figure 4: MolmoBot’s VLM encodes contact with the target along a direction that survi…](assets/auto_pdf_7a8f3047_fig4.webp)
![原论文 p.7 · Figure 5: MolmoBot’s action expert encodes task phase, but infers it from motion, so…](assets/auto_pdf_7a8f3047_fig5.webp)
![原论文 p.8 · Figure 6: The action expert encodes wrist orientation as an open arc, and edits to it…](assets/auto_pdf_7a8f3047_fig6.webp)
![原论文 p.8 · Figure 7: Gripper control is one-dimensional (AE, layer 32). (a) The first principal…](assets/auto_pdf_7a8f3047_fig7.webp)
![原论文 p.9 · Figure 8: The geometry recovered in MolmoBot largely reappears in π0.5 and MolmoAct2…](assets/auto_pdf_7a8f3047_fig8.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

针对「线性可读性（(F, ε)-Realization）仅证明信息存在、未揭示几何形态与因果方向」的问题，作者在第 2 节提出实现几何（Realized Geometry）的形式化定义：在固定其余上下文变量 z_{-c} 的条件下单独扫描单一概念 z_c = v ∈ V_c，其条件期望激活映射 φ_{c, z_{-c}}(v) = E[f(x)] 在激活空间中张成的流形 M_{c, z_{-c}} 及参数化映射本身即构成该概念的实现几何。以下按「VLM 空间感知 → 任务结构 → Action Expert 动作控制」三层拆解 MolmoBot 的 7 项核心控制变量。

1. 空间几何（VLM 骨干网第 20–21 层：无本体感觉输入、纯靠视觉像素推演）

- 末端执行器位置（EE Position，VLM Layer 20）与目标物体位置（Target Object Position，VLM Layer 21）：
  - 在 MolmoSpaces 未见过的测试房屋（held-out houses）上拟合降秩岭回归探针，结果显示秩 r=3 既是必要也是充分维度（Dimensionality）。EE Position 的测试集 R² 从 r=1 的 0.40 升至 r=2 的 0.76，在 r=3 达到 0.92，三个奇异值占比均衡为 0.39、0.37、0.24；平均绝对误差（Mean Absolute Error，MAE）为 x 轴 2.7 cm、y 轴 4.0 cm、z 轴 2.7 cm、三维综合误差 6.3 cm，全部严格低于物理夹爪宽度（约 8.8 cm）。
  - Target Object Position 在 r=3 时 R² 达到 0.75（r=1 为 0.35，r=2 为 0.64），奇异值占比为 0.41、0.36、0.23；单轴 MAE 为 x 轴 4.4 cm、y 轴 6.8 cm、z 轴 4.2 cm（同样低于夹爪宽度），三维 MAE 为 10.5 cm。
  - 度量保持性验证：三维欧氏空间（Euclidean）位移 Δp ∈ ℝ³ 与激活位移 Δh 的正交 Procrustes 对齐残差在 VLM 第 18–24 层降至谷底（EE Position 一般线性残差约 0.23 / 正交 Procrustes 约 0.31；Target Object Position 约 0.47 / 0.50，无线性关系基线为 1.0）；三维直线轨迹在 VLM 3D 子空间中的路径曲率仅约 33°–42°（随机 3D 投影约 85°），表明 VLM 纯靠相机像素重建了近乎等距的三维空间地图。

- 到目标物体的距离（Distance to Target Object，VLM Layer 21——正交双尺度标尺 Dual-Scale Rulers）：
  - 物理距离 d = ||p_EE - p_target||₂ 本质上是 1D 标量，但模型将其拆分为两条近乎正交的线性方向，在二维投影平面上构成鲜明的 L 形流形。原因是神经网络激活信噪比有限，单一方向无法同时兼顾远距粗定位（15–70 cm）与近距毫米级抓取精度（小于 15 cm）。
  - 跨 [3, 55] cm 切分阈值扫描显示，帕累托最优拐点位于 c = 15 cm。在 15 cm 以下截断的「米尺探针（Meter Ruler）」在 [15, 70] cm 远距段实现 R² = 0.81；在 15 cm 以上截断的「厘米尺探针（Centimeter Ruler）」在 [0, 15] cm 近距段实现 R² = 0.70。两条探针的余弦相似度仅 0.04（接近 90° 垂直，远低于同轴分半上限 0.18–0.23 及合成 1D 基线 0.92–0.95）。
  - 迭代零空间擦除实验证实两把标尺相互独立：擦除 k=32 个远距探针方向后，远距 R² 从 0.84 跌至约 0.02，而近距 R² 仍维持 0.71；反之擦除 32 个近距方向后，近距 R² 从 0.71 跌至约 0.05，远距 R² 仍保持 0.84。

2. 任务结构（VLM Layer 24 与 Action Expert Layer 24）

- 物体接触状态（Object Contact，VLM Layer 24）：
  - 自然轨迹激活的无监督主成分分析（PCA）在前 3 个主成分即可清晰分离 contact 与 no contact（PC1 解释方差 9.1%，PC2 为 7.6%）；线性判别分析（Linear Discriminant Analysis，LDA）在自然轨迹上的解码准确率达到 91.3%（张开预抓取阶段 0.860，闭合抓取阶段 0.919）。
  - 分布外因果瞬移测试（Causal Teleportation Test）：在机械臂接近途中把目标物体直接瞬移进张开的夹爪制造强制接触（Early Touch），探针解码准确率达 85.3%（随机基线 50%）；在抓取途中把物体从闭合夹爪中瞬移移出制造强制失联（Induced Slip），解码准确率达 75.0%（随机基线 50%），证实 VLM Layer 24 追踪的是真实视觉接触事件（单纯时间进度代理信号无法通过瞬移测试）。

- 任务阶段与「运动冻结错觉」（Task Phase & Motion-Freeze Illusion，Action Expert Layer 24）：
  - 多分类 LDA 将 Action Expert（AE）第 24 层激活聚为 4 个离散阶段簇：reach、grasp、transport、place（PC1 解释 17%，PC2 解释 8%）。
  - 由于标准 VLA 跨动作块缺乏显式循环状态或动作历史记忆，模型只能依赖瞬时速度与运动变化推断当前阶段（人类示范中机械臂停顿往往对应合爪或松爪节点）。当研究者在 reach 阶段人为冻结机械臂（Arm Mid-Trajectory Freeze）时，阶段识别准确率从约 97% 降至 50% reach / 50% grasp，策略将夹爪闭合指令拉高 +43 个百分点（+0.43），导致机器人在半空中提前合爪；在 place 阶段冻结机械臂时，夹爪闭合指令骤降 -68 个百分点（-0.68），导致中途提前松爪掉落物体。

3. 动作几何与「状态信念 vs. 动作指令」（Action Expert Layer 9 与 Layer 32）

- 腕部朝向（Wrist Orientation，Action Expert Layer 9——开放圆弧拓扑 Arc Topology 与反向补偿 Reverse Compensation）：
  - 尽管手腕滚转角 θ ∈ SO(2) 在物理上具有周期性，硬件关节限位却将其限制在 [-173°, +173°]（346° 摆幅）。Action Expert 直接接收未做周期包裹的原始关节角度，在 64 个仿真房屋中扫描 [-173°, +173°] 后，激活轨迹形成一条开放圆弧（PC1 解释 79% 方差，PC2 解释 18% 方差）。弧线两端点 -173° 与 +173° 在物理三维空间和相机视野里仅相差 14°，在 Action Expert 激活空间中却相距最远；仿真取消关节限位跑满 360° 时，VLM 激活闭合成环，而 Action Expert 激活仍未回到原点。
  - 状态信念编辑（Belief Editing）引发反向补偿：训练轻量级 MLP 自编码器将开放圆弧映射为单位圆 S¹ 后，在 Action Expert Layer 9 施加流形一致的角度编辑 Δθ ∈ {±20°, ±40°}，改写的是策略对当前腕角的「状态信念（State Belief）」并触发闭环负反馈。单步内向信念每写入 +1°，解码出的电机动作会向相反方向旋转 -0.3°；跨动作块持续注入会累积出 -1.0x 至 -1.3x 的反向旋转（写入 +40° 到第 31 步时实际反向转动约 -50°）。

- 夹爪开合度（Gripper Aperture，Action Expert Layer 32——拉回动作引导 Pullback Action Steering 与跨关节泄漏）：
  - 为直接改写电机动作指令而避开反向补偿，作者在 Action Expert Layer 32 通过动作输出梯度反传求解拉回引导向量 δ ∈ ℝ⁷⁶⁸：最大化翻转夹爪指令（open 与 close 互换），同时惩罚其余 7 个机械臂关节的变化。
  - 一维主导性与多维泄漏抑制的权衡：拉回向量的第一主成分 δ-PC1（stable rank = 1.43）解释了 70% 方差，单靠这一维即可解码夹爪指令（R² ≈ 0.86，全 768 维约 1.00）。但若仅沿 δ-PC1 单维方向（k=1）实施引导，会向其余臂关节产生相当于全 768 维拉回向量 200%（张开）至 350%（闭合）的意外运动泄漏；只有保留 k = 16 至 64 个 δ-PCA 主成分，才能将跨关节运动泄漏抑制回约 100% 基线水平。

### 横向对比

在真实世界机器人数据集 DROID 上跨 MolmoAct2、π0.5 与 MolmoBot 测试 4 项可观测控制变量，验证了上述实现几何跨架构普适存在（置乱空基线 Null Baseline 仅为 0.00–0.18）：

| 控制变量 | 跨模型两两 Procrustes 相似度 | 置乱空基线 | 各模型关键层与读出表现（R² / 方差解释） |
| :--- | :--- | :--- | :--- |
| 夹爪指令（Gripper Command） | MolmoAct2–MolmoBot：0.93；MolmoAct2–π0.5：0.84；π0.5–MolmoBot：0.82 | 0.00–0.02 | MolmoAct2（AE L35）：δ-PC1 31%，δ-PC2 9%；π0.5（AE L17）：δ-PC1 59%，δ-PC2 7%；MolmoBot（AE L35）：δ-PC1 55%，δ-PC2 6% |
| 腕部朝向（Wrist Orientation） | MolmoAct2–MolmoBot：0.55；MolmoAct2–π0.5：0.48；π0.5–MolmoBot：0.60 | 0.11–0.18 | MolmoAct2（AE L16）：R² = 0.52；π0.5（VLM L7）：R² = 0.68；MolmoBot（AE L16）：R² = 0.69 |
| 末端位置（EE Position，ℝ³） | MolmoAct2–MolmoBot：0.73；MolmoAct2–π0.5：0.71；π0.5–MolmoBot：0.72 | 0.11–0.18 | MolmoAct2（AE L16）：R² = 0.78；π0.5（VLM L7）：R² = 0.79；MolmoBot（AE L16）：R² = 0.92 |
| 抓取距离（Distance to Grasp，双标尺 m / cm） | MolmoAct2–π0.5：0.77；π0.5–MolmoBot：0.64；MolmoAct2–MolmoBot：0.60 | 0.00–0.02 | MolmoAct2（VLM L25）：R² = 0.65 (m) / 0.54 (cm)；π0.5（VLM L14）：R² = 0.71 (m) / 0.62 (cm)；MolmoBot（VLM L25，零样本 sim-to-real 分布外）：R² = 0.39 (m) / 0.44 (cm) |

### 核心观点

- ==观点==：本工作台推断，VLA 内部物理几何已呈现跨架构收敛趋势（MolmoBot、MolmoAct2 与 π0.5 在 DROID 实机轨迹上形成一致的低维几何流形与双尺度标尺），但当前端到端 VLA 架构在部署端暴露出两项明确工程瓶颈：一是缺乏跨动作块的显式状态记忆，使策略依赖瞬时速度推断阶段并在意外停顿时触发「运动冻结错觉」误开合夹爪；二是状态信念编辑与动作控制信号耦合较深，单维特征引导会引发 200%–350% 的跨关节动作泄漏。后续提升 VLA 真机安全性的有效路径在于引入周期连续的关节角表征（S¹）、显式时序记忆与多维正交拉回护栏（k = 16–64），并在 Franka/UR5 等真实机械臂闭环中补齐控制延迟与碰撞安全边界测试。

---

## 原文摘录与一手信源存证

> 既有关于 VLA 策略的研究已经证明，可以从激活中线性读取任务相关变量。然而，可读性只能证明某个变量存在，并不能说明其取值所描绘出的形状，而这种形状可能是弯曲的、多维的。
> — 原文摘录，文字段落 1；证据 `digest-material-7a8f304705ef4aa6fe127da3930a592bc15a055c9eb3cb84d3705e30a2a229aa-excerpt-1@1`

> 通过结合受控扫描、自然 rollout、线性探针和激活干预，我们构建了 VLA 模型中七种任务相关概念的分类体系。我们发现，这些概念所实现的几何结构主要是多维的，并受到策略执行动作时所面临约束的塑造。
> — 原文摘录，文字段落 2；证据 `digest-material-7a8f304705ef4aa6fe127da3930a592bc15a055c9eb3cb84d3705e30a2a229aa-excerpt-2@1`

一手材料：

- A Phenomenology of Neural Geometry in Vision-Language-Action Models (arXiv:2610.20840) · Goodfire AI · Harvard University · Stanford University · UC Santa Barbara (arXiv:2610.20840) · [原站](https://arxiv.org/abs/2610.20840) · [主体档案：Goodfire AI](../entities/companies/Goodfire%20AI.md) / [主体档案：Physical Intelligence](../entities/companies/Physical%20Intelligence.md) / [主体档案：Allen Institute for AI (Ai2)](../entities/labs/Allen%20Institute%20for%20AI%20%28Ai2%29.md) · [本地原件](../../../raw/c258bb5cca57be1832c362a8399b5b2974e4e34f5917a8dc2c6feb64fd7aec52)
  材料版本 `digest-material-c258bb5cca57be1832c362a8399b5b2974e4e34f5917a8dc2c6feb64fd7aec52@1`；获取方式 `notebooklm_indexed_text`。
  > Robotic manipulation is inherently geometric, involving multi-joint kinematic chains operating in 3D Euclidean and \$SO(3)\$ configuration spaces under physical contact constraints and multi-stage task horizons. — 原文提取
  > 3. \*\*Object Contact (Figure 4, VLM Layer 24)\*\*:    - Unsupervised PCA of natural rollout activations in VLM Layer 24 cleanly separates \`contact\` vs \`no contact\` along the top 3 PCs (\`PC1 9.1%\`, \`PC2 7.6%\`). — 原文提取

归属与范围：触发线索为微信公众号「human five」2026-10-16发布的编译长文《【慢科研】VLA如何在内部表示物理世界？》，直接对应Mozes Jacobs\*（哈佛/Goodfire AI）、Aiden Swann\*（斯坦福/Goodfire AI）、Mathilde Papillon\*（UCSB/Goodfire AI）、Thomas McGrath、Matthew Kowal†、Thomas Fel†等人于2026年10月14日发表的一手论文《A Phenomenology of Neural Geometry in Vision-Language-Action Models》（arXiv:2610.20840v3）及同批发布的姊妹篇arXiv:2610.20767、arXiv:2610.20750。已完整提取论文8张核心实验图表落盘至work/views/具身智能/blogs/assets/vla\_internal\_physics\_representation/fig1.png至fig8.png，并在导读最前端提供零门槛直觉降维翻译与逐图读图指南。

来源缺口：

- `not_disclosed`：arXiv:2610.20840主要在MolmoSpaces仿真器与离线DROID真实世界轨迹上完成了表征几何测绘与开环/仿真闭环干预，尚未披露在真实物理机械臂硬件（如Franka/UR5）上实时注入拉回引导向量（Pullback Steering）或状态信念编辑时的闭环控制频率开销、端到端抓取成功率变化及碰撞安全边界数据。

[返回赛道总览](../赛道总览.md#digest-7a8f304705ef4aa6) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
