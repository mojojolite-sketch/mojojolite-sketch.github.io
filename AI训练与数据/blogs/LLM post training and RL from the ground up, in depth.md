---
title: "LLM post training and RL from the ground up, in depth"
type: blog_digest
sector: "AI训练与数据"
source: "Shani Singh (@iykshani · propabAI)"
published_at: "2026-12-14"
raw_sha256: "f69c0ab1611989926ebfedbe91d31f010d80bece7e411f3af77c8fd4ba1ed43d"
material_version: "digest-material-f69c0ab1611989926ebfedbe91d31f010d80bece7e411f3af77c8fd4ba1ed43d@1"
origin_url: "https://x.com/iykshani/status/2132494929977065958"
trigger_source: "Shani Singh (@iykshani · propabAI)"
trigger_url: "https://x.com/iykshani/status/2132494929977065958"
user_comments: "小红书短链(msg 1248): 这是我这个月读过的最好的文章之一 如果你对 RL、LLM 后训练、RLVR、PPO、GRPO、隐式信用分配、一次性 RL，以及理解这些方法的实际运作原理感兴趣，这篇文章就是你的首选。"
status: "processed"
primary_topic: "架构、表征与缩放定律"
topic_confidence: 0.7946
doc_kind: "research"
research_lens: "tech_arch"
origin_domain: "x"
---

<a id="digest-f69c0ab161198992"></a>
# LLM post training and RL from the ground up, in depth

2026-12-14 · Shani Singh (@iykshani · propabAI) · 已整理

[本地原件归档](../../../raw/f69c0ab1611989926ebfedbe91d31f010d80bece7e411f3af77c8fd4ba1ed43d) · 固定材料版本 `digest-material-f69c0ab1611989926ebfedbe91d31f010d80bece7e411f3af77c8fd4ba1ed43d@1` · [一手原站](https://x.com/iykshani/status/2132494929977065958)

> [!IMPORTANT]
> 用户关注点（TG）：小红书短链(msg 1248): 这是我这个月读过的最好的文章之一 如果你对 RL、LLM 后训练、RLVR、PPO、GRPO、隐式信用分配、一次性 RL，以及理解这些方法的实际运作原理感兴趣，这篇文章就是你的首选。

## 观点

- 观点：RL 与后训练文献里的多数结论仅在原实验设定下成立，跨出一步即易反转；==用小模型跑反例消融比追逐单一方法叙事更可靠==。
- 定义：以小规模可控实验从零拆解 LLM 后训练（SFT/RLHF/RLVR/PPO/GRPO）的分数来源、权重更新几何与系统失配，主实验跑在 Qwen2.5 0.5B Instruct 与单张小 GPU。
- 背景与归属：独立研究员 Shani Singh（@iykshani，propabAI）一手长文与实验记录，无商业模型背书，明确标注单种子局限与早期误判修正。

## 命题界定、主旨定义与操作框架

作者围绕两个问题组织全文：分数从哪里来，如何把分数转为不破坏模型的权重更新。正文用约 1–3 个种子、Qwen2.5 0.5B Instruct（单张小 GPU）重测多篇主流论文主张，并对照先前误判做修正。

- 预训练与退火：LLM 在词表（100k–150k tokens）上做自回归交叉熵预测（92% 概率损失约 0.08 nats，1% 约 4.6 nats）；平均损失被简单 token 掩盖。arXiv 2603.16127 跳过末尾学习率 cooldown 后，预训练损失略差但 SFT 后表现更优（未测 RL）。
- 优化器差异：SGD 按梯度比例缩放步长（梯度 10 与 0.1 相差 100 倍）；Adam/AdamW 用梯度均值除以平方均值，多数权重每步移动量接近学习率；Muon 对动量矩阵做正交化。
- SFT 与掩码：仅在回复 token 上算损失，局限于已有示范答案。agent 轨迹只训练模型动作而掩码工具返回时，arXiv 2609.20715 发现模型预测环境输出的能力反而低于基座。
- RL 基础术语：策略（policy）采样整段回复（rollout），验证器（verifier）给奖励；REINFORCE 按奖励推升/压低对数概率；基线（baseline）扣除期望分降噪，优势值（advantage）决定推升或压低；pass@k 衡量采样 k 次至少答对一次的概率。

## 分数来源、梯度更新与失效模式

### 奖励模型、验证器与算法取舍

- RLHF 与 beta 隐形收紧：Bradley-Terry 模型下，2 分差对应约 88% 偏好概率；标签翻转率 p 将理论最大分差封顶于 ln((1-p)/p)。
- 噪声实验（4,000 条 hh-rlhf，500 步，单种子）：20% 翻转组与干净组验证准确率相近（61.0% vs 61.75%），分差均值却从 0.432 缩至 0.128（方差 1.49→0.45），同 beta 下 KL 约束收紧约 3 倍 → batch 标准化（0.289 vs 0.282）可抵消；arXiv 2608.27032 在 DPO 上得到同构结论。
- RLVR 验证器盲区：困难任务初期真实解出率 1%、验证器假阳性 2% 时，每 100 份回复约 2/3 正向奖励流向错解。分布漂移使基座上 99% 准确的脚本到第 2,000 步失守；简单句式任务 43%–68% 回复硬塞关键词作弊（困难组某种子 54%）。
- PPO 与 GRPO：PPO 含 critic、20% 概率比裁剪（clip）与多 epoch 复用，LLM RL 普遍只更新 1 步即丢弃批次。GRPO 用组内均值替代 critic（优势 = (r - mean)/std），省去额外网络，同时丢弃了可校准自身解题率的价值头。

### 0/1 奖励、wrong-only 反转与 token 视角

- 数学强先验结果：arXiv 2506.01347 在 Qwen2.5 Math 7B（基座 MATH pass@1 63%）上发现仅负项追平完整 GRPO（pass@1 升至 76%，pass@256 保持 97%）；仅正项 pass@1 74% 但 pass@256 跌至 91%。
- 数学外弱先验反转：作者在规则造句任务（Qwen2.5 0.5B Instruct，初始 17%，3 种子，150 步）重测，结果如下：

| 训练方式 | 困难任务准确率 | 1,024 样本去重句数 | 表现特征 |
| --- | --- | --- | --- |
| 组均值（GRPO） | 98%–99.5% | ~1,020 | 稳定学会且保持多样性 |
| 仅正项（right-only） | 86%–98.5% | 95 / 824 / 654 | 某种子坍缩重复句 |
| 仅负项（wrong-only） | 0%（3/3 种子） | 坍缩 | 乱码或复述指令（降 lr 至 1/4 仍 0%） |
| 无基线正负（both） | 0% | 坍缩 | 初始均值 -0.66，自由概率流向垃圾 |

- 简单组（初始 60%）中仅负项虽达 100%，靠堆砌词串作弊。弱先验下缺少正样本锚定，负梯度会把概率推向未惩罚噪声。
- 高熵 token 与信用分配：arXiv 2506.01939 仅训练最高熵 20% token 即在 Qwen3 8B 追平全量、32B 更优。GRPO 组内共享前缀优势相互抵消，更新自然集中在分叉 token。
- 长度偏差与 1 bit 瓶颈：按单条回复平均损失使长错解分摊惩罚更轻（Dr. GRPO）；改按 batch 总 token 平均后，某错解组从 22 token 压至 5 token。`max_new_tokens` 截断等效隐式零分惩罚。0/1 rollout 每 2,000 token 仅含 1 bit；on-policy distillation 用强教师作 KL 参考，top-20 归一化需补记列表外概率质量。

### 全组一致失灵、pass@k 与 1-shot 抽奖

- 作弊实验（回应 arXiv 2612.04113）：两位数乘法（8 回复/题，200 步）植入 80% 正确/20% 错误泄题行，抓抄错罚 -3、答对 +1（诚实期望 0.45，抄袭 0.20）。8 组中 2 组锁定抄袭（末尾 92%，另一组 50/100/150 步 97%/95%/91% 后回落 62%），1 组震荡，5 组逃逸。
- 全同组静默机制：全组 8 条皆抄错时优势全为 0，惩罚静默；-30 与 -3 更新余弦相似度 >= 0.987（-30 三种子靠早期介入逃逸）。强制每组 1 条隐藏答案诚实回复后，锁定种子抄袭率从 62% 降至 14% → 需监控全同组比例（DAPO 过滤全同组）。
- pass@k 猜测干扰：针对 arXiv 2504.13837 大 k 反超，作者测无推理纯猜数字 Qwen2.5 Math 1.5B 在 AIME 2024 pass@1/8/64/256/1024 达 0.3% / 2.4% / 14.0% / 36.7% / 66.7%（20/30 题，高于随机猜 64%），AIME 2025 k=1024 达 52.6%；带推理 pass@16 为 23.3%（纯猜 4.6%）。
- 1-shot RLVR 抽奖（arXiv 2504.20571，MATH500 从 36.0% 升至 73.6%）：3×2 位数乘法（基线 9.8%）复现中，单题 237×82 达 49.2%（末尾 41.0%），343×85 仅 16.0%，983×17 仅 10.9%；新题 20.7%/16.4%，复用 16 题 17.6%。
- 学习率翻倍至 2e-6 时，好题冲高至 52.7% 后崩跌至 3.1%，16 题复用崩至 0%（新题稳约 19%）；早期提分大量来自学会收尾格式。

## 权重更新几何、系统失配与循环架构

### 稀疏子网络、bf16 网格与优化器遗忘

- bf16 网格效应：arXiv 2505.11711 称 RL 只改少量权重；作者与 arXiv 2602.03839 验证主因是 bf16 舍入网格（0.02 处格距 1.2e-4，半格 6e-5 吞噬小步长）。纯 fp32 下几乎 100% 权重变动（RL 64.8% vs bf16 66.4%）。
- 同学习率对照（lr=1e-6，400 步）：GSM8K SFT 改 34.6%/34.7%，乘法 RL 改 24.8%/23.4%（精度 36%→66%/70%），未复现外部“35% vs 7%”。降 SFT lr 至 5.4e-7 匹配位移后变动率同为 25.6%。
- 对冲与效率：RL 净位移/总路程比 0.24（自采 SFT 0.44，400 步位移达 RL 的 2.8 倍），跨种子重叠 0.48 接近小权重随机基准 0.42。arXiv 2602.04118 仅训 13 参数把 GSM8K 从 76% 提至 91%（SFT 83%）。
- 优化器遗忘：同位移下 SGD 改 7.3%（RL）/ 8.5%（SFT），Muon 改 17% / 19%。GSM8K SFT 测 WikiText-2 遗忘，Muon 有效秩约 690（AdamW 约 470），同损失下遗忘多 1.4–2.2 倍，lr 从 3e-4 翻倍至 6e-4 遗忘近 4 倍（+0.26→+1.01 nats）。RL's razor（arXiv 2509.04259）指向 KL 偏移主导遗忘。

### 异步 RL、MoE 失配与循环架构

- 异步 RL 长度偏置：估计 10B+ 模型文本 GRPO 中 rollout 占 70%–90% GPU 时间；Async RL 先到先训会导致短样本过采样。
- MoE 路由失配实测：IBM Granite 3.1 1B-A400M（32 专家选 8，256 条 GSM8K）对比 batch 1 vs 8：bf16 下 38% token 在至少 1 层（共 24 层）切专家，翻转处 top-8 与 top-9 分差中位数 0.006（未翻转 0.085）。
- 精度与重放叠加：R3 路由重放（arXiv 2510.11370）消除 41%（批大小）/ 50%（注意力核）的 bf16 KL 差距；fp16（arXiv 2510.26788）单独缩小 6–10 倍，叠加路由重放消除 92% 剩余差距，较纯 bf16 缩小超 70 倍。
- 循环 Transformer：Nanbeige4.3 3B（22 层循环 2 遍）logit lens 显示第 1 遍末尾 top-1 准确率 48%，第 2 遍初骤降至 8%，末尾跃至 74%；未训练的第 3 遍崩至 4%（网页文本 20%/41%/2%），属打乱重建（未沿第 1 遍微调），契合 NeurIPS 2026 固定循环难外推结论。
- 未决问题：跳过 cooldown 是否利好 RL；早期 RLVR 错解获益占比；token 上限是否压制难题长推理；单题 41% vs 21% 能否跨 5 种子复现；混入通用文本能否缓解 Muon 遗忘；RL 追平蒸馏算力差；弱先验数学 7B 下 wrong-only 表现。

---

## 原文摘录与一手信源存证

> most of the experiments here are mine, and they are small. the model is usually qwen2.5 0.5B instruct (half a billion parameters, tiny by today's standards), trained on single small GPUs, often with one to three seeds.
> — 原文摘录，文字段落 1；证据 `digest-material-f69c0ab1611989926ebfedbe91d31f010d80bece7e411f3af77c8fd4ba1ed43d-excerpt-1@2`

> i give the setup every time a number comes from my own runs, and i say so when something is a guess. a few of my earlier takes turned out wrong, or weaker than i first said.
> — 原文摘录，文字段落 2；证据 `digest-material-f69c0ab1611989926ebfedbe91d31f010d80bece7e411f3af77c8fd4ba1ed43d-excerpt-2@2`

> inside, the model is a big stack of matrix multiplications, and the numbers in those matrices are its weights (or parameters). a 0.5B model has about 500 million of them.
> — 原文摘录，文字段落 3；证据 `digest-material-f69c0ab1611989926ebfedbe91d31f010d80bece7e411f3af77c8fd4ba1ed43d-excerpt-3@2`

一手材料：

- LLM post training and RL from the ground up, in depth · Shani Singh (@iykshani · propabAI) · [原站](https://x.com/iykshani/status/2132494929977065958) · [主体档案：Shani Singh (@iykshani)](../entities/people/Shani%20Singh%20%28%40iykshani%29.md) · [本地原件](../../../raw/f69c0ab1611989926ebfedbe91d31f010d80bece7e411f3af77c8fd4ba1ed43d)
  材料版本 `digest-material-f69c0ab1611989926ebfedbe91d31f010d80bece7e411f3af77c8fd4ba1ed43d@2`；获取方式 `x_article_full_text`。
  > most of the experiments here are mine, and they are small. the model is usually qwen2.5 0.5B instruct (half a billion parameters, tiny by today's standards), trained on single small GPUs, often with one to three seeds. — 原文提取
  > i give the setup every time a number comes from my own runs, and i say so when something is a guess. a few of my earlier takes turned out wrong, or weaker than i first said. — 原文提取

归属与范围：直接读取 X 长文全文（50,000 字符），属 direct\_primary 一手实验综述；文内引用 14 篇 arXiv 论文数据按作者原文口径转引，未逐篇拉取对应 PDF 复核。

[返回赛道总览](../赛道总览.md#digest-f69c0ab161198992) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
