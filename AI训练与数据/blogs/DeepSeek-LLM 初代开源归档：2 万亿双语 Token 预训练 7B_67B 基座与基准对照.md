---
title: "DeepSeek-LLM 初代开源归档：2 万亿双语 Token 预训练 7B/67B 基座与基准对照"
type: blog_digest
sector: "AI训练与数据"
source: "DeepSeek（GitHub）"
published_at: "2024-02-04"
raw_sha256: "7f841291ee58f9a168d76367d4dff605c492b6fba39ee97750294df0a796a42b"
material_version: "digest-material-7f841291ee58f9a168d76367d4dff605c492b6fba39ee97750294df0a796a42b@1"
origin_url: "https://github.com/deepseek-ai/DeepSeek-LLM"
trigger_source: "DeepSeek（深度求索）"
trigger_url: "https://github.com/deepseek-ai/DeepSeek-LLM"
trigger_title: "deepseek-ai/DeepSeek-LLM — DeepSeek LLM: Let there be answers"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "能力评测与基准缺口"
secondary_topics: ["架构、表征与缩放定律"]
topic_confidence: 0.6732
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
---

<a id="digest-7f841291ee58f9a1"></a>
# DeepSeek-LLM 初代开源归档：2 万亿双语 Token 预训练 7B/67B 基座与基准对照

2024-02-04 · DeepSeek（GitHub） · 有来源缺口

[本地原件归档](../../../raw/7f841291ee58f9a168d76367d4dff605c492b6fba39ee97750294df0a796a42b) · 固定材料版本 `digest-material-7f841291ee58f9a168d76367d4dff605c492b6fba39ee97750294df0a796a42b@1` · [一手原站](https://github.com/deepseek-ai/DeepSeek-LLM)

## 观点

- 观点：==DeepSeek LLM 67B 在 2 万亿中英双语 Token 上从头训练，基座多项中英文基准全面优于 LLaMA-2 70B==。
- 定义：DeepSeek 早期开源的 7B/67B 基座与对话双语大模型（MIT 代码协议）；缺口为评测依托非开源内部框架且后续已被更新代际迭代。
- 背景与归属：DeepSeek（深度求索，GitHub 归档 2024-02-04，7,277 Stars / 1,163 Forks）。

## 旧范式痛点与工程基线对照

早期开源大语言模型社区以 LLaMA-2 为主要基线，但在中英双语能力与代码/数学推理上存在明显短板：

- 英文偏科痛点：LLaMA-2-70B 在中文知识问答与本土考试基准上表现明显偏弱（如 CMMLU 中文综合评估集仅 53.1 分，自建 Chinese QA 仅 50.2 分），难以直接支撑高质量中文场景。
- 基准污染与过拟合痛点：单纯汇报公开静态榜单难以判断模型是否背题，缺少「从未见过的新考题」（Never Seen Before Exam，如匈牙利全国高中数学决赛 33 题人工阅卷与新近 LeetCode Contest 编程竞赛题）检验泛化能力。

DeepSeek LLM（DeepSeek-LLM，含 7B 与 67B 的 Base 与 Chat 版本）从头在 2 万亿中英双语 Token 上完成预训练，并开源 HuggingFace 权重与配套分词器（Tokenizer / AutoTokenizer 自动加载分词器，用于将文本切分为模型 Token），同时在长文本或高显存推理时仍受常规 GPU 显存溢出（OOM）约束：

## 67B / 7B 基座与 LLaMA-2 官方基准对照

| 模型（内部 hai-llm 框架） | HellaSwag (0-shot) | TriviaQA (5-shot) | MMLU 综合理解 (5-shot) | GSM8K 数学 (8-shot) | HumanEval 代码 (0-shot) | BBH (3-shot) | CEval (5-shot) | CMMLU (5-shot) | Chinese QA (5-shot) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| LLaMA-2-7B | 75.6 | 63.8 | 45.8 | 15.5 | 14.6 | 38.5 | 33.9 | 32.6 | 21.5 |
| DeepSeek LLM 7B Base | 75.4 | 59.7 | 48.2 | 17.4 | 26.2 | 39.5 | 45.0 | 47.2 | 78.0 |
| LLaMA-2-70B | 84.0 | 79.5 | 69.0 | 58.4 | 28.7 | 62.9 | 51.4 | 53.1 | 50.2 |
| DeepSeek LLM 67B Base | 84.0 | 78.9 | 71.3 | 63.4 | 42.7 | 68.7 | 66.1 | 70.8 | 87.6 |

- 跨语言与推理跃升 → 在 2 万亿中英双语 Token 上从头训练 67B 参数规模 → ==相比 LLaMA-2-70B，MMLU +2.3、GSM8K +5.0、HumanEval +14.0、CMMLU +17.7、Chinese QA +37.4==（失效边界：TriviaQA 略低 0.6 分，且测试基于非开源内部框架 hai-llm，转为 HuggingFace 权重后分数或有轻微波动）。
- 抗污染验证机制 → 引入匈牙利高中数学决赛（33 题人工打分，并修正初版 16/17/18 题低分统计误差）等新鲜考题 → ==验证模型非单纯死记静态榜单==（失效边界：该仓库为 2024 年 2 月初代开源快照，模型协议单独受 Model Agreement 约束）。

---

## 原文摘录与一手信源存证

一手材料：

- deepseek-ai/DeepSeek-LLM — DeepSeek LLM: Let there be answers · DeepSeek（GitHub） · [原站](https://github.com/deepseek-ai/DeepSeek-LLM) · [主体档案：DeepSeek（深度求索）](../entities/companies/DeepSeek%EF%BC%88%E6%B7%B1%E5%BA%A6%E6%B1%82%E7%B4%A2%EF%BC%89.md) · [本地原件](../../../raw/9db8e5c9651e4e82404f197a27efe92bf74a673d2f2f6241d656fafe82847aee)
  材料版本 `digest-material-9db8e5c9651e4e82404f197a27efe92bf74a673d2f2f6241d656fafe82847aee@1`；获取方式 `http_full_text`。
  > Introducing DeepSeek LLM, an advanced language model comprising 67 billion parameters. It has been trained from scratch on a vast dataset of 2 trillion tokens in both English and Chinese. — 原文提取
  > - Superior General Capabilities: DeepSeek LLM 67B Base outperforms Llama2 70B Base in areas such as reasoning, coding, math, and Chinese comprehension. — 原文提取

归属与范围：已离线读取本地 GitHub README 快照（23,225 bytes / 23,189 字），核对基座 9 项中英基准对比表与抗污染数学考题修正说明；评测依托非开源内部 hai-llm 框架。

来源缺口：

- `not_disclosed`：仓库 README 声明基座评测分数基于非开源内部 hai-llm 框架得出，转换为 HuggingFace 权重后可能存在轻微差异；此外模型权重适用单独 Model Agreement 协议（代码为 MIT）。

[返回赛道总览](../赛道总览.md#digest-7f841291ee58f9a1) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
