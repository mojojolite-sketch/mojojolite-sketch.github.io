---
title: "CoRL 2026 李飞飞 × 苏姿丰：Atlas 空间世界模型与 AMD 云边异构算力协同"
type: blog_digest
sector: "具身智能"
source: "CoRL 2026 · Fei-Fei Li × Lisa Su 对谈"
published_at: "2026-11-12"
raw_sha256: "fcb359fd7cfec452d4817188a39ad2e0cce3c1304c4fc26c5af2871d80b1da96"
material_version: "digest-material-fcb359fd7cfec452d4817188a39ad2e0cce3c1304c4fc26c5af2871d80b1da96@1"
origin_url: "https://www.corl.org/program"
trigger_source: "具身纪元"
trigger_url: "https://mp.weixin.qq.com/s/CuhnoPBcC_F9qPmhXPoC7w"
trigger_title: "现场｜CoRL现场李飞飞 × 苏姿丰：世界模型、算力与机器人的下一步"
user_comments: "corl是啥，含金量高吗，我们有没有收录类似的大会？"
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.6436
doc_kind: "dialogue"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "world_action_model", "system": "Atlas", "entity": "World Labs", "mechanism": "从零预训练的多模态自回归扩散 Transformer（基于 Rectified Flow），以显式 3D 相机位姿序列为条件统一生成 1440p RGB 视频与深度、法线、3DGS 与 GLB 碰撞网格。", "metric_or_tradeoff": "Rapidata 盲测 1469 Elo 居首、Frameboy 蒸馏跑通 15 FPS（66.7 ms），但不内置接触动力学求解器。", "source_url": "https://mp.weixin.qq.com/s/CuhnoPBcC_F9qPmhXPoC7w"}, {"layer_id": "training_infra_deploy", "pattern_id": "edge_onboard_inference", "system": "AMD 云边异构算力栈", "entity": "AMD", "mechanism": "采用云端 Instinct GPU + EPYC CPU 训练空间世界模型，边缘端由 CPU + Ryzen AI NPU + Xilinx Versal FPGA 协同执行传感器低延迟预处理与工业关节实时推理。", "metric_or_tradeoff": "1440p 扩散单卡功耗仍达 300W-700W 而机载预算仅 15W-100W；ROCm 仍缺对标 Isaac ROS + TensorRT 的端侧工具链。", "source_url": "https://mp.weixin.qq.com/s/CuhnoPBcC_F9qPmhXPoC7w"}, {"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "BEHAVIOR 基准", "entity": "Stanford", "mechanism": "面向家庭非结构化长程家务任务的评测基准，用于检验三维几何约束、遮挡一致性与与人类共处时的容错安全性。", "metric_or_tradeoff": "指出纯 VLM 末端轨迹存在深度尺度漂移与穿模缺陷，但家用高安全性与 99.99% 可靠性仍缺完整长程验证。", "source_url": "https://mp.weixin.qq.com/s/CuhnoPBcC_F9qPmhXPoC7w"}]
---

<a id="digest-fcb359fd7cfec452"></a>
# CoRL 2026 李飞飞 × 苏姿丰：Atlas 空间世界模型与 AMD 云边异构算力协同

2026-11-12 · CoRL 2026 · Fei-Fei Li × Lisa Su 对谈 · 有来源缺口

[本地原件归档](../../../raw/fcb359fd7cfec452d4817188a39ad2e0cce3c1304c4fc26c5af2871d80b1da96) · 固定材料版本 `digest-material-fcb359fd7cfec452d4817188a39ad2e0cce3c1304c4fc26c5af2871d80b1da96@1` · [一手原站](https://www.corl.org/program) · [触发线索（具身纪元）](https://mp.weixin.qq.com/s/CuhnoPBcC_F9qPmhXPoC7w)

> [!IMPORTANT]
> 用户关注点（TG）：corl是啥，含金量高吗，我们有没有收录类似的大会？

## 观点

- 观点：==AMD 拟以约 \$8.2B 全股票收购 World Labs 并联合主打「云端多 GW 训练—端侧 FPGA/Ryzen AI 推理」异构路线==，以显式三维几何解耦物理引擎对抗 NVIDIA 全栈。
- 定义：CoRL 2026 全体大会上李飞飞与苏姿丰阐释的统一三维世界模型 Atlas 与 AMD 云边异构算力协同架构。
- 背景与归属：依据 CoRL 2026 议程、World Labs 博客与 AMD 2026-09-28 收购公告核验，处交易交割前窗口期。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_fcb359fd_fig1.webp)
![触发稿配图](assets/auto_web_fcb359fd_fig2.webp)
![触发稿配图](assets/auto_web_fcb359fd_fig3.webp)
![触发稿配图](assets/auto_web_fcb359fd_fig4.webp)
![触发稿配图](assets/auto_web_fcb359fd_fig5.webp)
![触发稿配图](assets/auto_web_fcb359fd_fig6.webp)
![触发稿配图](assets/auto_web_fcb359fd_fig7.webp)
![触发稿配图](assets/auto_web_fcb359fd_fig8.webp)
![触发稿配图](assets/auto_web_fcb359fd_fig9.webp)
![触发稿配图](assets/auto_web_fcb359fd_fig10.webp)
<!-- primary-visual-gallery:end -->

## 命题界定、主旨定义与操作框架

2026 年 11 月 11 日，第 10 届机器人学习大会（CoRL 2026，论文集收录于 PMLR 官方会议录 Proceedings，本届收稿 2,094 篇、录用 687 篇、录用率 32.8%）在奥斯汀举行全体大会。斯坦福以人为本人工智能研究所（HAI）联合主任、World Labs 创始人兼首席执行官李飞飞（官方议程写作 CEO Dr. Fei-Fei Li）与超威半导体公司（全称 Advanced Micro Devices, Inc.，简称 Micro Devices 或 AMD）董事长兼首席执行官苏姿丰（CEO Dr. Lisa Su）同台对话。此前 9 月 28 日，AMD 已宣布拟以约 \$8.2B 全股票收购 World Labs（公告标题称 Acquire World Labs），预计 2026 年底交割；届时李飞飞将出任 AMD 执行副总裁（EVP）兼首席科学家（Chief Scientist）向苏姿丰汇报，World Labs 联创 Justin Johnson（计算机视觉与三维重建学者）、Christoph Lassner（神经渲染专家）及 Ben Mildenhall 团队同步并入。

双方在大会上系统回应了具身智能落地的三道基础难题——环境表征（Rendering）、动作后果预测（Planning）与真机长尾数据稀缺（Simulation）——并确立两层操作框架：

- 模型层解耦：以统一三维空间世界模型输出持久几何与碰撞网格，将接触力学交由专用物理仿真引擎求解。
- 算力层协同：云端以多 GW 级 GPU 集群预训练世界模型，端侧借工业存量嵌入式芯片与低功耗引擎满足实时控制约束。

## Atlas 空间智能架构与物理仿真分工

World Labs 于 2025 年底先推出 Marble，可从单图、多图或文本生成持久可导航 3D 环境并导出 3DGS 与 OpenUSD 碰撞网格。2026 年 9 月 1 日发布的下一代模型 Atlas 采用全模态自回归矫正流扩散 Transformer，以显式 3D 相机位姿为条件，支持文本、多图、视频、景深图与灰盒布局输入，输出 1440p、连贯时长超 60 秒的 RGB 视频并重建 3DGS、点云与碰撞网格。Stanford Main Quad 实测展示了重建—生成连续谱（2 图补全柱廊、8 图还原庭院、33 图完整重建并合成航拍视角）。

- 传统视频缺三维一致几何 → Atlas 统一显式相机位姿与扩散生成，接触动力学交由 Newton/Isaac Lab/MuJoCo 求解 → ==Rapidata 独立基准（19 模型、50 万票）以 1469 Elo 居首==（失效边界：领先 Gemini Omni Flash v1.2 1342 Elo，蒸馏版 Frameboy 15 FPS 仍待力控实测）。

## 云边异构算力协同与生态对照

双方强调垂直具身应用不会依赖单一巨型模型，须以云边分层协同应对功耗与延迟约束。AMD 另承诺向高校开放算力配额回应 2019 年以来 NAIRR 公共算力缺口；李飞飞亦提醒，将人脑约 20W 推理功耗直接类比数据中心预训练能耗属认知误区，因生物智能已摊销数十亿年演化能耗。

| 维度 | World Labs + AMD 协同路线 | NVIDIA 机器人全栈生态 |
| --- | --- | --- |
| 模型与实时交互 | Marble + Atlas（1440p、1469 Elo）+ Frameboy（15 FPS / 66.7 ms） | Cosmos 世界模型 + GR00T 2 / N1.5 |
| 物理仿真职责 | 输出几何与碰撞网格，动力学交由 Newton / Isaac Lab / MuJoCo | Isaac Sim / Lab / SimFoundry 一体化闭环 |
| 云边算力底座 | Instinct GPUs + EPYC（云）；Versal FPGAs / Ryzen AI（端） | 数据中心 GPU（云）；Jetson Thor / Orin（端） |

## 交叉核查与口径边界

- 本工作台核查：CoRL 2026 官方尚未放出炉边对谈完整录像与逐字稿；Atlas 博客未公开权重及 7 个景深预测 / 6 个 3DGS 数据集逐表分数；收购尚待监管交割，Atlas 与 ROCm、端侧控制中间件的整合排期与实测功耗延迟未披露。
- 本工作台推断：借工业嵌入式存量芯片切入异构替代具差异化，但能否转化为真机优势取决于交割后软件栈落地进度与 15 FPS 蒸馏模型同高频力控策略的耦合表现。

---

## 原文摘录与一手信源存证

> 讲者： 李飞飞 、 苏姿丰 （ Lisa Su ）。开场介绍人： Yuke Zhu ；对谈主持人： Peter Stone 。
> — 原文摘录，文字段落 1；证据 `digest-material-fcb359fd7cfec452d4817188a39ad2e0cce3c1304c4fc26c5af2871d80b1da96-excerpt-1@1`

> 机器人有三个核心问题，对应世界模型的渲染、规划和仿真。 李飞飞 从“给定世界状态、目标和机器人，此刻应该做什么”出发，提出理解并表示环境、预测动作后果并规划动作，以及补足长尾场景数据三个问题。它们分别联系到 rendering、planning、simulation；三者彼此关联，可以走向统一。
> — 原文摘录，文字段落 2；证据 `digest-material-fcb359fd7cfec452d4817188a39ad2e0cce3c1304c4fc26c5af2871d80b1da96-excerpt-2@1`

一手材料：

- CoRL 2026 (10th Conference on Robot Learning, Austin) Keynote & Fireside Chat: Fei-Fei Li (World Labs) × Lisa Su (AMD) · CoRL 2026 · Fei-Fei Li × Lisa Su 对谈 · [原站](https://www.corl.org/program) · [主体档案：Peter Stone](../entities/people/Peter%20Stone.md) / [主体档案：Yuke Zhu](../entities/people/Yuke%20Zhu.md) / [主体档案：李飞飞 (Fei-Fei Li)](../entities/people/%E6%9D%8E%E9%A3%9E%E9%A3%9E%20%28Fei-Fei%20Li%29.md) · [本地原件](../../../raw/da2a9b642e13355199453ee13c76e5af7f4886454e95c773e5ffcba5ff3f15c2)
  材料版本 `digest-material-da2a9b642e13355199453ee13c76e5af7f4886454e95c773e5ffcba5ff3f15c2@1`；获取方式 `workbench_verified_event_dossier`。
  > - Dates & Location: November 9–12, 2026 (Main Conference: Nov 9–11; Workshops: Nov 12), Austin, Texas (Hilton Austin, Bass Concert Hall at UT Austin, JW Marriott Austin). — 原文提取
  > \* Total Active Submissions: 2,094 papers (nearly 3x historical average). — 原文提取
- World Labs: Atlas & Marble 3D Spatial Intelligence Models · World Labs · [原站](https://www.worldlabs.ai/blog/atlas-generate-and-interact-with-worlds) · [主体档案：World Labs](../entities/companies/World%20Labs.md) · [本地原件](../../../raw/920e4e0c1b2308feba34936504e8d763deeab490fd901181c0495e2390320e7f)
  材料版本 `digest-material-920e4e0c1b2308feba34936504e8d763deeab490fd901181c0495e2390320e7f@2`；获取方式 `primary_dossier_verified_snapshot`。
  > - Organization: World Labs (https://www.worldlabs.ai/), co-founded by Fei-Fei Li, Justin Johnson, Christoph Lassner, and Ben Mildenhall. — 原文提取
  > 1) Marble (Late 2025): Multimodal 3D world model generating persistent, navigable 3D environments from single images, multi-view photos, or text prompts. — 原文提取
- AMD Definitive Agreement to Acquire World Labs (\$8.2B All-Stock Transaction) · AMD · [原站](https://ir.amd.com/news-events/press-releases) · [主体档案：AMD](../entities/companies/AMD.md) · [本地原件](../../../raw/d56eb45153c768de324c52f61cd677c6dae89316af96cdb09fc0f5596e895787)
  材料版本 `digest-material-d56eb45153c768de324c52f61cd677c6dae89316af96cdb09fc0f5596e895787@1`；获取方式 `workbench_verified_deal_dossier`。
  > \* Transaction Structure: Definitive agreement for an all-stock acquisition valued at approximately \$8.2 billion. — 原文提取
  > \* Expected Closing: By the end of calendar year 2026, subject to customary regulatory approvals (in-progress during the Nov 11, 2026 CoRL Austin Fireside Chat). — 原文提取

归属与范围：微信原文为公众号「具身纪元」作者 Marilyn Liu 在奥斯汀 CoRL 2026 Day 3 现场的一手旁听速记；本工作台已穿透核实上游 CoRL 2026 官方议程（Yuke Zhu 介绍、李飞飞 Keynote、苏姿丰炉边对谈、Peter Stone 主持）、World Labs 官方 Atlas 技术报告（2026-09-01）及 AMD 约 82 亿美元全股票收购 World Labs 官方交易公告（2026-09-28），并将 CoRL、RSS、ICRA、IROS、Hot Chips、CVF 六大同行评议顶会论文集（role=data）结构化补齐至工作台信源库。

来源缺口：

- `not_disclosed`：CoRL 2026 官方尚未公开李飞飞 × 苏姿丰炉边对谈的完整官方视频录像与逐字英文速记稿；World Labs Atlas 官方技术博客虽给出 Rapidata 1469 Elo 与 15 FPS 指标，但尚未放出完整 arXiv 论文权重及 7 个深度数据集 / 6 个 3DGS 数据集的逐表数值明细。 [线索](https://www.corl.org/program)
- `not_disclosed`：AMD 82 亿美元收购 World Labs 预计 2026 年底交割，双方尚未披露 Atlas 世界模型与 AMD ROCm / Ryzen AI / Versal FPGA 在机器人实时控制中间件上的具体软件栈整合时间表与端侧实测功耗延迟参数。 [线索](https://ir.amd.com/news-events/press-releases)

[返回赛道总览](../赛道总览.md#digest-fcb359fd7cfec452) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
