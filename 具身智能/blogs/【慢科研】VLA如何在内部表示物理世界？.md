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

## 观点

- 观点：==Realized Geometry 证实主流 VLA 已自发收敛出跨架构一致的三维空间流形与正交双尺度距离标尺==，同时暴露出运动冻结错觉与 200%–350% 跨关节泄漏两项部署隐患。
- 定义：Realized Geometry（实现几何）在激活空间测绘控制变量（Variable，影响机械臂运动的物理量）的流形形状与曲率，区分感知层状态信念（Belief，对当前物理状态的估计）与动作指令。
- 背景与归属：Goodfire AI、哈佛大学 Kempner Institute（肯普纳研究所，自然与人工智能基础研究机构）、斯坦福、UCSB 与 UCSD 发布 arXiv:2610.20840v3（2026-11-02）。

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

## 旧范式痛点与工程基线对照

既有 VLA 机械可解释性依赖线性探针与稀疏自编码器（SAE），仅能判断变量是否线性可读，却留下两项盲区：其一，无法刻画变量在欧几里得（Euclidean，平直三维空间）或旋转流形上的真实拓扑曲率；其二，混淆状态信念与动作指令，直接干预激活常触发反向失效。

论文在 MolmoSpaces 仿真与真实 DROID 轨迹上测绘视觉语言主干层（VLM Layer，提取像素空间语义的隐层）与动作专家层（Action Expert Layer，生成连续轨迹与关节指令的流匹配隐层），揭示四项关键几何现象：

- 纯视觉三维流形：无本体感觉的 MolmoBot 在 VLM 第 20–21 层自发形成秩 r=3 的等距三维子空间，末端位置 R²=0.92、三维 MAE 6.3 cm（小于 8.8 cm 夹爪宽），目标位置 R²=0.75，路径曲率 33°–42°（随机投影约 85°）。
- 正交双尺度距离标尺：VLM 第 21 层在 15 cm 帕累托拐点将抓取距离拆为近正交的远距米尺（15–70 cm，R²=0.81）与近距厘米尺（0–15 cm，R²=0.70，余弦相似度 0.04），经 32 方向零空间擦除证实相互独立。
- 真实视觉接触解码：VLM 第 24 层经线性判别分析（LDA，监督降维与线性分类法）解码自然接触达 91.3%，分布外因果瞬移提前接触（85.3%）与强行脱手（75.0%）均远超 50% 基线。
- 运动冻结错觉：Action Expert 第 24 层将轨迹聚为 reach/grasp/transport/place 四簇，但缺跨块记忆而靠瞬时速度判阶段——reach 冻结令合爪飙升 +43 pp，place 冻结骤降 -68 pp。

标准 VLA 缺跨块记忆、依赖瞬时速度推断阶段 → 机械臂中途停顿被误判为阶段切换 → ==reach 冻结致合爪暴增 +43 pp、place 冻结骤降 -68 pp==（失效边界：产线人机避让停顿极易引发半空合爪或坠物）。

## 状态信念反向补偿、拉回引导与跨架构实证

受关节限位 `[-173°, +173°]` 影响，Action Expert 第 9 层将腕部滚转角编码为开放圆弧（物理相距 14° 的两端在激活空间最远），编辑状态信念会引发闭环负反馈反向补偿（Compensation，每写入 +1° 单步反向 -0.3°，持续注入达 -1.0x 至 -1.3x）。在 Action Expert 第 32 层反传求解拉回引导向量时，仅沿第一主成分（k=1，解释 70% 方差、R²≈0.86）引导会诱发 200%–350% 的跨关节运动泄漏（Leakage，编辑夹爪时牵动其余关节），须保留 k=16–64 主成分方可压回基线。

| DROID 控制变量 | 两两普鲁克（Procrustes，去旋转缩放流形对齐）相似度 | 空基线 | 三架构可读性 |
| --- | --- | --- | --- |
| 夹爪指令 | 0.82–0.93（MolmoAct2–MolmoBot 0.93） | 0.00–0.02 | δ-PC1 解释 31%–59% 方差 |
| 末端位置（R³） | 0.71–0.73 | 0.11–0.18 | R² 0.78–0.92 |
| 抓取距离（米/厘米尺） | 0.60–0.77 | 0.00–0.02 | MolmoAct2/π0.5 0.54–0.71 |
| 腕部滚转角 | 0.48–0.60 | 0.11–0.18 | R² 0.52–0.69 |

## 交叉核查与口径边界

| 核查项 | 论文验证范围 | 边界与工程推断（本工作台核查） |
| --- | --- | --- |
| 真机实时闭环 | 干预在 MolmoSpaces 与离线 DROID 完成 | 本工作台核查：未披露真机实时注入 k=16–64 拉回引导的频率开销与碰撞安全边界。 |
| 架构改进方向 | 揭示圆弧拓扑与冻结错觉漏洞 | 本工作台推断：下代 VLA 需引入周期连续关节表征（S¹）与显式时序记忆以消除停顿误动作。 |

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
