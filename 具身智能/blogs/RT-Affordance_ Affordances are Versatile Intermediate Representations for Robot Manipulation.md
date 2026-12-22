---
title: "RT-Affordance: Affordances are Versatile Intermediate Representations for Robot Manipulation"
type: blog_digest
sector: "具身智能"
source: "arXiv / Google DeepMind & UT Austin"
published_at: "2024-11-05"
raw_sha256: "f41c842636245810b4a9397f82d1d8f9a4dcaa644bc9cc2e01966c63fc56c18a"
material_version: "digest-material-f41c842636245810b4a9397f82d1d8f9a4dcaa644bc9cc2e01966c63fc56c18a@1"
origin_url: "https://arxiv.org/abs/2411.02704v1"
trigger_source: "Ted Xiao"
trigger_url: "https://arxiv.org/abs/2411.02704v1"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.9788
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "vla_autoregressive", "system": "RT-Affordance (RT-A)", "entity": "Google DeepMind / UT Austin", "mechanism": "双阶段分层 VLA（均基于 1B 参数 PaLM-E 2）：先由可供性生成器预测关键步末端位姿像素投影，再以彩色机械爪轮廓叠加图像与语言指令共同条件化底层策略输出动作。", "metric_or_tradeoff": "真机未见抓取与操作任务综合成功率 69%（对比 RT-2 仅 15%）；依赖相机内外参进行 3D-to-2D 投影，无法泛化至全新运动技能。", "source_url": "https://arxiv.org/abs/2411.02704v1"}, {"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "RT-Affordance OOD & Unseen Evaluation", "entity": "Google DeepMind", "mechanism": "在 RT-1 操作臂（单头部相机、笛卡尔末端控制）评测 5 类未见复杂物体抓取与 6 项未见放置/铰接任务，并对视角、背景与实例 OOD 进行离线人工审计。", "metric_or_tradeoff": "抓取 68%（Oracle 76%）、扩展操作 70%（RT-2 为 3%）；OOD 离线成功率较分布内 77% 降幅均在 10 个百分点内，去增强图跌至 24%。", "source_url": "https://arxiv.org/abs/2411.02704v1"}]
---

<a id="digest-f41c842636245810"></a>
# RT-Affordance: Affordances are Versatile Intermediate Representations for Robot Manipulation

2024-11-05 · arXiv / Google DeepMind & UT Austin · 有来源缺口

[本地原件归档](../../../raw/f41c842636245810b4a9397f82d1d8f9a4dcaa644bc9cc2e01966c63fc56c18a) · 固定材料版本 `digest-material-f41c842636245810b4a9397f82d1d8f9a4dcaa644bc9cc2e01966c63fc56c18a@1` · [一手原站](https://arxiv.org/abs/2411.02704v1)

## 观点
- 观点：==RT-Affordance用末端关键位姿像素投影作VLA中间层，未见操作达69%，超RT-2逾50个百分点==；依赖标定。
- 定义：RT-Affordance（RT-A）是以末端关键位姿作通用中间表征的分层操作框架。
- 背景与归属：UT Austin与Google DeepMind（Soroush Nasiriany等）发于ICRA 2025。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Fig. 1: Bridging robot and internet data via affordances. Prior work has shown the ut…](assets/auto_pdf_f41c8426_fig1.webp)
![原论文 p.2 · Fig. 2: Comparison of policy interfaces. Conditioning on language is intuitive, yet l…](assets/auto_pdf_f41c8426_fig2.webp)
![原论文 p.3 · Fig. 3: Model overview. Our hierarchical model first predicts the affordance plan giv…](assets/auto_pdf_f41c8426_fig3.webp)
![原论文 p.5 · Fig. 4: Evaluation of the affordance prediction model on out of distribution scenario…](assets/auto_pdf_f41c8426_fig4.webp)
![原论文 p.6 · Fig. 5: Robustness to out of distribution factors We show examples of successful and…](assets/auto_pdf_f41c8426_fig5.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照
端到端视觉-语言-动作（VLA）策略在接口选择上面临两难：纯语言基线（如RT-2，1B PaLM-E 2）缺乏空间几何约束，面对簸箕手柄或锅耳等精细部位抓握经常抓空（扩展操作成功率仅3%）；而目标图像基线（如24B参数的GC-RT-2）维度过高、测试期构造繁琐且易因末端旋转不足失败（复杂物体抓取仅24%）。关键点方法虽标出接触点，却丢弃了夹爪三维旋转姿态。

- 分层切入点：Soroush Nasiriany（Nasiriany）与Laura Smith、Dorsa Sadigh面向Robot Manipulation（机器人操作），将末端关键位姿定义为Versatile（通用多变）中间Representations（表征）——即可供性计划。
- 投影推理闭环：系统先按夹爪开合阈值自动抽关键帧，再由1B PaLM-E 2预测4个末端特征点，经已知相机内外参投影为2D彩色轮廓喂给底层1B策略（无标定时退化为文本Token）。
- 数据飞轮与代价转换：融合RT-1/MOO既有轨迹、RT-2大规模网络VQA/检测数据及仅耗时3小时标注的750张桌面静态增广图（零新增遥操作），以极低标注成本撬动跨物体泛化，但代价是强依赖相机标定与底层既有运动原语。

## 真机实测、OOD 鲁棒性与消融验证
在RT-1单臂头部相机平台上，未见复杂物体抓取（5类×5次）RT-A达68%（人工Oracle 76%、RT-2 28%、GC-RT-2 24%），其中簸箕、水壶、纸盒与耳机均4/5，仅锅具因冻结或抬升不足得1/5；6项未见放置与铰接操作（各5次）RT-A达70%（21/30），碾压RT-2的3%（1/30）。

- 语言指令缺几何约束且遥操作采集昂贵 → 叠加大规模网络空间先验与3小时750张静态可供性增广 → ==未见抓取与扩展操作均值由15%升至69%，OOD退化控在10个百分点内==（失效边界：删增广图均值从77%跌至24%，删网络数据暴跌至11%）。
- 离线OOD审计（数百张测试图）：分布内77%，视角偏移维持约77%，新背景微降至74%，新物体实例仍在67%以上，证实像素级可供性轮廓具备强空间迁移性。

## 交叉核查与口径边界
- 本工作台核查确认，Table I/II每项真机仅测5次样本偏小（锅具单次失误即波动20%），且缺闭环重规划延迟数据；arXiv原页（DOI 10.48550/arXiv.2411.02704，含PDF、TeX与BibTeX）未开放权重。
- 生态检索核验：核查Papers引文与代码Toggle（含Connected Papers、Litmaps文献图谱、CORE、Influence Flower影响力花瓣、Explorer智能引文、DagsHub、Huggingface Spaces、ScienceCast与Replicate，及生态Features），确认代码尚未开源。
- 本工作台推断，面对无标定移动底盘或训练分布外全新技能，静态关键帧可供性仍须结合视频世界模型或力触觉闭环补足中段控制。

---

## 原文摘录与一手信源存证

> We propose conditioning policies on affordances, which capture the pose of the robot at key stages of the task.
> — 原文摘录，文字段落 1；证据 `digest-material-f41c842636245810b4a9397f82d1d8f9a4dcaa644bc9cc2e01966c63fc56c18a-excerpt-1@2`

> Our method, RT-Affordance, is a hierarchical model that first proposes an affordance plan given the task language, and then conditions the policy on this affordance plan to perform manipulation.
> — 原文摘录，文字段落 2；证据 `digest-material-f41c842636245810b4a9397f82d1d8f9a4dcaa644bc9cc2e01966c63fc56c18a-excerpt-2@2`

一手材料：

- RT-Affordance: Affordances are Versatile Intermediate Representations for Robot Manipulation · Ted Xiao · [原站](https://arxiv.org/abs/2411.02704v1) · [主体档案：Google DeepMind](../entities/labs/Google%20DeepMind.md) / [主体档案：UT Austin Robot Perception and Learning Lab](../entities/labs/UT%20Austin%20Robot%20Perception%20and%20Learning%20Lab.md) · [本地原件](../../../raw/f41c842636245810b4a9397f82d1d8f9a4dcaa644bc9cc2e01966c63fc56c18a)
  材料版本 `digest-material-f41c842636245810b4a9397f82d1d8f9a4dcaa644bc9cc2e01966c63fc56c18a@1`；获取方式 `tg_approved_full_text`。
  > We propose conditioning policies on affordances, which capture the pose of the robot at key stages of the task. — 原文提取
  > Our method, RT-Affordance, is a hierarchical model that first proposes an affordance plan given the task language, and then conditions the policy on this affordance plan to perform manipulation. — 原文提取
- RT-Affordance Project Page · Soroush Nasiriany (Google DeepMind / UT Austin) · [原站](https://snasiriany.me/rt-affordance) · [主体档案：Soroush Nasiriany](../entities/people/Soroush%20Nasiriany.md) · [本地原件](../../../raw/da935efa603f5936dad4b1eaf915c43a96977fb733c7701055eca15028b8b0b5)
  材料版本 `digest-material-da935efa603f5936dad4b1eaf915c43a96977fb733c7701055eca15028b8b0b5@1`；获取方式 `http_full_text`。
  > We explore how intermediate policy representations can facilitate generalization by providing guidance on how to perform manipulation tasks. — 原文提取
  > Conditioning on language is intuitive, yet language typically does not provide enough guidance on how to perform the task. Goal images and trajectory sketches are typically over-specified and present learning challenges. — 原文提取

归属与范围：已穿透核验 arXiv:2411.02704v1（2024 年 11 月 5 日提交，DataCite DOI: 10.48550/arXiv.2411.02704） HTML 全文及作者官方项目页（https://snasiriany.me/rt-affordance），并交叉确认该论文后续于 2025 年 5 月发表于 IEEE ICRA 2025（页码 8249-8257，DOI: 10.1109/ICRA55743.2025.11127525）。同时补充核查通讯与共同作者 Dorsa Sadigh 在 Stanford University 与 Google DeepMind 的履历及研究脉络。

来源缺口：

- `not_disclosed`：论文及项目页未披露 RT-Affordance 训练代码、模型权重及新增约 750 张域内可供性标注图像数据集的开源下载链接。 [线索](https://snasiriany.me/rt-affordance)
- `not_disclosed`：论文未报告真机部署时两阶段分层推理的端到端延迟（ms）或控制频率（Hz），亦未给出开启自适应可供性重规划（Adaptive Re-planning）后的定量消融数据。 [线索](https://arxiv.org/abs/2411.02704v1)
- `not_disclosed`：Figure 4 与 Table III 离线评估仅说明样本规模为「数百张测试图像」，未披露各类别测试集精确样本数量，且新型物体与新型背景 OOD 分项的精确小数位百分比未以表格列出（仅给出 77% 基准、新型背景平均降 3% 及整体降幅不超过 10%）。 [线索](https://arxiv.org/abs/2411.02704v1)
- `pending_verification`：实体关系入库跳过 (Dorsa Sadigh --affiliated\_with--\> Stanford University)：valid\_from 非法日期（需完整 YYYY-MM-DD）
- `pending_verification`：实体关系入库跳过 (Dorsa Sadigh --affiliated\_with--\> Google DeepMind)：valid\_from 非法日期（需完整 YYYY-MM-DD）
- `pending_verification`：实体关系入库跳过 (Soroush Nasiriany --affiliated\_with--\> Google DeepMind)：valid\_from 非法日期（需完整 YYYY-MM-DD）

[返回赛道总览](../赛道总览.md#digest-f41c842636245810) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
