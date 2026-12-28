---
title: "我想，VLA 这个概念大抵是死了（π1 范式转向与具身竞争推演）"
type: blog_digest
sector: "具身智能"
source: "天南具身公园（交叉核查 Physical Intelligence π1 博客）"
published_at: "2026-12-20"
raw_sha256: "91b45cdfb76ee995d17a382a09419cd87074d8010569ef2623f5a545ec6c8f8a"
material_version: "digest-material-91b45cdfb76ee995d17a382a09419cd87074d8010569ef2623f5a545ec6c8f8a@1"
origin_url: "https://mp.weixin.qq.com/s/BB3Wox4N7-aLo_E4uCQN2w"
trigger_source: "天南具身公园"
trigger_url: "https://mp.weixin.qq.com/s/BB3Wox4N7-aLo_E4uCQN2w"
trigger_title: "我想，VLA这个概念大抵是死了。"
user_comments: ""
status: "processed_with_gaps"
doc_kind: "research"
research_lens: "tech_arch"
origin_domain: "press"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "vla_autoregressive", "system": "Physical Intelligence π1", "entity": "Physical Intelligence", "mechanism": "以纯文本 Qwen3-8B 为基座从头预训练视觉编码器并将动作纳入原生多模态预训练，挂载 flow matching 动作/未来视频联合预测专家（非对称注意力掩码，推理跳过视频生成）与 Q/V 价值专家，分层输出 task 与 motion CoT 推理", "metric_or_tradeoff": "长程任务每小时成功 9.8 次对比现成 Qwen3-VL 基线 3.4 次；50% 进度任务时域达约 7 分钟（6m53s），较 π0.7（39s）提升超 10 倍", "source_url": "https://www.pi.website/blog/pi1"}]
---

<a id="digest-91b45cdfb76ee995"></a>
# 我想，VLA 这个概念大抵是死了（π1 范式转向与具身竞争推演）

2026-12-20 · 天南具身公园（交叉核查 Physical Intelligence π1 博客） · 有来源缺口

[本地原件归档](../../../raw/91b45cdfb76ee995d17a382a09419cd87074d8010569ef2623f5a545ec6c8f8a) · 固定材料版本 `digest-material-91b45cdfb76ee995d17a382a09419cd87074d8010569ef2623f5a545ec6c8f8a@1` · [一手原站](https://mp.weixin.qq.com/s/BB3Wox4N7-aLo_E4uCQN2w)

## 观点

- 观点：作者判断 Physical Intelligence 发布 π1 标志着传统“预训练 VLM+外挂动作头”的旧 VLA 范式终结，==具身大脑正收束进原生多模态 LLM 赛道==，迫使后来者在正面硬刚大模型与深耕垂类应用间二选一。
- 定义：基于 π1 发布细节（Qwen3-8B 基座、动作原生预训练、双层 CoT 与价值专家）的行业范式与商业分叉评论。
- 背景与归属：《天南具身公园》2026-12-20 原创中文专栏，含主观判断与社区舆情引述。

<!-- primary-visual-gallery:begin -->
![触发稿配图 · 推理输出示例。](assets/auto_web_91b45cdf_fig2.webp)
![触发稿配图 · π1 技术报告图 3。左边是 8B 主干，右边挂了两个专家。](assets/auto_web_91b45cdf_fig1.webp)
![触发稿配图 · π1 的实验结果。](assets/auto_web_91b45cdf_fig3.webp)
![触发稿配图](assets/auto_web_91b45cdf_fig4.webp)
![触发稿配图 · π1 做的各种测试](assets/auto_web_91b45cdf_fig5.webp)
<!-- primary-visual-gallery:end -->

## 主旨命题、机制定义与操作框架

作者从社区对 π1“缝合怪”“向 LLM 妥协”的反馈切入，认为旧 VLA 仅把语言当作输入条件而不纳入输出损失函数，无法获得语言智能与 agentic RL 能力；PI 此次转向是用大模型的配方重写具身基座，相当于亲手把前两年的 VLA 范式做成了一次消融实验：

- 架构重组：以纯文本 Qwen3-8B 为语言基座，从头预训练视觉编码器，将互联网图文、第一视角视频数据与机器人动作数据混合纳入原生多模态预训练；生成分支继续采用 flow matching 联合预测动作与未来视频帧，通过非对称注意力掩码实现“视频帧可见动作、动作不可见未来视频帧”，使真机推理阶段可以跳过未来视频生成以节省算力。同时挂接 Value Expert 估计 Q/V 值，延续 Advantage Conditioning 强化学习配方。
- 双层显式 CoT：task reasoning（约 1–2 s 触发一次）负责追踪任务进度、状态切换与长程记忆，motion reasoning（约 250 ms 触发一次）用自然语言描述左右夹爪微调方向与接触目标 → 将语义规划与底层纠偏纳入同一语言模态 → ==世界线收束于 LLM 体系==。
- 基座对照与路线反差：同尺寸现成 Qwen3-VL 基线（保留视频联合训练、RL 与多层推理）长程任务仅每小时成功 3.4 次、任务进度 58.8%；π1 全套原生预训练则达每小时 9.8 次、进度 78.7%。反观阿里千问 Qwen-RobotManip（Qwen3.5-4B）仍沿用现成 VLM 加动作头路线，凸显两派关于“从头动作原生预训练是否必要”的分歧。

## 演进拐点、商业分叉与交叉核查

作者按时间线复盘 π1 迭代，并推演明年具身公司的战略抉择：

- 能力跃迁时间线：4 月 π0.7 平均任务进度 54%（长程时域 39 s）；7 月底 dev1 升至 63%（1 分 11 s）；10 月底 dev2 达 65%（2 分 10 s）；12 月 π1 跃升至 81%（6 分 53 s）。作者推测 10 月中旬 Gemini 4 Argon for Robotics 与 Astra 展示的具身操作能力加速了 PI 转向原生多模态的决心。
- 商业与估值推演：原文引述路透社称 π1 发布当天 PI 再融资超 15 亿美元、估值达 206 亿美元。作者认为如此高估值无法仅靠“薄 S1 动作头”支撑，迫使通用大脑公司必须在 S2+S1 全栈正面硬刚大模型巨头；而面临“车厂只给 10 条产线但数据私有”的商业诱惑时，垂类应用公司会果断签约换取现金流，通用大模型公司则更看重数据回流权益与跨场景泛化。
- 格局预判：S2 与 S1 边界逐步淡化，但中间可能衍生 S1.5 与 S0.5 等分工层，FDE、Tier 1 与本体厂都会追问能否自研薄层执行栈，减少对通用大脑供应商的依赖。

## 交叉核查与口径边界

| 核查项 | 原文口径 | 本工作台核查（PI 官方 π1 博客 2026-12-16） |
| --- | --- | --- |
| 长程任务时域 | π0.7 为 39 s，π1 为 6 分 53 s | 一致：官方口径 π1 50% 进度时域接近 7 分钟（约 π0.7 的 10 倍，π0.5 仅 8 s；同期 GPT-6.2 Astra 为 32 s、Fable 5.2 为 20 s） |
| 现成 VLM 对照 | Qwen3-VL 每小时 3.4 次 vs π1 9.8 次 | 一致：长程任务吞吐 +6.4 次/小时，进度 58.8% vs 78.7%（+19.9%） |
| 融资与榜单 | 超 15 亿美金/估值 206 亿；38 榜第五、规划 77.6（对比 Gemini 4 Carbon 78.3） | 未在官方博客出现，保留为 `pending_verification` |
| “π1 无惊喜”舆情 | 引用社交平台投票与评论 | 属作者主观观察与社区情绪样本，非量化评测结论 |

---

## 原文摘录与一手信源存证

> 「缝合怪」、「没什么新东西」、「VLA 生死不明，那就是死了」、「没有震惊瘫坐，反而有些心酸」。。。
> — 原文摘录，文字段落 1；证据 `digest-material-91b45cdfb76ee995d17a382a09419cd87074d8010569ef2623f5a545ec6c8f8a-excerpt-1@2`

> 以及他们自己研究员也说"no more vlas, time for everything lol"（不提VLA了，以后可以啥都用）。
> — 原文摘录，文字段落 2；证据 `digest-material-91b45cdfb76ee995d17a382a09419cd87074d8010569ef2623f5a545ec6c8f8a-excerpt-2@2`

一手材料：

- 我想，VLA这个概念大抵是死了。 · 天南具身公园 · [原站](https://mp.weixin.qq.com/s/BB3Wox4N7-aLo_E4uCQN2w) · [主体档案：天南具身公园](../entities/labs/%E5%A4%A9%E5%8D%97%E5%85%B7%E8%BA%AB%E5%85%AC%E5%9B%AD.md) · [本地原件](../../../raw/91b45cdfb76ee995d17a382a09419cd87074d8010569ef2623f5a545ec6c8f8a)
  材料版本 `digest-material-91b45cdfb76ee995d17a382a09419cd87074d8010569ef2623f5a545ec6c8f8a@2`；获取方式 `local_archive`。
  > 「缝合怪」、「没什么新东西」、「VLA 生死不明，那就是死了」、「没有震惊瘫坐，反而有些心酸」。。。 — 原文提取
  > 以及他们自己研究员也说"no more vlas, time for everything lol"（不提VLA了，以后可以啥都用）。 — 原文提取
- π1: Expanding the Horizon of Physical Autonomy · Physical Intelligence · [原站](https://www.pi.website/blog/pi1) · [主体档案：Physical Intelligence](../entities/companies/Physical%20Intelligence.md) · [本地原件](../../../raw/f121fba4a5f65999db78bde2e53c140f2645bc1a0bd6879bc381478e53012dd8)
  材料版本 `digest-material-f121fba4a5f65999db78bde2e53c140f2645bc1a0bd6879bc381478e53012dd8@2`；获取方式 `http_full_text`。
  > Current robot models are getting proficient at individual skills: folding a shirt, peeling a vegetable, striking a match. But a general-purpose foundation model needs to be capable of more than just individual skills. — 原文提取
  > This presents a major challenge. Semantics and reasoning can be learned from images, videos, and text from the web, while robot experience is essential for mastering dexterous and precise physical behaviors. — 原文提取

归属与范围：《天南具身公园》2026-12-20 原创中文评论文章，完整保留作者关于 π1 向 LLM 范式收束、具身大脑与垂类应用分叉的推演主线，并结合已抓取的 Physical Intelligence 官方 π1 博客（2026-12-16，https://www.pi.website/blog/pi1）交叉核查关键性能指标与发布日期。融资传闻（超过 15 亿美元 / 估值 206 亿美元）保留为未独立核验口径。

来源缺口：

- `pending_verification`：原文提及路透社报道 Physical Intelligence 再融资超 15 亿美元、估值 206 亿美元，该数字尚未直接检索到路透社原始报道或监管披露核验。
- `pending_verification`：原文提及 38 个公开评测中 π1 排第五、task planning 排第二（77.6 对比 Gemini 4 Carbon 78.3），具体榜单明细未在官方博客首页摘要中逐项列出，需回看 pi1.pdf 附录。

[返回赛道总览](../赛道总览.md#digest-91b45cdfb76ee995) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
