---
title: "Physical Intelligence Releases Pi API Beta & π0.7 with Multi-Scale Embodied Memory (MEM) for 10+ Min Long-Horizon Manipulation"
type: blog_digest
sector: "具身智能"
source: "Physical Intelligence / arXiv:2603.03596"
published_at: "2026-10-28"
raw_sha256: "ffd12c35fd7f6c24b383392feafe9574542e3e7280d033e9124d0b2519fdd0b8"
material_version: "digest-material-ffd12c35fd7f6c24b383392feafe9574542e3e7280d033e9124d0b2519fdd0b8@2"
origin_url: "https://arxiv.org/abs/2603.03596"
trigger_source: "Physical Intelligence (π)"
trigger_url: "https://www.pi.website/blog/pi-api-beta"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
secondary_topics: ["工业落地与商业模式"]
topic_confidence: 0.6899
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "π0.7 + MEM", "entity": "Physical Intelligence", "mechanism": "在 π0.7 主干解耦短期高频视频编码分支(解决遮挡与瞬时空间动态)与长期百 Token 级文本语义记忆(Mental Journals)，避免长视频导致 Transformer O(N^2) 算力爆炸。", "metric_or_tradeoff": "连续操作跨度推升至 10-15 分钟；需防范长程文本摘要幻觉引发的状态误判", "source_url": "https://www.pi.website/blog/pi-api-beta"}, {"layer_id": "training_infra_deploy", "pattern_id": "edge_onboard_inference", "system": "Pi API Beta", "entity": "Physical Intelligence", "mechanism": "推出托管开发者服务 Pi API Beta，支持外部机器人团队上传遥操作数据在云端微调 π0.7 并结合在线 RL 收敛策略。", "metric_or_tradeoff": "云端仅适于 1-5Hz 高层子目标推理，50-500Hz 力控仍需本地边缘闭环且面临产线数据隐私顾虑", "source_url": "https://www.pi.website/blog/pi-api-beta"}]
---

<a id="digest-ffd12c35fd7f6c24"></a>
# Physical Intelligence Releases Pi API Beta & π0.7 with Multi-Scale Embodied Memory (MEM) for 10+ Min Long-Horizon Manipulation

2026-10-28 · Physical Intelligence / arXiv:2603.03596 · 有来源缺口

[本地原件归档](../../../raw/ffd12c35fd7f6c24b383392feafe9574542e3e7280d033e9124d0b2519fdd0b8) · 固定材料版本 `digest-material-ffd12c35fd7f6c24b383392feafe9574542e3e7280d033e9124d0b2519fdd0b8@2` · [一手原站](https://arxiv.org/abs/2603.03596) · [触发线索（Physical Intelligence (π)）](https://www.pi.website/blog/pi-api-beta)

## 观点

- 观点：==Physical Intelligence 借 MEM（Multi-Scale Embodied Memory，多尺度具身记忆）把长程机==器人控制拆成「高频视频编码 + 语义文本日志」，将连续任务跨度拉至 15 分钟；商业侧 Pi API Beta 主打云端微调与跨本体分发，但原博客 404 导致托管定价与延迟细节缺失。
- 定义：MEM 是在 VLA（视觉-语言-动作模型）中分离短期连续帧视觉记忆与长期自然语言状态摘要的双尺度记忆系统；Pi API Beta 是其面向外部团队上传遥操作数据做云端微调 $\pi_{0.7}$ 的开发者平台。
- 背景与归属：核心技术事实源自 MEM 官方论文 `arXiv:2603.03596`（2026-03-04，作者 Marcel Torne、Chelsea Finn、Sergey Levine、Danny Driess 等）及公开 `\pi_{0.7}` 披露；原链接 `pi.website/blog/pi-api-beta` 仅余 546 字巡检摘要。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Fig. 1: Multi-Scale Embodied Memory (MEM) equips Vision Language Action Models (VLAs)…](assets/auto_pdf_ffd12c35_fig1.webp)
![原论文 p.4 · Fig. 2: The MEM memory system equips VLAs like π0.6 with long-horizon memory via two…](assets/auto_pdf_ffd12c35_fig2.webp)
![原论文 p.4 · Fig. 3: Naively passing a sequence of observations into the backbone of a VLA rapidly…](assets/auto_pdf_ffd12c35_fig3.webp)
![原论文 p.4 · Fig. 4: We propose to use an efficient video encoder architecture for compressing sho…](assets/auto_pdf_ffd12c35_fig4.webp)
![原论文 p.6 · Fig. 5: We test MEM policies across multiple challenging, long-horizon dexterous mani…](assets/auto_pdf_ffd12c35_fig5.webp)
![原论文 p.6 · Fig. 6: Performance of policies on challenging, long-horizon manipu- lation tasks. Wi…](assets/auto_pdf_ffd12c35_fig6.webp)
![原论文 p.7 · Fig. 7: VLAs with memory can perform in-context adaptation of manipulation strategies…](assets/auto_pdf_ffd12c35_fig7.webp)
![原论文 p.8 · Fig. 8: Comparison of approaches for equipping VLAs with memory across core memory ca…](assets/auto_pdf_ffd12c35_fig8.webp)
![原论文 p.8 · Fig. 9: Pre-training MEM on a diverse dataset of robot and non-robot video data makes…](assets/auto_pdf_ffd12c35_fig9.webp)
![原论文 p.9 · Fig. 10: In addition to effectively using its memory, MEM also matches the performanc…](assets/auto_pdf_ffd12c35_fig10.webp)
<!-- primary-visual-gallery:end -->

## 传统 VLA 的长程记忆瓶颈与工程基线对照

标准 VLA 策略（如只看单帧或最近数秒观测窗的模型）面临时间尺度两难：一边需要毫秒至秒级的密集观测，用来扛住机械臂抓握时的腕部遮挡与物体动力学变化；另一边又需要跨越 10–15 分钟的全局进度记忆（例如厨房清理时盘子是否已入柜、配菜清单还差哪样）。若直接把几分钟的高频多视角视频帧一帧帧塞进 VLM（视觉语言模型）主干，上下文 token 数会在几步之内爆炸。根据论文在 1 张 NVIDIA H100 上以 4 路输入相机测得的推理耗时基线（Figure 2），逐帧直塞骨干网的延迟很快突破灵巧操作的实时控制上限，迫使工程架构必须先分层降维。

## MEM 双尺度解耦架构与推理边界（arXiv:2603.03596）

MEM 把动作预测概率 $p(a \mid o, g)$ 拆解为负责语义调度的高层策略与负责精细动作执行的底层策略，并将主干初始化自预训练 `Gemma3-4B` VLM，动作头采用离散 `FAST` token 与 860M 参数量 flow-matching action expert 联合训练（动作专家梯度不反传回 VLM 主干，以保护视觉语言泛化）：

- 短期视频记忆（Space-Time Separable ViT）：扩展标准 ViT 视觉编码器，在每一帧内交错排布双向空间注意力与跨帧因果时序注意力，并在 ViT 高层主动丢弃历史帧 token 以压缩进入主干的视觉序列长度。预训练采用 448×448 px 分辨率、最多 4 路相机、6 帧（5 帧历史 + 1 帧当前，1s 步长）；后训练阶段可弹性扩展至 18 帧 / 54 秒观测窗口且单帧能力无退化。
- 连续本体状态投影：多步关节角等本体感知状态若转成文本会消耗大量上下文，MEM 改用线性投影层直接映射为每时间步 1 个连续状态嵌入 token。
- 长期自然语言记忆（Mental Journals）：高层策略根据上一轮语言记忆与当前观测递归更新紧凑文本摘要；训练数据通过离线 LLM 把带成败标记的子任务轨迹压缩、遗忘冗余属性（例如将「放了一个浅绿碗、一个深蓝碗、一个亮黄碗」折叠为「已在右上角橱柜放入三个碗」）。
- 实证场景与上下文自适应：长程实证覆盖 15 分钟级别的配方备菜（在 42 套食谱多厨房场景训练、于 5 套未见食谱及未见厨房评测）、厨房全流程清理与烤芝士三明治制作；同时支持基于近期失败记忆的上下文策略自适应（如用筷子夹取、开冰箱门失败后的动作修正）。

| 记忆组件 | 处理时间尺度 | 核心压缩手段 | 关键规格 / 边界 |
| --- | --- | --- | --- |
| 空间-时间分离 ViT 视频编码器 | 秒级（54s / 18 帧） | 层内空间 + 因果时序注意力，高层丢弃历史 token | 448×448 px、最高 4 路相机；仅覆盖短窗遮挡与动力学 |
| 连续本体感知线性投影 | 秒级对齐 | 连续向量替换文本状态序列 | 每步只占 1 个嵌入 token |
| 高层自然语言状态摘要 | 分钟级（最高 15 min） | LLM 离线监督生成「摘要-遗忘」转移标签 | 依赖子任务语义分割质量，细腻几何仍靠视频分支 |

## Pi API Beta 托管分发与交叉核查口径边界

- 核查（死链与一手覆盖边界）：本工作台核查确认原触发链接 `https://www.pi.website/blog/pi-api-beta` 当前无法直接抓取全文（缓存仅保留 2026-10-28 巡检摘要），因此 Pi API Beta 对外部团队上传遥操作数据、云端微调 `\pi_{0.7}` 及结合 Online RL Extraction 部署的商业收费标准、API P99 往返时延与多租户数据隔离条款均无一手文档可证。
- 推断（边缘力控部署约束）：本工作台推断，结合 1× H100 实时延迟门槛，云端 Pi API 更适合作为异步策略微调与高层语义规划底座；涉及高频接触力控或低延迟伺服的底层动作头，工业客户仍需落地本地蒸馏权重推理。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 Physical Intelligence 推出托管开发者服务 Pi API Beta（2026-10），支持外部机器人团队上传自有遥操作演示数据、在云端微调 π0.7 基础模型并部署跨本体推理。
> — 原文摘录，文字段落 1；证据 `digest-material-ffd12c35fd7f6c24b383392feafe9574542e3e7280d033e9124d0b2519fdd0b8-excerpt-1@1`

一手材料：

- MEM: Multi-Scale Embodied Memory for Vision Language Action Models (arXiv:2603.03596) · Physical Intelligence / arXiv · [原站](https://arxiv.org/abs/2603.03596) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/4bc2911d832be652042da5d0c59409038ff019df3008a3b5ce3889d31862d922)
  材料版本 `digest-material-1e58b70638da@1`；获取方式 `arxiv_html_fulltext`。
- Physical Intelligence Releases Pi API Beta & π0.7 with Multi-Scale Embodied Memory (MEM) for 10+ Min Long-Horizon Manipulation · Physical Intelligence (π) · [原站](https://www.pi.website/blog/pi-api-beta) · [主体档案：Physical Intelligence](../entities/companies/Physical%20Intelligence.md) · [本地原件](../../../raw/ffd12c35fd7f6c24b383392feafe9574542e3e7280d033e9124d0b2519fdd0b8)
  材料版本 `digest-material-ffd12c35fd7f6c24b383392feafe9574542e3e7280d033e9124d0b2519fdd0b8@2`；获取方式 `tg_approved_source_update`。
  > 【信源巡检核心摘要】 Physical Intelligence 推出托管开发者服务 Pi API Beta（2026-10），支持外部机器人团队上传自有遥操作演示数据、在云端微调 π0.7 基础模型并部署跨本体推理。 — 原文提取

归属与范围：Physical Intelligence 推出托管开发者服务 Pi API Beta（2026-10），支持外部机器人团队上传自有遥操作演示数据、在云端微调 π0.7 基础模型并部署跨本体推理。架构层引入 Multi-Scale Embodied Memory (MEM) 突破 10 分钟以上长程操作记忆瓶颈，并结合在线强化学习（Online RL Extraction）快速收敛精细灵巧操作策略，标志着具身基础模型从实验室封闭权重迈向 API 平台化商业交付。

来源缺口：

- `source_404`：原触发 URL https://www.pi.website/blog/pi-api-beta 实测 404/限流（缓存仅剩 546 字巡检摘要），Pi API Beta 托管定价与往返延迟缺一手文档；技术架构正文改以官方 arXiv:2603.03596（MEM）一手全文锚定。 [线索](https://www.pi.website/blog/pi-api-beta)

[返回赛道总览](../赛道总览.md#digest-ffd12c35fd7f6c24) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
