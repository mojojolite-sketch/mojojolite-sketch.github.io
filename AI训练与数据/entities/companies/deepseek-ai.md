# deepseek-ai

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：—
- 关联账号与官方入口：
  - Hugging Face（deepseek-ai）：[账号主页](https://huggingface.co/deepseek-ai) · 登记对象 `digest-publisher-c5a979f1361baba003383a01`

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [deepseek-ai/DeepSpec — DeepSpec: 投机解码草稿模型全栈训练与评测代码库](../../blogs/deepseek-ai_DeepSpec%20%E2%80%94%20DeepSpec_%20%E6%8A%95%E6%9C%BA%E8%A7%A3%E7%A0%81%E8%8D%89%E7%A8%BF%E6%A8%A1%E5%9E%8B%E5%85%A8%E6%A0%88%E8%AE%AD%E7%BB%83%E4%B8%8E%E8%AF%84%E6%B5%8B%E4%BB%A3%E7%A0%81%E5%BA%93.md)

2026-07-09 · 来源：DeepSeek（深度求索） · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/deepseek-ai_DeepSpec%20%E2%80%94%20DeepSpec_%20%E6%8A%95%E6%9C%BA%E8%A7%A3%E7%A0%81%E8%8D%89%E7%A8%BF%E6%A8%A1%E5%9E%8B%E5%85%A8%E6%A0%88%E8%AE%AD%E7%BB%83%E4%B8%8E%E8%AF%84%E6%B5%8B%E4%BB%A3%E7%A0%81%E5%BA%93.md) · [微信原件](../../../../raw/da5c0cbc53e8fd1da48a6801004c0f36fda995ebffb717c6e88c1689c58695a3) · 固定版本 `digest-material-da5c0cbc53e8fd1da48a6801004c0f36fda995ebffb717c6e88c1689c58695a3@1`

> GitHub 仓库更新：DeepSpec: a full-stack codebase for training and evaluating speculative decoding algorithms (Stars: 7363, Language: Python)

关联一手材料：

- deepseek-ai/DeepSpec — DeepSpec: a full-stack codebase for training and evaluating speculative decoding algorithms（DeepSeek-AI）· [原站](https://github.com/deepseek-ai/DeepSpec) · [本地原件](../../../../raw/8e6734e0b40f5ac43f7525251fc44189e96948d210266033c9a719c4540a16bb) · 版本 `digest-material-8e6734e0b40f5ac43f7525251fc44189e96948d210266033c9a719c4540a16bb@1`
  > DeepSpec is a full-stack codebase for training and evaluating draft models for speculative decoding. It contains data preparation utilities, draft model implementations, training code, and evaluation scripts. — 原文提取


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：DeepSpec 仓库公开了 non-thinking 模式下的 Qwen3 与 Gemma4 草稿模型训练配置及权重，未完整开源论文第五节线上生产环境使用的 3 层 MoE 架构 DSpark 推理引擎内部实现与私有生产流量分布细节。 [线索](https://github.com/deepseek-ai/DeepSpec)（关联：[《deepseek-ai/DeepSpec — DeepSpec: 投机解码草稿模型全栈训练与评测代码库》](../../blogs/deepseek-ai_DeepSpec%20%E2%80%94%20DeepSpec_%20%E6%8A%95%E6%9C%BA%E8%A7%A3%E7%A0%81%E8%8D%89%E7%A8%BF%E6%A8%A1%E5%9E%8B%E5%85%A8%E6%A0%88%E8%AE%AD%E7%BB%83%E4%B8%8E%E8%AF%84%E6%B5%8B%E4%BB%A3%E7%A0%81%E5%BA%93.md)）

- [《deepseek-ai/DeepSpec — DeepSpec: 投机解码草稿模型全栈训练与评测代码库》](../../blogs/deepseek-ai_DeepSpec%20%E2%80%94%20DeepSpec_%20%E6%8A%95%E6%9C%BA%E8%A7%A3%E7%A0%81%E8%8D%89%E7%A8%BF%E6%A8%A1%E5%9E%8B%E5%85%A8%E6%A0%88%E8%AE%AD%E7%BB%83%E4%B8%8E%E8%AF%84%E6%B5%8B%E4%BB%A3%E7%A0%81%E5%BA%93.md)：已直接核验 GitHub 仓库 deepseek-ai/DeepSpec 的 README.md、scripts/data/README.md、Hugging Face 开源的 12 个草稿模型权重，以及仓库引用的配套一手论文 arXiv:2607.05147（DSpark，2026-07-06 提交），完成算法机制、存储开销与评测数据口径核对。
