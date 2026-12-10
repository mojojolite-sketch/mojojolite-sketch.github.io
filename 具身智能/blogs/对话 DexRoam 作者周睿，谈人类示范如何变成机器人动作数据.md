---
title: "对话 DexRoam 作者周睿，谈人类示范如何变成机器人动作数据"
type: blog_digest
sector: "具身智能"
source: "arXiv:2609.35761 · HKUST & BAAI (CoRL 2026)"
published_at: "2026-11-23"
raw_sha256: "ab649be1995fda03fe15f85d7f196ffd9a7c7be73d49069559ebd58d87267ee7"
material_version: "digest-material-ab649be1995fda03fe15f85d7f196ffd9a7c7be73d49069559ebd58d87267ee7@1"
origin_url: "https://arxiv.org/abs/2609.35761"
trigger_source: "42号电波"
trigger_url: "https://mp.weixin.qq.com/s/-Um55XmJhqfjgKWNYG1diQ"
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
# 对话 DexRoam 作者周睿，谈人类示范如何变成机器人动作数据

2026-11-23 · arXiv:2609.35761 · HKUST & BAAI (CoRL 2026) · 有来源缺口

[本地原件归档](../../../raw/ab649be1995fda03fe15f85d7f196ffd9a7c7be73d49069559ebd58d87267ee7) · 固定材料版本 `digest-material-ab649be1995fda03fe15f85d7f196ffd9a7c7be73d49069559ebd58d87267ee7@1` · [一手原站](https://arxiv.org/abs/2609.35761) · [触发线索（42号电波）](https://mp.weixin.qq.com/s/-Um55XmJhqfjgKWNYG1diQ)

> [!IMPORTANT]
> 用户关注点（TG）：这个也有趣

## 针对性追查与回应

### 核心定义、背景归属与实证边界

- ==DexRoam 是什么（核心定义）==：由香港科技大学（HKUST）与北京智源研究院（BAAI）等机构提出（[arXiv:2609.35761](https://arxiv.org/abs/2609.35761)，CoRL 2026）的移动双臂灵巧操作学习系统，通过无外部追踪器的第一视角人类数采与三阶段显式对齐，将人类示范直接映射为 56 维全身机器人动作块，使标准 VLA 无需专用动作头即可人机联训。
- 背景与归属：研究出自 HKUST 与 BAAI 团队（一作周睿等，韩斯睿与张尚杭共同通讯，获国家自然科学基金等科研项目资助，无商业硬件赞助披露；代码以 MIT 协议开源于 [DexRoam 采集仓](https://github.com/zhourui9813/DexRoam) 与 [策略训练仓](https://github.com/zhourui9813/DexRoam-Policy-Training)）。口径与利益披露：真机实验全数基于星尘智能 Astribot–XHand 单一平台与室内 5 项任务。
- 核心实证与边界：在 Astribot–XHand 上对齐人类示范使 `GR00T N1.7` 平均成功率从 29% 升至 56%、`π0.5` 从 32% 升至 57%；配 50 条人类示范时仅需 25 条真机示范即可追平 50 条纯真机基线。实证边界：（1）0 条真机示范时成功率为 0%，至少需约 10 条真机示范；（2）XHand 缺力/触觉反馈导致滑落为主因（失败占比未定量披露）；（3）当前开源数据仅含「推椅子合电脑」单任务 50 条样例（37,422 帧 / 227.3 GiB），其余 4 任务及全量人类示范未开放下载，双足人形迁移未验证。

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

### 一、核心机制与关键数据

- 完整作者与资助归属备考（`arXiv:2609.35761` / [项目主页](https://dexroam.github.io/)）：共同第一作者为周睿（Rui Zhou，HKUST / BAAI）、Yibo Yuan（北京航空航天大学 / BAAI）与 Junkai Zhao（BAAI），合作作者来自北京大学计算机学院多媒体信息处理全国重点实验室（Fangyuan Zhao、张尚杭 Shanghang Zhang）、中国科学院自动化研究所 CASIA（Xiaoguang Zhao）及 HKUST（韩斯睿 Sirui Han），获国家自然科学基金（T2600237、62476011）、香港 RGC ECS（26601126）、HKUST-DXM（DXM25EG01）及北京市自然科学基金（L252060）资助；Sample 数据仓见 [Hugging Face](https://huggingface.co/datasets/zhourui9813/DexRoam_Realworld_Data)（20.7 分钟样本）。

1. 无追踪器第一视角全身采集与单人遥操作双轨系统

- 人类无追踪器采集（Tracker-free Egocentric Capture）：依据 [arXiv:2609.35761](https://arxiv.org/abs/2609.35761) Sec. III-A3 与 [DexRoam 采集仓](https://github.com/zhourui9813/DexRoam)，采集端仅由消费级 Meta Quest 3 头显与头戴式 ZED Mini 双目相机组成，不依赖外部动捕相机、环境标志物或全身穿戴式追踪器。Meta Quest 3 通过 WebXR 与 Vuer 推流（经 ADB 转发 8012 端口至 Linux 主机）实时输出 6-DoF 头部姿态、33 个人体全身关节点与单手 25 个手部关键点；ZED Mini 以 HD1080 模式在 30 fps 下采集 3840×1080 拼接双目 RGB（预处理中心裁剪至 1280×720 并缩放到双路 640×480），同时以约 20 Hz 实时回传至头显内部屏幕，使示范者的第一视角观察与策略推理视野严格一致。采集状态通过双手指捏合约 0.2 秒的纯手势完成（左食指+拇指延后 1 秒开录、左中指+拇指停止、右中指+拇指丢弃、右无名指+拇指保存）。
- 机器人单操作员全身遥操作（Follow-style Teleoperation）：依据 Sec. III-A2 与附录 A1，Astribot–XHand 真机示范采用单操作员全身遥操作，通过 Meta Quest 3S 采集上身姿态、VR 手柄提供双腕指令、MANUS Pro 手套捕捉手部动作（约 39 Hz），同步控制全向移动底盘、躯干、双 7-DoF 机械臂、2-DoF 主动头部与双 12-DoF XHand 灵巧手，配合手势录制管理省去额外的底盘导航副操作员；头部双目 RGB（约 30 Hz）、机器人关节状态（约 250 Hz）与灵巧手反馈在离线阶段以视觉时间戳重采样对齐至 30 Hz。
- 无追踪器保真度对比（Table I、II、IV）：在 Pick Chips Can、Pour Water 与 Throw Trash 三项任务共 15 条轨迹的真机直接回放测试中，DexRoam 无追踪器系统实现 15/15 全部完成回放且零 IK 失败；对比 PICO 头显加 5 个身体运动追踪器的方案，无追踪器系统平均位置/旋转误差为躯干 12.54 mm / 1.84°（有追踪器 13.16 mm / 2.06°）、左臂 4.01 mm / 0.55°（有追踪器 4.12 mm / 0.57°）、右臂 6.30 mm / 0.92°（有追踪器 5.63 mm / 0.81°）、头部旋转 1.37°（有追踪器 1.23°），在省去全身穿戴追踪器的同时维持同一量级的运动学复现精度。

2. 三阶段显式人机对齐（保留连续耦合全身动作结构）

针对移动双臂灵巧操作中「离散化原语或分阶段导航-操作拆解会破坏手臂、躯干与底盘连续协同」的痛点，DexRoam 通过三阶段显式变换将人类示范完整保留在连续、耦合的统一动作空间中（Sec. III-B）：

- 本体对齐（Embodiment Alignment）：构造随时间演化的骨盆中心地面投影根坐标系 F_H（原点为骨盆正交投影到地平面，垂直轴 z_H 指向重力反方向，前向轴 x_t 为骨盆局部前向的水平投影）。人类根坐标系轨迹直接映射至机器人移动底盘平面轨迹，胸部、头部（受机器人机械自由度限制提取 yaw 与 pitch 构成 2-DoF 指令）及左右腕部姿态均转换到 F_H 局部表达；人类双手 25 关键点则经 dex-retargeting 映射到双 12-DoF XHand 关节空间。
- 动作语义对齐（Action-Semantic Alignment）：由于绝对姿态仍会编码示范者身高、肩宽、臂长与初始站姿等个体配置，系统将上身组件 J ∈ {chest, l-wrist, r-wrist} 改写为局部帧下的连续相对变换 ΔT_t^J = (T_{J,t}^H)^(-1) T_{J,t+1}^H（以 3D 平移加 6D 连续旋转表达），将移动底盘改写为连续根帧间的平面相对位移 (Δx_t, Δy_t, Δψ_t)，而 2-DoF 头部与双 12-DoF 灵巧手直接保留机器人关节空间目标指令。
- 时间对齐（Temporal Alignment）：以归一化任务进度 s ∈ [0, 1] 替代物理绝对时间，将长度为 N_h 的人类轨迹等距重采样为目标任务机器人示范平均回合长度 N̄_r 个路径点（位置采用线性插值、旋转采用 SLERP，底盘偏航角在插值前先做解卷绕以避免 ±π 跳变，双目图像与离散信号采用最近邻匹配），确保每步策略前向对应一致的任务进度推进。
- 分布收敛与平滑度验证（Fig. 5–6, Table V）：在全部 5 项任务上，三阶段完整对齐使人类与机器人 56 维动作分布之间的平均最大均值差异（MMD）下降 41.7%、平均切片 Wasserstein 距离（SWD）下降 31.1%；经时间重采样后的人类轨迹在平均谱弧长（SPARC）平滑度上达到 -6.2196（优于遥操作机器人的 -7.0522），平均对数无量纲急动度（LDLJ）为 -20.5139（与遥操作机器人的 -20.3172 处于同一区间），证明映射未引入额外运动抖动。

3. 统一 53D/56D 接口、双 VLA 策略训练与消融结论

- 统一观测与动作接口（Appendix D, [训练代码仓](https://github.com/zhourui9813/DexRoam-Policy-Training)）：策略在每步接收双目 640×480 RGB 图像、单帧 53 维本体状态（左臂 9 维 + 右臂 9 维 + 躯干 9 维 + 左 XHand 12 维 + 右 XHand 12 维 + 主动头部 2 维，不含底盘绝对位姿）与任务文本指令，直接预测 56 维全身连续动作块（左 XHand 12 维 + 右 XHand 12 维 + 左臂 9 维 + 右臂 9 维 + 躯干 9 维 + 主动头部 2 维 + 移动底盘 3 维 Δx/Δy/Δθ）。所有示范按统一格式转换为 LeRobot v2.1 数据集。
- 双 VLA 主干与三种人类监督范式（Table VIII–IX, Sec. IV-C）：团队在 NVIDIA Isaac-GR00T N1.7-3B（冻结 VLM 视觉与语言主干，训练投影器与扩散动作解码器；4 GPU、40,000 步、全局 batch size 24、AdamW lr 1e-4）与 OpenPI π0.5（随机初始化 56 维动作输入输出投影后全参数微调；2 GPU、30,000 步、全局 batch size 4、AdamW lr 2.5e-5）上对比了 4 种设定。相比 Robot-only 基线，Human-Robot Cotrain、Human Pretrain + Robot FT 与 Human Pretrain + Cotrain FT 在 GR00T N1.7 上分别带来 +17、+13 与 +27 个百分点的平均成功率增益（最高从 29% 升至 56%），在 π0.5 上分别带来 +17、+17 与 +25 个百分点的增益（最高从 32% 升至 57%）。其中 Human Pretrain + Cotrain FT 在所有任务×主干组合中均为最优或并列最优，在最复杂的长程协同任务 Push Chair & Close Laptop 上分别比 Robot-only 提高 15 与 20 个百分点。
- 关键消融与泛化表现（Table III, Fig. 9）：在 Pick Chips Can 与 Throw Trash 上，若去掉动作语义对齐改用绝对位姿动作，两种任务在全部 3 种训练范式下成功率均跌至 0.00（自回归预测误差快速放大使机器人偏离训练分布而无法恢复）；若去掉时间对齐重采样，6 组实验设置的平均成功率从 68.3% 降至 44.2%（下跌 24.1 个百分点）。在 Pick Chips Can 的分布偏移测试中，当场景背景改变时 Robot-only 成功率从 50% 降至 20%，而 Human Pretrain + Cotrain FT 仅从 90% 降至 55%；当替换为未见指令表述时，持续混入人类数据的 Cotrain 与 Human Pretrain + Cotrain FT 相对下降幅度仅为 24% 与 6%。
- 失效机制拆解（Appendix C）：5 项任务的主要失败模式集中于两类硬件与时序瓶颈——XHand 缺少力觉与触觉反馈导致 Pick Chips Can 轻触即停未抓紧、Pour Water 抓握偏滑或预碰杯体以及 Deliver Fruit 搬运果篮时双手中途滑移倾覆；移动-操作长程链条中的早期误差传播，如 Throw Trash 底盘越过最佳投放位置、Push Chair & Close Laptop 推椅未到位导致机械臂后续够不到笔记本盖。

### 横向对比

以下基于 [arXiv:2609.35761](https://arxiv.org/abs/2609.35761) 实测数据汇总 DexRoam 在不同训练范式与消融设定下的真机表现：

| 实验维度 / 方案 | GR00T N1.7 平均 SR（5 任务） | π0.5 平均 SR（5 任务） | 关键消融或数据效率表现 | 适用条件与实证边界 |
| --- | --- | --- | --- | --- |
| Robot-only（50 条机器人示范） | 29% | 32% | Pick Chips Can 换背景后从 50% 跌至 20% | 高依赖真机遥操作规模，动作模式受限（如仅正面抓取） |
| Human-Robot Cotrain | 46%（+17 pp） | 49%（+17 pp） | 随机器人预算增加呈稳定上升；指令改写相对降幅 24% | 需维持人机采样配比，零机器人示范（0 条）下成功率为 0% |
| Human Pretrain + Robot FT | 42%（+13 pp） | 49%（+17 pp） | 微调阶段容易对小样本机器人数据过拟合，扩展稳定性弱于混训 | 在少量机器人预算切换时易削弱预训练期引入的人类动作多样性 |
| Human Pretrain + Cotrain FT | 56%（+27 pp） | 57%（+25 pp） | 25 条机器人+50 条人类数据即可追平/超过 50 条 Robot-only；换背景维持 55% | 全部任务×主干组合中表现最优或并列最优，需完整三段对齐 |
| 消融：去除时间重采样（w/o Temporal） | 44.2%（Pick Chips Can 与 Throw Trash 6 组均值） | 未单独报告 | 相比完整对齐（68.3%）下降 24.1 个百分点 | 人机执行节奏差异导致同等任务进度对应不一致的未来动作块 |
| 消融：改用绝对位姿（Absolute Action） | 0.00%（全部 3 种范式归零） | 未单独报告 | 自回归预测偏差逐步将本体带离训练分布导致任务彻底失效 | 验证动作语义对齐为跨体型人机统一策略训练的必要前提 |

### 核心观点

- ==观点==：本工作台推断，DexRoam 的核心工程价值在于证明了「消费级 VR + 双目相机无追踪器采集」配合「局部相对动作 + 任务进度时间重采样」的三段显式对齐，能够以极低穿戴成本将移动双臂灵巧操作所需的机器人遥操作数据压缩约一半，且保持连续耦合的 56 维全身动作空间直接喂给主流 VLA 主干；但该范式的现实上限同样清晰——人类示范本质上是需要至少 10 至 25 条真机轨迹才能被激活的「动作分布放大器」（纯人类数据零样本成功率为 0%），且在缺乏灵巧手触觉/力控反馈与全量人类原始库开源验证的前提下，接触密集型抓取鲁棒性与跨任务/跨人形迁移仍待后续实证补齐。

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
