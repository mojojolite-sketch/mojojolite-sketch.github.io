---
title: "Chatbot Arena：基于人类偏好的大模型匿名成对评测与 Bradley–Terry 统计框架"
type: blog_digest
sector: "AI训练与数据"
source: "arXiv:2403.04132 · LMSYS / UC Berkeley (ICML 2024)"
published_at: "2024-03-07"
raw_sha256: "df2e735d853fca1657043c9315c9d01eceb471e0298d6c9cd738d19973545aec"
material_version: "digest-material-df2e735d853fca1657043c9315c9d01eceb471e0298d6c9cd738d19973545aec@1"
origin_url: "https://arxiv.org/abs/2403.04132"
trigger_source: "LMSYS / UC Berkeley"
trigger_url: "https://arxiv.org/abs/2403.04132"
trigger_title: "Chatbot Arena: An Open Platform for Evaluating LLMs by Human Preference"
user_comments: "解释主观审美与文风评测为何从 0–100 绝对打分转向 blind AB/BA pairwise PK，以及 Bradley–Terry 模型估计稳定排序与置信区间的数学边界"
status: "processed_with_gaps"
primary_topic: "能力评测与基准缺口"
topic_confidence: 0.8006
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
---

<a id="digest-df2e735d853fca16"></a>
# Chatbot Arena：基于人类偏好的大模型匿名成对评测与 Bradley–Terry 统计框架

2024-03-07 · arXiv:2403.04132 · LMSYS / UC Berkeley (ICML 2024) · 有来源缺口

[本地原件归档](../../../raw/df2e735d853fca1657043c9315c9d01eceb471e0298d6c9cd738d19973545aec) · 固定材料版本 `digest-material-df2e735d853fca1657043c9315c9d01eceb471e0298d6c9cd738d19973545aec@1` · [一手原站](https://arxiv.org/abs/2403.04132)

> [!IMPORTANT]
> 用户关注点（TG）：解释主观审美与文风评测为何从 0–100 绝对打分转向 blind AB/BA pairwise PK，以及 Bradley–Terry 模型估计稳定排序与置信区间的数学边界

## 观点

- 观点：==开放域主观排序走双盲 pairwise 与 IPW Bradley–Terry 估计==，产出带置信区间排名（替代绝对打分）。
- 定义：Chatbot Arena 是 LMSYS 与 UC Berkeley 的众包盲测对战平台，借真实提问收集二元偏好并配自适应采样收敛榜单。
- 背景与归属：UC Berkeley、Stanford 与 UCSD 的 Wei-Lin Chiang 等 11 人（LMSYS 团队），arXiv:2403.04132，ICML 2024。

<!-- primary-visual-gallery:begin -->
![原论文 p.8 · Figure 6. Intervals for the BT coefficients as a function of the number of samples an…](assets/auto_pdf_df2e735d_fig6.webp)
![原论文 p.8 · Figure 7. Interval widths on the win matrix (upper figure) and on the BT coefficients…](assets/auto_pdf_df2e735d_fig7.webp)
<!-- primary-visual-gallery:end -->

## 静态基准失真迫使评测转向真实盲测流量

![原论文 p.7 · Figure 4. Model’s performance between Arena Bench and MT- Bench, showing an increased…](assets/auto_pdf_df2e735d_fig4.webp)

MMLU 等静态封闭基准暴露三重失真：题型缺少开放交互，题库易遭训练污染，难以区分前沿模型在真实对话里的细腻差异。Chiang 等构建 Chatbot Arena，接入真实众包流量持续采集人类偏好，再用统计估计锁定排序可信度。

- 累计规模：2023 年 4 月至 2024 年 1 月收集约 240,000（240K）票，来自逾 90,000（90K）名独立用户。覆盖 50 余个前沿闭源与开源模型（含 GPT-4、Claude、Gemini、LLaMA、Mistral）。
- 语种分布：横跨 100 多种语言，英语占 77%，中文占 5%，俄语、德语、西班牙语、法语、日语等各占不足 2%。
- Pairwise comparison（成对比较）：同一问题并行发给两个匿名模型，用户仅做左胜、右胜或平局三选一裁决，投票完成后才揭晓模型身份。
- Bradley–Terry（BT）模型：为每个模型赋予标量能力系数 ξ，假设模型 m 击败 m' 的概率等于 logistic 函数 `1 / (1 + exp(ξ_{m'} − ξ_m))`。
- Sandwich robust standard error（三明治稳健标准误）：Huber–Freedman 框架方差估计器，为 BT 系数构造大样本置信区间。
- Adaptive sampling（自适应采样）：告别均匀随机配对，按不确定性与信息增益抬高实力接近模型对的抽样概率，压低收敛所需票数。
- BERTopic：结合 OpenAI text-embedding-3-small 与 UMAP 低维投影的主题聚类管线，审计众包提问的多样性与覆盖面。

## 绝对打分放大尺度漂移，IPW-BT 锁定相对序

![原论文 p.4 · Figure 2. Win-rate (left) and battle count (right) between a subset of models in Chat…](assets/auto_pdf_df2e735d_fig2.webp)

![原论文 p.7 · Figure 5. Intervals for the BT coefficients with and without mul- tiplicity correctio…](assets/auto_pdf_df2e735d_fig5.webp)

主观审美与文风评测为何放弃 0–100 单点打分？打分者对「75 分」的心理锚点各不相同，缺少共同参照会放大校准漂移与方差。成对比较把绝对尺度问题化简为局部相对序数判断，评审者只需裁决同一输入下 A 比 B 好在哪里。盲测隔离品牌光环，AB/BA 槽位对称随机化抵消位置偏好。

BT 建模从归一化目标起步，逐步修正非均匀采样与不确定性区间：

- 群体目标函数：将一号模型固定为基准（`ξ_1 = 0`，消除平移不变性），最小化二元交叉熵（binary cross-entropy）求解系数向量 ξ。
- 逆概率加权 MLE（方程 7）：平台执行非均匀抽样后，每条样本 t 须乘以逆概率权重 `1 / P(A_t)`（IPW），确保有限样本估计无偏指向均匀分布下的群体排名。
- 置信区间对照：原文比较 pivot bootstrap（枢轴自助法，DiCiccio & Efron 1996）与 sandwich robust standard errors（Huber et al. 1967 / Freedman 2006）。Appendix A 模拟里 ==sandwich 区间在大样本下更窄，入选线上默认发布方案==。
- 近似排名输出：榜单同时报点估计分数与考虑估计误差后的近似排名区间（approximate ranking），防止把统计噪声误读成能力差距。

## O(M²) 算力耗散逼出自适应采样，紧缩半数选票

模型数量爬升至数十个后，全量两两配对呈 `O(M^2)` 组合爆炸。选票砸在悬殊对决上（如强模型反复击败弱模型），边际排序信息接近零。Chatbot Arena 按不确定性调度实力接近的模型对，Section 5 直接对决随机采样基线与自适应采样算法。

- 估计精度 0.3：随机采样耗用 17,200 份样本，自适应采样需 16,400 份 → ==随机基线多耗 5% 数据达到同等精度==。
- 估计精度 0.2：随机采样耗用 6,800 份样本，自适应采样仅需 4,400 份 → ==随机基线多耗 54% 数据==。
- 工程约束：自适应采样必须绑定逆概率加权 `1 / P(A_t)`，防止有偏分布扭曲 MLE 目标。新上线模型仍须配置探索保底概率，避免 `P(A_t)` 过小引发方差失控。

## 众包噪声可审计，专家对照在头部对决仍偏高

![原论文 p.6 · Figure 3. Similarity matrix of top-16 topic clusters. The number followed by the topi…](assets/auto_pdf_df2e735d_fig3.webp)

开放众包长期面临噪声、刷票与审美浅表化质疑，作者沿着提问多样性、专家一致性与异常流量三条防线给出实证。

- 提问多样性审计：BERTopic 聚类显示真实提示词横跨编程、数学、创意写作与日常问答等高区分度领域，避开静态题库枯竭。
- 两两一致率（Table 3，众包、专家与 GPT-4 裁判）：
  - Llama-2-13b 对战：Crowd vs 专家 1 为 72.8%，vs 专家 2 为 77.8%，vs GPT-4 为 75.6%。专家 1 vs 专家 2 为 89.8%，vs GPT-4 为 81.0%。专家 2 vs GPT-4 为 78.5%。
  - GPT-3.5-Turbo 对战：Crowd vs 专家 1 为 73.8%，vs 专家 2 为 83.1%，vs GPT-4 为 75.6%。专家 1 vs 专家 2 为 79.4%，vs GPT-4 为 76.3%。专家 2 vs GPT-4 为 79.3%。
- 胜率（win-rate）一致性对照（Table 4，GPT-4-Turbo 对阵基线模型）：

| 对战基线模型 | Arena 众包用户 | 专家 1 | 专家 2 | GPT-4 裁判 |
| --- | --- | --- | --- | --- |
| Llama-2-13b | 81.2% | 89.4% | 86.9% | 78.8% |
| GPT-3.5-Turbo-0613 | 76.3% | 82.5% | 89.4% | 79.4% |

- 方向一致但幅度有差：两场头部对决里，众包胜率（81.2% / 76.3%）与两位专家及 GPT-4 裁判同步偏向 GPT-4-Turbo。专家胜率最高升至 89.4%，折射专家对细微推理错误的惩罚更严厉。
- 异常 IP 与刷票审计：围绕库内 U 个唯一 IP 建立假设检验，将可疑测试用户的投票序列 `(H'_1, ..., H'_n)` 比照正常分布，筛出异常操控与机器人流量。

## BT 依赖四条硬前提，文风评测忌单点排先后

回到用户关注的文风评测选型：放弃 0–100 绝对打分源于跨评审者、跨时段缺少不变锚点，早期宽松、后期严苛的尺度漂移会毁掉可比性。blind AB/BA 双向交换槽位并屏蔽来源标签，直接抽取相对偏好并抵消顺序 bias。

落入统计建模时，Bradley–Terry 模型仍受四条硬数学边界约束：

- 传递性假设（transitivity）：偏好被压成一维标量 ξ。若文风存在循环偏好（A 胜 B、B 胜 C、C 胜 A），BT 会强行折中并丢掉多维信息。
- 图连通性前提：孤立模型或与主图断开的子集群无法锚定基准 `ξ_1 = 0`，缺少连通边时 MLE 解不唯一。
- 样本量与置信区间：模型胜率越贴近 50%，区分实力所需的有效对决越多 → 忽略 sandwich CI 或近似排名区间直接排先后，会把抽样误差误记为模型进步。
- 逆概率权重方差：非均匀自适应采样若令少数配对概率 `P(A_t)` 逼近零，`1 / P(A_t)` 会急剧放大估计器方差。

## 交叉核查与口径边界

- 本工作台核查：文中数据截至 2024 年 1 月，240K 票覆盖 50 余模型，英语占 77%，中文仅占 5%。单靠总榜推断中文写作审美存在结构性语种权重偏差。
- 本工作台核查：Table 4 专家对照只覆及两组悬殊头部对决（GPT-4-Turbo vs Llama-2-13b 与 GPT-3.5-Turbo）。该结果无法直接外推证明分差极小的顶尖文风对抗仍保持高专家一致性。

---

## 原文摘录与一手信源存证

> Large Language Models (LLMs) have unlocked new capabilities and applications; however, evaluating the alignment with human preferences still poses significant challenges.
> — 原文摘录，文字段落 1；证据 `digest-material-df2e735d853fca1657043c9315c9d01eceb471e0298d6c9cd738d19973545aec-excerpt-1@2`

> To address this issue, we introduce Chatbot Arena, an open platform for evaluating LLMs based on human preferences.
> — 原文摘录，文字段落 2；证据 `digest-material-df2e735d853fca1657043c9315c9d01eceb471e0298d6c9cd738d19973545aec-excerpt-2@2`

> . These developments underscore the potential of LLMs but also have raised concerns with respect to performance evaluation.
> — 原文摘录，文字段落 3；证据 `digest-material-df2e735d853fca1657043c9315c9d01eceb471e0298d6c9cd738d19973545aec-excerpt-3@2`

一手材料：

- Chatbot Arena: An Open Platform for Evaluating LLMs by Human Preference · LMSYS / UC Berkeley · [原站](https://arxiv.org/abs/2403.04132) · [主体档案：LMSYS Org](../entities/labs/LMSYS%20Org.md) / [主体档案：UC Berkeley EECS](../entities/labs/UC%20Berkeley%20EECS.md) · [本地原件](../../../raw/df2e735d853fca1657043c9315c9d01eceb471e0298d6c9cd738d19973545aec)
  材料版本 `digest-material-df2e735d853fca1657043c9315c9d01eceb471e0298d6c9cd738d19973545aec@2`；获取方式 `http_full_text`。
  > Large Language Models (LLMs) have unlocked new capabilities and applications; however, evaluating the alignment with human preferences still poses significant challenges. — 原文提取
  > To address this issue, we introduce Chatbot Arena, an open platform for evaluating LLMs based on human preferences. — 原文提取

归属与范围：绝对 0–100 打分在主观文风评测中缺乏稳定锚点且容易跨批漂移，blind AB/BA pairwise PK 把绝对刻度化约成无身份偏见的局部二元比较。用逆概率加权 Bradley–Terry（方程 7）配合 sandwich 稳健标准误即可获得稳定潜变量分数与置信区间，但必须守住四条边界：1）一维标量假设要求偏好近似传递；2）对比图必须连通；3）实力接近时仍需足够对决样本压窄置信区间；4）自适应采样须保护最小抽样概率以防逆概率权重放大方差。

来源缺口：

- `unverified_claim`：实体关系入库跳过 (Wei-Lin Chiang --affiliated\_with--\> UC Berkeley)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）
- `unverified_claim`：实体关系入库跳过 (Ion Stoica --affiliated\_with--\> UC Berkeley)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）
- `unverified_claim`：实体关系入库跳过 (LMSYS Org --produces--\> Chatbot Arena)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）

[返回赛道总览](../赛道总览.md#digest-df2e735d853fca16) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
