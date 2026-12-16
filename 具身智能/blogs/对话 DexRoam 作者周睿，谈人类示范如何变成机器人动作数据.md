---
title: "DexRoam（CoRL 2026）拆解：无追踪器人类采集、三阶段显式对齐与 56 维全身 VLA 放大器边界"
type: blog_digest
sector: "具身智能"
source: "arXiv:2609.35761 · HKUST & BAAI (CoRL 2026)"
published_at: "2026-11-23"
raw_sha256: "ab649be1995fda03fe15f85d7f196ffd9a7c7be73d49069559ebd58d87267ee7"
material_version: "digest-material-ab649be1995fda03fe15f85d7f196ffd9a7c7be73d49069559ebd58d87267ee7@1"
origin_url: "https://arxiv.org/abs/2609.35761"
trigger_source: "42号电波"
trigger_url: "https://mp.weixin.qq.com/s/-Um55XmJhqfjgKWNYG1diQ"
trigger_title: "对话 DexRoam 作者周睿，谈人类示范如何变成机器人动作数据"
user_comments: "这个也有趣"
status: "processed_with_gaps"
primary_topic: "数据采集与数据基建"
topic_confidence: 0.7007
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "data_acquisition", "pattern_id": "human_egocentric_video", "system": "DexRoam 无追踪器人类数采与三段对齐", "entity": "HKUST / Beijing Academy of Artificial Intelligence (BAAI)", "mechanism": "用Meta Quest 3 WebXR采集全身33关节与双25手关键点并配头戴ZED Mini 30 Hz双目回传，经骨盆局部本体对齐、DeltaEF相对增量与归一化时间重采样映射56维动作。", "metric_or_tradeoff": "对齐后5任务MMD降41.7%、SWD降31.1%，可减半真机示范用量（25条人机联训平50条纯真机），但0条真机时成功率为0%。", "source_url": "https://mp.weixin.qq.com/s/-Um55XmJhqfjgKWNYG1diQ"}, {"layer_id": "policy_architecture", "pattern_id": "vla_autoregressive", "system": "DexRoam VLA联训管线 (GR00T N1.7 / pi0.5)", "entity": "HKUST / Beijing Academy of Artificial Intelligence (BAAI)", "mechanism": "将对齐后的人类示范与星尘智能Astribot双臂移动遥操真机数据混合微调GR00T N1.7与pi0.5，53维状态刻意隐去底盘全局位姿以防绝对站位过拟合。", "metric_or_tradeoff": "5项真机移动灵巧任务GR00T N1.7 SR从29%升至56%、pi0.5从32%升至57%，但倒水25%-30%、推椅合电脑25%-40%偏低。", "source_url": "https://mp.weixin.qq.com/s/-Um55XmJhqfjgKWNYG1diQ"}, {"layer_id": "dexterity_tactile", "pattern_id": "humanoid_whole_body", "system": "Astribot + 双12-DoF XHand移动灵巧平台", "entity": "HKUST / Beijing Academy of Artificial Intelligence (BAAI)", "mechanism": "全向底盘、可动躯干、双7-DoF臂与2-DoF头部配双12-DoF XHand灵巧手构成56维全身耦合动作空间，人手25关键点经dex-retargeting映射关节角。", "metric_or_tradeoff": "手臂回放误差4.01-6.30 mm追平PICO+5追踪器，但XHand纯位置控制无力触觉反馈，主要失败为未捏紧掉落。", "source_url": "https://mp.weixin.qq.com/s/-Um55XmJhqfjgKWNYG1diQ"}]
---

<a id="digest-ab649be1995fda03"></a>
# DexRoam（CoRL 2026）拆解：无追踪器人类采集、三阶段显式对齐与 56 维全身 VLA 放大器边界

2026-11-23 · arXiv:2609.35761 · HKUST & BAAI (CoRL 2026) · 有来源缺口

[本地原件归档](../../../raw/ab649be1995fda03fe15f85d7f196ffd9a7c7be73d49069559ebd58d87267ee7) · 固定材料版本 `digest-material-ab649be1995fda03fe15f85d7f196ffd9a7c7be73d49069559ebd58d87267ee7@1` · [一手原站](https://arxiv.org/abs/2609.35761) · [触发线索（42号电波）](https://mp.weixin.qq.com/s/-Um55XmJhqfjgKWNYG1diQ)

> [!IMPORTANT]
> 用户关注点（TG）：这个也有趣

## 观点

- 观点：HKUST 与 BAAI 提出的 DexRoam 借消费级 Quest 3 + ZED Mini 无追踪器采集与三阶段显式对齐，将人类示范直接映射为 56 维全身连续动作块，使 GR00T N1.7 与 π0.5 在 5 项真机任务上平均成功率翻倍（29%→56%、32%→57%）并省去约一半遥操作预算；但其零样本成功率为 0%，本质是需 10–25 条真机轨迹激活的分布放大器。
- 定义：发表于 CoRL 2026（arXiv:2609.35761）的移动双臂灵巧操作学习系统，通过无外部动捕的人类第一视角数采与三段对齐，使标准 VLA 无需专用动作头即可人机联训。
- 背景与归属：一作周睿（Rui Zhou，HKUST/BAAI）等，韩斯睿与张尚杭共同通讯，获国自然、香港 RGC 等资助，代码以 MIT 开源；真机评测全数基于星尘智能 Astribot–XHand 单一平台与室内 5 项任务。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1. Overview of the DexRoam framework. DexRoam unlocks motion-level human data…](assets/auto_pdf_ab649be1_fig1.webp)
![原论文 p.4 · Fig. 2. DexRoam data collection system. (a) Follow-style teleoperation lets one opera…](assets/auto_pdf_ab649be1_fig2.webp)
![原论文 p.5 · Fig. 3. Explicit human-to-robot alignment in DexRoam. (a) Human motion is expressed i…](assets/auto_pdf_ab649be1_fig3.webp)
![原论文 p.6 · Fig. 4. Real-world mobile bimanual dexterous manipulation tasks. Rollouts of the five…](assets/auto_pdf_ab649be1_fig4.webp)
![原论文 p.7 · Fig. 6. Quantitative human–robot action distribution alignment. MMD and SWD between h…](assets/auto_pdf_ab649be1_fig6.webp)
![原论文 p.8 · Fig. 7. Main policy learning results. Success rate (SR, left) and task completion sco…](assets/auto_pdf_ab649be1_fig7.webp)
![原论文 p.9 · Fig. 8. Robot-data efficiency with human supervision. Success rate under robot demons…](assets/auto_pdf_ab649be1_fig8.webp)
![原论文 p.10 · Fig. 9. Generalization under distribution shift. Evaluation on Pick Chips Can under…](assets/auto_pdf_ab649be1_fig9.webp)
<!-- primary-visual-gallery:end -->

## 无追踪器采集与三阶段显式对齐机制

人类采集端仅用 Meta Quest 3（WebXR/Vuer 推流 6-DoF 头部、33 个人体关节与单手 25 关键点）加头戴 ZED Mini 双目相机（HD1080 30 fps 裁缩至双路 640×480 并以 20 Hz 回传头显对齐视野），以 0.2 秒双指捏合手势控录；真机侧则由单操作员穿戴 Quest 3S、VR 手柄与 MANUS Pro 手套（39 Hz）同步遥操作底盘、躯干、双 7-DoF 臂、2-DoF 头部与双 12-DoF XHand（离线重采样至 30 Hz）。在 3 任务 15 条轨迹真机回放中，无追踪器系统 15/15 零 IK 失败，误差（躯干 12.54 mm/1.84°、左臂 4.01 mm/0.55°、右臂 6.30 mm/0.92°）与 PICO + 5 身体追踪器方案同量级。

为保留底盘、躯干与双臂的连续耦合动作结构，DexRoam 执行三阶段显式对齐并统一转为 LeRobot v2.1 格式（53 维本体状态 → 56 维全身动作块）：

- 本体对齐（Embodiment Alignment）：建立骨盆地面投影动态根坐标系 `F_H` 映射底盘平面轨迹，胸部、头部（2-DoF yaw/pitch）与双腕转入 `F_H` 局部系，双手 25 关键点经 dex-retargeting 映至双 12-DoF XHand 关节。
- 动作语义对齐（Action-Semantic Alignment）：消除个体身高臂长差异，将胸与双腕转为连续相对变换 `ΔT_t^J`（3D 平移 + 6D 旋转），底盘转为相对位移 `(Δx_t, Δy_t, Δψ_t)`，头与灵巧手保留关节目标。
- 时间对齐（Temporal Alignment）：以归一化进度 `s ∈ [0, 1]` 将人类轨迹等距重采样至机器人平均回合长度（线性插值 + SLERP + 偏航解卷绕）。5 任务上完整对齐使人机 56 维分布 MMD 降 41.7%、SWD 降 31.1%，SPARC 平滑度达 -6.2196（优于遥操作 -7.0522），LDLJ 为 -20.5139。

策略接口与训练配置方面，所有示范按统一格式转换为 LeRobot v2.1 数据集：策略每步接收双目 640×480 RGB 图像、单帧 53 维本体状态（左臂 9 维、右臂 9 维、躯干 9 维、双 XHand 各 12 维、主动头部 2 维，不含底盘绝对位姿）与任务文本指令，直接预测 56 维全身连续动作块（叠加底盘 3 维 Δx/Δy/Δθ）。团队在 NVIDIA Isaac-GR00T N1.7-3B（冻结 VLM 主干、4 GPU 训 40,000 步、batch size 24、AdamW lr 1e-4）与 OpenPI π0.5（全参数微调、2 GPU 训 30,000 步、batch size 4、lr 2.5e-5）上系统对比了四种人机监督范式，验证了在最复杂长程任务 Push Chair & Close Laptop 上 Human Pretrain + Cotrain FT 分别较 Robot-only 提升 15 与 20 个百分点。

## 双 VLA 实测、消融与失效机制

| 训练范式 / 消融设定 | GR00T N1.7（5 任务均值） | π0.5（5 任务均值） | 泛化与关键边界 |
| --- | --- | --- | --- |
| Robot-only（50 条真机） | 29% | 32% | Pick Chips Can 换背景由 50% 跌至 20% |
| Human-Robot Cotrain | 46%（+17 pp） | 49%（+17 pp） | 指令改写相对降幅 24%；0 条真机成功率为 0% |
| Human Pretrain + Robot FT | 42%（+13 pp） | 49%（+17 pp） | 小样本微调易过拟合，削弱人类动作多样性 |
| Human Pretrain + Cotrain FT | 56%（+27 pp） | 57%（+25 pp） | 25 真机+50 人类追平 50 真机；换背景维持 55%，改写仅降 6% |
| 消融：去时间重采样 / 改绝对位姿 | 44.2%（降 24.1 pp）/ 0.00% | 未单独报告 | 绝对位姿自回归偏移归零，验证相对语义对齐必要性 |

附录 C 揭示两类主要失效：XHand 缺力/触觉反馈导致 Pick Chips Can 轻触即停、Pour Water 抓握偏滑与 Deliver Fruit 果篮倾覆；长程链条早期误差传播致 Throw Trash 越位或 Push Chair & Close Laptop 推椅未到位。

## 交叉核查与口径边界

本工作台核查确认 arXiv:2609.35761 指标与代码仓互证，但当前 Hugging Face 仅开源「推椅子合电脑」单任务 50 条样例（37,422 帧 / 227.3 GiB，20.7 分钟），其余 4 任务与全量人类示范未开放，且双足人形迁移与力控抓取失败占比未定量披露；本工作台推断，在触觉传感与全量开源补齐前，该路线更适于非接触高耦合移动操作的数据降本。

---

## 原文摘录与一手信源存证

> 在大会接收的论文中，香港科技大学、北京智源人工智能研究院、北京大学、北京航空航天大学和中国科学院自动化研究所联合公开了《DexRoam: Learning Mobile Bimanual Dexterous Manipulation from Egocentric Whole-Body Human Demonstrations》（《从第一视角人类全身示范中学习移动双臂灵巧操作》）。
> — 原文摘录，文字段落 1；证据 `digest-material-ab649be1995fda03fe15f85d7f196ffd9a7c7be73d49069559ebd58d87267ee7-excerpt-1@2`

> 在加入人类示范数据后，团队报告了两种视觉语言动作模型（Vision-Language-Action，VLA）的性能提升：GR00T N1.7 的平均任务成功率由 29% 提高至 56%，π0.5 则由 32% 提高至 57%。在另外一组专门比较真机数据用量的实验中，部分设置用一半的真机示范就达到了纯真机训练的水平。
> — 原文摘录，文字段落 2；证据 `digest-material-ab649be1995fda03fe15f85d7f196ffd9a7c7be73d49069559ebd58d87267ee7-excerpt-2@2`

一手材料：

- DexRoam: Learning Mobile Bimanual Dexterous Manipulation from Egocentric Whole-Body Human Demonstrations (arXiv:2609.35761) · HKUST, BAAI, Peking University, Beihang University & CASIA · [原站](https://arxiv.org/abs/2609.35761) · [主体档案：Beijing Academy of Artificial Intelligence (BAAI)](../entities/labs/Beijing%20Academy%20of%20Artificial%20Intelligence%20%28BAAI%29.md) / [主体档案：Hong Kong University of Science and Technology (HKUST)](../entities/labs/Hong%20Kong%20University%20of%20Science%20and%20Technology%20%28HKUST%29.md) / [主体档案：Rui Zhou](../entities/people/Rui%20Zhou.md) · [本地原件](../../../raw/48a0c15ce7242b9ddb9d6265144a498261dfba1c57c53a90fff3961a09ba39e0)
  材料版本 `digest-material-48a0c15ce7242b9ddb9d6265144a498261dfba1c57c53a90fff3961a09ba39e0@1`；获取方式 `http_full_text`。
  > Mobile bimanual dexterous manipulation requires continuous coordination of locomotion, whole-body motion, and finger-level dexterity within a single trajectory, creating a severe robot demonstration bottleneck. — 原文提取
  > DexRoam unlocks motion-level human data for mobile bimanual dexterous manipulation by transforming egocentric whole-body demonstrations into a continuous, coupled, robot-compatible action space. — 原文提取
- DexRoam Official Project Page · DexRoam Team (HKUST & BAAI) · [原站](https://dexroam.github.io/) · [主体档案：zhourui9813](../entities/people/zhourui9813.md) · [本地原件](../../../raw/658732fab1fe4410349eb4359992df4929bfb2f13ddbb03f28e9b37bc63580ba)
  材料版本 `digest-material-658732fab1fe4410349eb4359992df4929bfb2f13ddbb03f28e9b37bc63580ba@1`；获取方式 `http_full_text`。
  > DexRoam unlocks motion-level human data for mobile bimanual dexterous manipulation by transforming egocentric whole-body demonstrations into a continuous, coupled, robot-compatible action space. — 原文提取
  > Across five real-world tasks and two VLA backbones, aligned human demonstrations raise average success from 29% to 56% on GR00T N1.7 and from 32% to 57% on π0.5, while matching robot-only training with 50% fewer robot demonstrations. — 原文提取
- DexRoam: Human Motion Capture and Human-Robot Alignment Code · zhourui9813 (GitHub) · [原站](https://github.com/zhourui9813/DexRoam) · [主体档案：zhourui9813](../entities/people/zhourui9813.md) · [本地原件](../../../raw/b8b4bbdb2e2480c1b270e6e88b843d1a6777ec5e0e15b0f09bd7ab397f6cc75a)
  材料版本 `digest-material-b8b4bbdb2e2480c1b270e6e88b843d1a6777ec5e0e15b0f09bd7ab397f6cc75a@2`；获取方式 `http_full_text`。
  > DexRoam unlocks motion-level human data for mobile bimanual dexterous manipulation by transforming egocentric whole-body demonstrations into a continuous, coupled, robot-compatible action space. — 原文提取
  > This repository provides the motion-capture and human-to-robot alignment stages of DexRoam, covering synchronized egocentric stereo recording, whole-body and hand-motion capture, HDF5 inspection, Astribot whole-body alignment, XHand retargeting, and temporal resampling. — 原文提取
- DexRoam-Policy-Training: OpenPI π0.5 & GR00T N1.7 VLA Training Code · zhourui9813 (GitHub) · [原站](https://github.com/zhourui9813/DexRoam-Policy-Training) · [主体档案：zhourui9813](../entities/people/zhourui9813.md) · [本地原件](../../../raw/722581810ccfeb4ee36757b39a13a761b9f85a42d4cdcc83c513a716d62f5012)
  材料版本 `digest-material-722581810ccfeb4ee36757b39a13a761b9f85a42d4cdcc83c513a716d62f5012@1`；获取方式 `http_full_text`。
  > This repository contains the VLA training code for DexRoam: Learning Mobile Bimanual Dexterous Manipulation from Egocentric Whole-Body Human Demonstrations, built on the OpenPI π0.5 codebase from Physical Intelligence and the Isaac GR00T N1.7 codebase from NVIDIA. — 原文提取
  > For the human motion capture and human-to-robot alignment stages, please refer to the main DexRoam repository. — 原文提取
- DexRoam\_Realworld\_Data (Push Chair and Close Laptop 50-Episode Sample) · zhourui9813 (Hugging Face) · [原站](https://huggingface.co/datasets/zhourui9813/DexRoam_Realworld_Data) · [主体档案：zhourui9813](../entities/people/zhourui9813.md) · [本地原件](../../../raw/0786b946076f1d440d236d9ec3617448fcc5e19128d9a58a26aebfffbe107580)
  材料版本 `digest-material-0786b946076f1d440d236d9ec3617448fcc5e19128d9a58a26aebfffbe107580@1`；获取方式 `http_full_text`。
  > This repository contains real-robot demonstrations of an Astribot robot pushing a chair and then closing a laptop. — 原文提取
  > This release is an integration example rather than a benchmark or a complete training corpus. Results trained only on this subset should not be interpreted as representative of the full DexRoam system. — 原文提取

归属与范围：已穿透至 CoRL 2026 录用论文全文（arXiv:2609.35761v1 HTML 全文，2026-09-28 提交）、官方项目主页（dexroam.github.io）、双开源代码仓（zhourui9813/DexRoam 与 DexRoam-Policy-Training）、HuggingFace 数据集（DexRoam\_Realworld\_Data）及一作周睿（Rui Zhou）与通讯作者韩斯睿（Sirui Han）个人学术主页；同时结合库内 Ego4WAM、OmniTacTune/MimicTouch 与 Pixel-UMI 完成边界横比。42 号电波访谈文章退居触发线索，未公开的其余 4 项任务完整训练集与触觉故障比例留作规范缺口。

来源缺口：

- `not_disclosed`：Hugging Face 仓 zhourui9813/DexRoam\_Realworld\_Data 当前仅作为格式样例公开「推椅子合电脑」单任务 50 条真机 HDF5（约 20.7 分钟 / 227.3 GiB），其余 4 项真机任务及全部人类无追踪器示范原始库尚未开放下载。 [线索](https://huggingface.co/datasets/zhourui9813/DexRoam_Realworld_Data)
- `not_disclosed`：论文附录 C 定性指出「因缺少力觉/触觉反馈导致未抓紧掉落」为首要真机失败原因，但未定量统计各失败模式在全部测试失败样本中的占比，亦未验证跨任务人类示范正迁移或人形机器人本体迁移。 [线索](https://arxiv.org/abs/2609.35761)

[返回赛道总览](../赛道总览.md#digest-ab649be1995fda03) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
