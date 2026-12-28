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

- 观点：==开放域主观排序应采用双盲 pairwise 对比与逆概率加权 Bradley–Terry 估计（替代单点绝对打分）==，直接产出带置信区间的潜变量排名。
- 定义：==Chatbot Arena 是 LMSYS 与 UC Berkeley 的众包盲测对战平台==，以真实提问收集二元偏好并配自适应采样收敛榜单。
- 背景与归属：UC Berkeley（LMSYS）、Stanford 与 UCSD（Wei-Lin Chiang 等 11 人），arXiv:2403.04132（ICML 2024）。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1. Classification of LLM benchmarks: We categorize along two dimensions: wheth…](assets/auto_pdf_df2e735d_fig1.webp)
![原论文 p.4 · Figure 2. Win-rate (left) and battle count (right) between a subset of models in Chat…](assets/auto_pdf_df2e735d_fig2.webp)
![原论文 p.6 · Figure 3. Similarity matrix of top-16 topic clusters. The number followed by the topi…](assets/auto_pdf_df2e735d_fig3.webp)
![原论文 p.7 · Figure 4. Model’s performance between Arena Bench and MT- Bench, showing an increased…](assets/auto_pdf_df2e735d_fig4.webp)
![原论文 p.7 · Figure 5. Intervals for the BT coefficients with and without mul- tiplicity correctio…](assets/auto_pdf_df2e735d_fig5.webp)
![原论文 p.8 · Figure 6. Intervals for the BT coefficients as a function of the number of samples an…](assets/auto_pdf_df2e735d_fig6.webp)
![原论文 p.8 · Figure 7. Interval widths on the win matrix (upper figure) and on the BT coefficients…](assets/auto_pdf_df2e735d_fig7.webp)
<!-- primary-visual-gallery:end -->

## 命题界定、主旨定义与操作框架

MMLU 等静态封闭基准存在三大失真：题型缺乏开放交互性、容易遭遇训练数据污染、难以区分前沿模型在真实对话中的细腻体验差异。Chiang 等提出 Chatbot Arena，用真实众包流量持续收集人类偏好，配套统计估计框架保证排序可信。

- 关键术语定义（首次出现）：
  - Pairwise comparison（成对比较）：同一问题同时交给两个匿名模型生成回复，用户只做三选一偏好裁决（左胜 / 右胜 / 平局），揭晓模型身份置于投票完成后。
  - Bradley–Terry（BT）模型：成对比较的概率统计模型，为每个模型赋予标量能力系数 ξ，假设模型 m 击败 m' 的概率等于 logistic 函数 1 / (1 + exp(ξ_{m'} − ξ_m))。
  - Sandwich robust standard error（三明治稳健标准误）：Huber–Freedman 框架下的方差估计器，用于为 BT 系数构造大样本置信区间。
  - Active / Adaptive sampling（自适应采样）：不再均匀随机配对模型，按不确定性与信息增益动态提高实力接近模型对的抽样概率，降低收敛所需投票量。
  - BERTopic：结合 OpenAI text-embedding-3-small 与 UMAP 降维的主题聚类管线，用于审计众包提问的多样性与覆盖面。
- 平台数据规模与分布（2023 年 4 月至 2024 年 1 月）：
  - 累计投票约 240,000（240K）票，来自逾 90,000（90K）名独立用户。
  - 覆盖 50 余个前沿闭源与开源模型（含 GPT-4、Claude、Gemini、LLaMA、Mistral）。
  - 跨 100 多种语言：英语占 77%，中文占 5%，俄语、德语、西班牙语、法语、日语等各占不足 2%。

## 从绝对打分转向 Blind Pairwise 与 Bradley–Terry 数学框架

为什么主观审美与文风评测放弃 0–100 单点打分？不同打分者对「75 分」的心理锚点尺度不一致，缺乏参照系会放大校准漂移与方差；成对比较把绝对尺度问题降维成局部相对序数判断，只需要判别「同一输入下 A 比 B 好在哪里」。在盲测前提下，模型品牌光环被隔离，且可对输入槽位做 AB/BA 对称随机化以抵消位置偏好。

BT 模型的核心统计建模流程：

- 群体目标函数：以第一号模型作为基准规范化（ξ_1 = 0，消除整体平移不变性），求解最小化二元交叉熵（binary cross-entropy）的 BT 系数向量 ξ。
- 逆概率加权 MLE（方程 7）：由于平台执行非均匀采样，估计时对每条样本 t 施加 1 / P(A_t) 的逆概率权重（IPW），保证有限样本估计依然无偏指向均匀分布下的真实群体排名。
- 置信区间构造比较：原文对比 pivot bootstrap（枢轴自助法，DiCiccio & Efron 1996）与 sandwich robust standard errors（Huber et al. 1967 / Freedman 2006）两类方法 → 在 Appendix A 模拟实验中 ==sandwich 置信区间在大样本下宽度更窄，被选为线上默认发布方案==。
- 近似排名输出：榜单不仅报点估计分数，同步给出考虑估计不确定性后的近似排名区间（approximate ranking），避免将统计噪声误读为实质差距。

## 自适应采样：用更少投票达到相同精度

当模型数量升至数十个，全量两两配对呈 O(M^2) 组合爆炸；把选票浪费在悬殊对决（如强模型反复击败弱模型）几乎不增加排序信息。Chatbot Arena 依据不确定性集中调度实力接近的模型对，并在 Section 5 对比随机采样基线与自适应采样算法。

- 估计精度 0.3（原文实验报告）：随机采样需要 17,200 份样本，自适应采样需要 16,400 份样本 → ==随机基线多消耗 5% 数据达到同等精度==。
- 估计精度 0.2（原文同段实验）：随机采样需要 6,800 份样本，自适应采样仅需 4,400 份样本 → ==随机基线多消耗 54% 数据==。
- 工程约束：自适应采样必须配合逆概率加权（1 / P(A_t)）才能避免有偏分布扭曲 MLE 目标；同时对新上线模型需设置探索保底概率，防止 P(A_t) 过小导致方差爆炸。

## 众包可信度：主题多样性、专家一致性与异常审计

开放众包平台最大的质疑来自噪音、水军刷票与审美浅表化。作者从三个维度建立实证防线：

- 提问多样性审计：借助 BERTopic 对用户真实提示词做嵌入聚类，证明众包问题横跨编程、数学、创意写作与日常问答等高区分度领域，避免静态基准题库枯竭。
- 众包与专家及 GPT-4 裁判两两一致率（Table 3）：
  - Llama-2-13b 对战：Crowd vs 专家 1 为 72.8%、vs 专家 2 为 77.8%、vs GPT-4 为 75.6%；专家 1 vs 专家 2 为 89.8%、vs GPT-4 为 81.0%；专家 2 vs GPT-4 为 78.5%。
  - GPT-3.5-Turbo 对战：Crowd vs 专家 1 为 73.8%、vs 专家 2 为 83.1%、vs GPT-4 为 75.6%；专家 1 vs 专家 2 为 79.4%、vs GPT-4 为 76.3%；专家 2 vs GPT-4 为 79.3%。
- 专家与 GPT-4 裁判一致性对照（Table 4，GPT-4-Turbo 对阵基线模型的胜率）：

| 对战基线模型 | Arena 众包用户 | 专家 1 | 专家 2 | GPT-4 裁判 |
| --- | --- | --- | --- | --- |
| Llama-2-13b | 81.2% | 89.4% | 86.9% | 78.8% |
| GPT-3.5-Turbo-0613 | 76.3% | 82.5% | 89.4% | 79.4% |

- 众包与专家方向高度吻合：在 GPT-4-Turbo 对阵 Llama-2-13b 与 GPT-3.5-Turbo 两场代表性对战中，Arena 众包用户胜率（81.2% / 76.3%）与两位人类专家及 GPT-4 裁判均显著倾向 GPT-4-Turbo，但专家给出略高胜率（最高 89.4%），折射专家对细微推理错误的惩罚更严厉。
- 异常 IP 与恶意刷票检测：围绕数据库中 U 个唯一 IP 构建假设检验视角，把可疑测试用户的投票序列 (H'_1, ..., H'_n) 与正常分布对照，识别异常操控与机器人流量。

## 数学边界与工作台文风评测映射

回应用户关注点——主观审美与文风评测为何转向 blind AB/BA pairwise PK，以及 BT 模型的数学边界：

- 放弃 0–100 绝对打分的原因：绝对分数缺乏跨评审者与跨时段不变锚点，易产生尺度漂移（如早期宽松、后期严苛）；blind AB/BA 双向交换槽位并屏蔽来源标签，直接提取相对偏好并抵消顺序 bias。
- BT 模型的四条硬数学边界：
  - 传递性假设（transitivity）：假定偏好可压缩至一维标量 ξ；若文风存在循环偏好（如 A 胜 B、B 胜 C、C 胜 A），BT 会强行折中丢失多维信息。
  - 图连通性前提：任何孤立模型或与主图无交集的子集群均无法与基准模型 ξ_1=0 比较，缺乏连通边时 MLE 解不唯一。
  - 样本量与置信区间宽度：模型实力越接近（胜率贴近 50%），区分所需的有效对决数越高；忽略 sandwich CI / 近似排名区间直接排先后会把抽样误差当成进步。
  - 逆概率权重方差：非均匀自适应采样若使少数配对概率 P(A_t) 趋近零，1 / P(A_t) 会急剧放大估计器方差。

## 交叉核查与口径边界

- 本工作台核查：文中披露数据截至 2024 年 1 月（240K 票、50 余模型、77% 英语与 5% 中文），中文及其他非英语语种样本占比远低于英语，用单一总榜推断中文写作审美存在结构性语言权重偏差。
- 本工作台核查：Table 4 专家对照仅覆盖两组较悬殊的头部对决（GPT-4-Turbo vs Llama-2-13b 与 GPT-3.5-Turbo），尚不能直接外推证明众包在分差极小的顶尖文风对抗中同样具备高专家一致性。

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
