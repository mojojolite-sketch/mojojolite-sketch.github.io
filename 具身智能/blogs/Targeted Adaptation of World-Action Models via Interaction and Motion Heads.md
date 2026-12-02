---
title: "Targeted Adaptation of World-Action Models via Interaction and Motion Heads"
type: blog_digest
sector: "具身智能"
source: "UC Berkeley · arXiv (Yuze Zhu 等)"
published_at: "2026-11-25"
raw_sha256: "ff7d622f4791bab56341b057f6df31219081ab486834151f67646ca77ba4db42"
material_version: "digest-material-ff7d622f4791bab56341b057f6df31219081ab486834151f67646ca77ba4db42@1"
origin_url: "https://arxiv.org/abs/2611.33963v1"
trigger_source: "Roei Herzig"
trigger_url: "https://arxiv.org/abs/2611.33963v1"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.9896
---

<a id="digest-ff7d622f4791bab5"></a>
# Targeted Adaptation of World-Action Models via Interaction and Motion Heads

2026-11-25 · UC Berkeley · arXiv (Yuze Zhu 等) · 有来源缺口

[本地原件归档](../../../raw/ff7d622f4791bab56341b057f6df31219081ab486834151f67646ca77ba4db42) · 固定材料版本 `digest-material-ff7d622f4791bab56341b057f6df31219081ab486834151f67646ca77ba4db42@1` · [一手原站](https://arxiv.org/abs/2611.33963v1)

## 深度拆解与复核

- 口径与利益：本篇触发自 Roei Herzig 的 arXiv 作者流；一手材料为 arXiv 摘要页 2611.33963v1（2026-11-25 提交）与 arXiv HTML 全文。发布方是 UC Berkeley 团队，一作 Yuze Zhu，合作者来自 University of Toronto（Jacky Li）、University of Southern California（Yusen Luo）与 MIT（Chancharik Mitra），Trevor Darrell 与 Roei Herzig 在 Berkeley；论文题为 Targeted Adaptation of World-Action Models via Interaction and Motion Heads，2026-11-25（Nov 2026）提交，属 Robotics（cs.RO）与 Computer Vision and Pattern Recognition（cs.CV）交叉的预印本，未经同行评审。利益归属上，作者推进的是按功能定位注意力头再适配的路线，与 LoRA 这类通用参数高效方法构成替代关系。未取回：项目页演示视频与附录 D 的逐任务真机明细。

### 一、业务切口与核心机制

- ==核心定义==：WAM（World-Action Models）是同时生成未来视频与动作的机器人策略；HeadLight 先在一个冻结的 WAM 里用因果干预找出两类功能专精的注意力头，Next-Interaction Heads 负责定位下一次抓取或放置的目标，Motion Heads 的跨帧注意力与光流对齐、负责跟踪机器人和物体的运动；然后只微调这两族，视频流更新 24 个 Next-Interaction Heads，动作流更新与冻结的 48 个 Motion Heads 一一配对的 action heads，其余全部冻结。
- 背景与归属：UC Berkeley 主导（Yuze Zhu、Ken Jiankun Zheng、Trevor Darrell、Roei Herzig），Jacky Li 在多伦多大学，Yusen Luo 在南加州大学，Chancharik Mitra 在 MIT；方法与 BAIR 一脉的视频扩散注意力头分析、以及 Robotic Steering 的头选择工作直接对话，区别是选头依据跨任务共享的操纵功能而不是单任务回归。工程上同时验证 Zero-WAM（人类演示视频条件化）与 LingBot-VA（语言条件化、共享骨干）两种架构。
- Empirical 核心结果与实证边界：在 RoboTwin 的 43 个 seen 任务上适配、6 个 unseen 任务上评测（每任务 100 trials、3 个 seed），Zero-WAM 上 HeadLight 平均成功率 62.28%，对比全参微调 57.89% 与 LoRA 58.66%，可训参数 113.5M、约占总参数的 1.1%；LingBot-VA 上 38.17%，对比全参 32.61%、LoRA 34.11%。推理时消融：置零 Motion Heads 使成功率从 57.89% 掉到 0.94%，置零 Next-Interaction Heads 掉到 40.61%，等量随机头只掉到 57.33%。真机用 7 自由度 Franka Panda，配 ZED 2i 与 ZED Mini 相机，4 个 seen 任务各 100 条遥操作示范、4 个 unseen 任务重组物体与目标，unseen 成功率 68.75%（Zero-WAM，比 LoRA 高 8.75 个百分点）与 72.50%（LingBot-VA，比 LoRA 高 11.25 个百分点）。边界：head discovery 需要带下一次交互目标标注的数据集，Motion Heads 依赖当前帧到前一帧的注意力，非 joint attention 架构未验证。

### 二、核心数据核查、口径纠偏与工程边界

- ✅ 本工作台核查表 1：62.28% 是 6 个 unseen 任务的平均值，逐任务从 54.00% 到 97.00%，与摘要口径一致；LoRA 的 rank 77 与 113.5M 可训参数对齐 HeadLight 的 113.3M，参数预算可比。
- ⚠️ 0.94% 是推理时置零 48 个 Motion Heads 的结果，意味着动作流配对的 48 个 action heads 同时失去视频侧输入，不能解读成 Motion Heads 贡献了 98% 的能力，它是上下界性质的因果证据。
- ⚠️ 只更新 1.1% 参数与 LoRA 的 113.5M 几乎同量级，差别在稀疏结构；说 HeadLight 更省参数会误导，正确的说法是同等预算下选点更准。
- ❌ 附录 E 说明 Open Microwave 因仿真器问题被排除，6 个 unseen 任务实际参与评测的是 5 个；转述 headline 数字时若不加注，会高估跨任务覆盖面。
- 工程边界：两条通路的互补性来自消融表，单独适配 Next-Interaction Heads 为 56.17%、单独 Motion Heads 为 56.11%、两者合计 62.28%，而等量随机头合计只有 57.33%，说明增益来自选对头而非参数容量；但真机只测了单臂 Franka，双手与移动底盘未覆盖。arXiv 页面的 BibTeX、TeX 源、HTML 与 PDF 版本、DOI 与 DataCite 元数据，以及 MathJax、Huggingface、Replicate、Connected Papers、Litmaps、DagsHub、SciX、Google Scholar、Smart Citations 等第三方入口，本工作台核对后与摘要口径无冲突。页面上的 Bibliographic Explorer、Citation Tools、Code Toggle、CatalyzeX、CORE、GotitPub、Search Tools、ScienceCast、TXYZ.AI、Media Associated、Papers Toggle、Influence Flowers 只是检索与推荐控件，不构成额外实验证据。

### 三、赛道横向对比

与 VLA 自回归路线不同，HeadLight 不改 WAM 的视频预测范式，只改适配哪些参数；与快慢分层路线相比，它没有引入独立的快控制器，而是在同一注意力图里做功能分工。对照 research_anchors，这对 T1 的端侧快权重是另一种答案：功能头可以做成 1% 参数的轻量适配层，但要靠视频预测承载运动，触觉与力控仍缺位，T3 的独立验证器也不在其范围内。与库内 X-Adapt 的目标域适配相比，它把目标域换成未见任务，泛化对象是任务而不是本体。

### 观点与可反驳条件

- ==观点==：WAM 的适配瓶颈不在参数量而在改哪些参数，用交互与运动两类功能头做定向微调，能在 1% 参数预算下超过全参微调，2027 年机器人基础模型的适配会转向功能部件定位。
- ==推翻条件==：
  ① 若在 3 个以上非 joint attention 的新 WAM 架构或 2 个以上真机本体上，HeadLight 相对 LoRA 的 unseen 增益小于 2 个百分点（每任务 20 次以上 rollout），则结论不可外推。
  ② 若 head discovery 所需的逐帧交互目标标注工时超过收集并标注 500 条真机示范的工时，则工程上不如直接上 LoRA。

---

## 原文摘录与一手信源存证

> Abstract:World-Action Models (WAMs) are a promising new paradigm of robot manipulation policies that jointly generate future video and actions.
> — 原文摘录，文字段落 1；证据 `digest-material-ff7d622f4791bab56341b057f6df31219081ab486834151f67646ca77ba4db42-excerpt-1@1`

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.
> — 原文摘录，文字段落 2；证据 `digest-material-ff7d622f4791bab56341b057f6df31219081ab486834151f67646ca77ba4db42-excerpt-2@1`

> Both individuals and organizations that work with arXivLabs have embraced and accepted our values of openness, community, excellence, and user data privacy.
> — 原文摘录，文字段落 3；证据 `digest-material-ff7d622f4791bab56341b057f6df31219081ab486834151f67646ca77ba4db42-excerpt-3@1`

一手材料：

- Targeted Adaptation of World-Action Models via Interaction and Motion Heads · Roei Herzig · [原站](https://arxiv.org/abs/2611.33963v1) · [主体档案：arXiv](../entities/labs/arXiv.md) · [本地原件](../../../raw/ff7d622f4791bab56341b057f6df31219081ab486834151f67646ca77ba4db42)
  材料版本 `digest-material-ff7d622f4791bab56341b057f6df31219081ab486834151f67646ca77ba4db42@1`；获取方式 `tg_approved_full_text`。
  > Abstract:World-Action Models (WAMs) are a promising new paradigm of robot manipulation policies that jointly generate future video and actions. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- Targeted Adaptation of World-Action Models via Interaction and Motion Heads（arXiv HTML 全文，LaTeXML 版） · arXiv (HTML 全文) · [原站](https://arxiv.org/html/2611.33963v1) · [主体档案：arXiv](../entities/labs/arXiv.md) · [本地原件](../../../raw/65d577c0d26b2f69b8037b14bd2202d76cc8f4be1b30ba7a3a3e3f40bb0f5620)
  材料版本 `digest-material-65d577c0d26b2f69b8037b14bd2202d76cc8f4be1b30ba7a3a3e3f40bb0f5620@1`；获取方式 `http_full_text`。
  > World-action models. Functional specialization of attention heads. Head selection, steering, and adaptation. — 原文提取
  > Video pathway: refining Next-Interaction Heads. Action pathway: refining Motion Heads. Applicability across WAMs. — 原文提取

归属与范围：UC Berkeley 等团队的 HeadLight 在冻结的 World-Action Model 中定位 Next-Interaction Heads 与 Motion Heads，仅微调这两族（约 1.1% 参数），RoboTwin 6 个未见任务平均成功率 62.28%，高于全参微调 57.89% 与 LoRA 58.66%；消融显示置零 Motion Heads 掉到 0.94%。真机 Franka 验证，预印本。

来源缺口：

- `pending_verification`：项目页 https://headlight-wam.github.io/ 的演示视频与附录 D 的逐任务真机明细未取得，真机每任务 20 次 rollout 的结果尚无第三方复现 [线索](https://headlight-wam.github.io/)

[返回赛道总览](../赛道总览.md#digest-ff7d622f4791bab5) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
