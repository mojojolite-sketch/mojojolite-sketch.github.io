---
title: "EgoWild2Dex: Learning Dexterous Robotic Manipulation from In-the-Wild Human Experience (arXiv:2609.23755)"
type: blog_digest
sector: "具身智能"
source: "arXiv:2609.23755 · EgoWild2Dex"
published_at: "2026-09-28"
raw_sha256: "1a08b7db54608532a05cdb9bd16c0b77cdb0d252520180a0a50ebcf96c5c1028"
material_version: "digest-material-1a08b7db54608532a05cdb9bd16c0b77cdb0d252520180a0a50ebcf96c5c1028@1"
origin_url: "https://arxiv.org/abs/2609.23755"
trigger_source: "arXiv · HKU / Kinetix AI (Ping Luo Lab)"
trigger_url: "https://arxiv.org/abs/2609.23755"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "数据采集与数据基建"
secondary_topics: ["模型与策略架构"]
topic_confidence: 0.6121
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "data_acquisition", "pattern_id": "human_egocentric_video", "system": "EgoWild & EgoWild2Dex Three-Stage Pipeline", "entity": "HKU MMLab & Kinetix AI", "mechanism": "结合538.9小时高杂乱野外第一视角语料EgoWild预迁移、每任务1000条头戴+1000条动捕手套协同训练及100条真机精调+10条DAgger纠错。", "metric_or_tradeoff": "双臂灵巧长程任务平均成功率达96.7%(Open-Box 90%), 但实测仍依赖每任务千条级头戴与手套对齐数据。", "source_url": "https://arxiv.org/abs/2609.23755"}, {"layer_id": "training_infra_deploy", "pattern_id": "edge_onboard_inference", "system": "GeoFormer", "entity": "HKU MMLab & Kinetix AI", "mechanism": "采用端到端可微几何变换器GeoFormer取代传统点云三维重投影与图像补全管线，实现人类第一视角流与机器人固定/腕部相机视角对齐。", "metric_or_tradeoff": "推理延迟从162.58 ms降95.4%至7.43 ms(P95 12.97 ms), 训练算力从45.16降至2.06 GPU小时/百万步, Open-Box成功率从80%升至90%。", "source_url": "https://arxiv.org/abs/2609.23755"}, {"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "EgoWild2Dex Dual-Arm Benchmark", "entity": "HKU MMLab & Kinetix AI", "mechanism": "在双6自由度AgileX Piper臂+BrainCo Revo2灵巧手真机上评测Open-Box/Glue-Figure/Ice-Water及未见包装与新物体零样本迁移。", "metric_or_tradeoff": "未见同类包装平均70.0%, 新物体零样本33.3%; 受限于腕部视角无法推理视野盲区外物体, 且未在20+ DoF全驱手及高频力控任务验证。", "source_url": "https://arxiv.org/abs/2609.23755"}]
---

<a id="digest-1a08b7db54608532"></a>
# EgoWild2Dex: Learning Dexterous Robotic Manipulation from In-the-Wild Human Experience (arXiv:2609.23755)

2026-09-28 · arXiv:2609.23755 · EgoWild2Dex · 有来源缺口

[本地原件归档](../../../raw/1a08b7db54608532a05cdb9bd16c0b77cdb0d252520180a0a50ebcf96c5c1028) · 固定材料版本 `digest-material-1a08b7db54608532a05cdb9bd16c0b77cdb0d252520180a0a50ebcf96c5c1028@1` · [一手原站](https://arxiv.org/abs/2609.23755)

## 观点
- 观点：HKU 与 Kinetix AI 提出 EgoWild2Dex，借野外第一视角语料与轻量单应性视角对齐，使双臂多指灵巧手在单任务不足 1 小时真机示教下达 96.7% 平均成功率；但「不足 1 小时」仅统计真机遥操时长，未计入任务专属第一视角与手套采集工时，且纯人类数据仍无法零真机示教完成长程控制。
- 定义：面向双臂灵巧手 VLA 策略的三阶段训练框架，核心包含 538.9 小时 EgoWild 语料与可微单应性变换器 GeoFormer。
- 背景与归属：arXiv 预印本 `arXiv:2609.23755`（2026-09-28），HKU（Ping Luo 课题组、Kunyang Lin）联合 Kinetix AI 发布，同步开源数据集与模型。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Fig. 1. We introduce EGOWILD2DEX, a framework for learning dexterous robot manipulati…](assets/auto_pdf_1a08b7db_fig1.webp)
![原论文 p.3 · Fig. 2. Overview of EGOWILD2DEX. (a-1) Human-to-Robot learning builds broad manipulat…](assets/auto_pdf_1a08b7db_fig2.webp)
![原论文 p.3 · Fig. 3. Geometric Transformer (GEOFORMER). (a) Alignment path: GEOFORMER predicts a r…](assets/auto_pdf_1a08b7db_fig3.webp)
![原论文 p.6 · Fig. 4. Human-to-Robot learning and human-data scaling. (a) Evaluation loss across ac…](assets/auto_pdf_1a08b7db_fig4.webp)
![原论文 p.6 · Fig. 5. Distributional alignment between retargeted ego-human and real- robot actions…](assets/auto_pdf_1a08b7db_fig5.webp)
<!-- primary-visual-gallery:end -->

## 野外语料 EgoWild 与动作空间对齐

- 语料规模与复杂度：覆盖家庭、工厂、药店、超市、驿站与办公室等真实非脚本场景，累计 538.9 小时（58.2M 帧，30 Hz）、179,049 个片段、125,961 条任务描述、1,282 类物体与 273 个动作词元。平均每帧含 34.78 个前景实例（EgoDex 4.51、EgoVerse 22.73），头部旋转角速度 15.93°/s（EgoDex 4.19°/s、EgoVerse 4.62°/s）。
- 采集与标注精度：采用 PICO 4 Ultra Enterprise 头显配辅助手部追踪器，指尖中位绝对误差由 4.21 cm 降至 0.66 cm；时间切分误差率 1.7%（过切分 1.6%），Qwen3.8-Flash 自动动作标注准确率 97.7%。
- 统一动作空间：裸手视频、mHandPro 数据手套示教与真机遥操经初始姿态标定后，由双臂 IK 与手指重定向映射至统一原生动作空间，10,000 帧 PCA 支撑集 IoU 达 0.73，四肢体幅值核密度重叠均值 0.79。

## GeoFormer 轻量对齐与三阶段训练

GeoFormer（240×320 分辨率）放弃重型三维重建与图像修复（如 MoGe+LaMa 的 Project+Inpaint），在无配对图像下用 5 步级联预测器估计 8 维无迹矩阵单应性参数，经 Wasserstein 判别器对抗训练生成变换，推理时取逆矩阵把第一视角画面对齐至固定顶视相机。处理 100 万帧耗时由 45.16 GPU 小时降至 2.06 GPU 小时（省 95.4%，单帧延迟 162.58 ms -> 7.43 ms，提速 21.9×），PSNR 升 1.0536 dB 至 13.8749，LPIPS 降 11.46% 至 0.6327。

三阶段训练共用 VLM 骨干与流匹配动作专家（30 Hz 控制双臂 AgileX Piper 6-DoF 与 BrainCo Revo2 6 通道灵巧手，配 3 台 RealSense D435）：第一阶段用 538.9 小时 EgoWild 建双手先验；第二阶段冻结 GeoFormer 混训任务第一视角、手套示教与极少真机数据（总长仅为第一阶段 1.6%）；第三阶段引入真机专家与 DAgger 恢复轨迹（占第一阶段 0.1%），配 Anchored Delta-Cmd 防指令跳变。

## 长程实验对照与口径边界

| 评估维度 | 对比对象 / 任务 | 量化结果 | 约束与边界 |
| --- | --- | --- | --- |
| 公开 VLA 直接微调（每任务 100 条示教） | π0 / π0.5 / GR00T-N1.7 对 EgoWild2Dex | 三任务均分：3.3% / 6.7% / 0.0% 对 96.7%（均分 9.8/10） | 增加步数仍难克服长程误差累积 |
| 三项长程双臂任务 | Open-Box / Glue-Figure / Ice-Water | 90.0% / 100.0% / 100.0% | 依赖任务专属第一视角与手套数据冷启动 |
| 跨物体与跨本体迁移 | 已见/未见物体；换装 Tianji Marvin Pro | 已见 70.0%（8.1）/ 未见 33.3%（7.0）/ 跨臂型 60.0%（9.2） | 跨本体保持同款 Revo2 手与相机布局 |
| 物理边界 | 剧烈转头与 22 DoF 高自由度手 | 目标出画时 GeoFormer 无法补全；未在 22 DoF 商业手上验证 | 极端视角下仍存失效 |

- 本工作台核查：表 I 100 条示教结合 30 Hz 采样推算每条轨迹均值短于 36 秒；「不足 1 小时」仅统计真机遥操时长，未计入第二阶段额外的第一视角与手套采集工时。尽管 EgoWild 片段数少于 EgoDex（314,834 条），其第一阶段验证损失更低，印证多场景多样性优先于实验室重复堆量。
- 本工作台推断：其关键增量在于把「视角几何对齐」与「同构相机手套示教」模块化拆解，降低了灵巧手接触微调的样本门槛。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 arXiv:2609.23755（HKU & Kinetix AI，Kunyang Lin、Ping Luo 等）：提出大规模野外第一视角人类操作数据集 EgoWild（538.9 小时）及可微几何变换器 GeoFormer，直接将无约束野外人类手部动作经验迁移至双臂多指灵巧手机器人策略，摆脱对洁净实验室遥操作的单一依赖。
> — 原文摘录，文字段落 1；证据 `digest-material-1a08b7db54608532a05cdb9bd16c0b77cdb0d252520180a0a50ebcf96c5c1028-excerpt-1@1`

一手材料：

- EgoWild2Dex: Learning Dexterous Robotic Manipulation from In-the-Wild Human Experience (arXiv:2609.23755) · arXiv · HKU / Kinetix AI (Ping Luo Lab) · [原站](https://arxiv.org/abs/2609.23755) · [主体档案：HKU MMLab](../entities/labs/HKU%20MMLab.md) / [主体档案：Kunyang Lin](../entities/people/Kunyang%20Lin.md) / [主体档案：Ping Luo](../entities/people/Ping%20Luo.md) · [本地原件](../../../raw/15fe7188bc75491b47624b55f6bc9238b7f0ed3f42058a3cdfb92f5fa0717c50)
  材料版本 `digest-material-15fe7188bc75491b47624b55f6bc9238b7f0ed3f42058a3cdfb92f5fa0717c50@1`；获取方式 `arxiv_pdf`。
  > Grip glue gun, glue shelf center, place figure on spot. — PDF p.1
  > Scoop ice, place cup on dispenser, press button. — PDF p.1

归属与范围：已用 arXiv:2609.23755v1 完整 PDF 替换原摘要占位存档，核实 EgoWild (538.9 小时 / 34.78 实例每帧)、GeoFormer (7.43ms / 降本 95.4%) 及 96.7% 双臂灵巧成功率背后包含每任务 1,000 条头戴与 1,000 条手套协同数据的真实成本构成。

来源缺口：

- `pending_verification`：实机验证仅使用 6-DoF BrainCo Revo2 灵巧手与 AgileX Piper，向 20+ DoF 商业全驱五指手及闭环力控高频任务迁移的效果尚未验证 [线索](https://arxiv.org/abs/2609.23755)

[返回赛道总览](../赛道总览.md#digest-1a08b7db54608532) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
