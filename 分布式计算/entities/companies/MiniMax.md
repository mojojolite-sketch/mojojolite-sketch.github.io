# MiniMax

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：—
- 关联账号与官方入口：
  - web（MiniMax）：[机构／作者主页](https://www.minimax.io/) · 登记对象 `digest-publisher-ddffe7df056e3cba5da2598d`

<!-- curated-profile:begin -->
MiniMax 为国内通用大模型创业公司，研发 M 系列大语言与多模态基座模型（含 MiniMax M2.1、M2.7 与 M3.1 Flash 等），提供面向开发者的 API 与编码代理工具（mcode）。在工作区跨赛道实证中，MiniMax M2.7 在 Factory 2026 年 4 月发布的 50 PR 代码审查基准取得 45.6% Mean F1 与低单次审查成本（0.15 美元/PR）；MiniMax M3.1 Flash 于 2026 年 12 月入围苏度科技（sudo robotics）基础技能 9 大语言模型物理执行验证，在商超取货（50 元购物卡剩 0.12 元）及自选麻辣烫 5 轮闭环配餐（415 克、满足主食与避油炸约束）中作为 S2 规划大脑完成真实机械臂执行联调。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Peking University](../labs/Peking%20University.md) · 合作 / 联合研发 · joint\_research（rule_verified/verified）
- → [University of Chinese Academy of Sciences](../labs/University%20of%20Chinese%20Academy%20of%20Sciences.md) · 合作 / 联合研发 · joint\_research（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Google Gemini 4 持久化隐式缓存与 MiniMax MFlashKV：长上下文 Agent 的 SSD KV 分层实证](../../blogs/Google%20%E5%92%8C%20MiniMax%20%E5%90%8C%E6%97%B6%E6%8A%8A%20SSD%20%E6%94%BE%E8%BF%9B%E6%8E%A8%E7%90%86%E9%93%BE%E8%B7%AF%EF%BC%9AAgent%20%E7%9A%84%20KV%20Cache%20%E5%BC%80%E5%A7%8B%E5%88%86%E5%B1%82.md)

2026-12-08 · 来源：Google Gemini API / MiniMax · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Google%20%E5%92%8C%20MiniMax%20%E5%90%8C%E6%97%B6%E6%8A%8A%20SSD%20%E6%94%BE%E8%BF%9B%E6%8E%A8%E7%90%86%E9%93%BE%E8%B7%AF%EF%BC%9AAgent%20%E7%9A%84%20KV%20Cache%20%E5%BC%80%E5%A7%8B%E5%88%86%E5%B1%82.md) · [微信原件](../../../../raw/1cd13a9af6885f59d67d2ef2398ad77c71bca19276742cfdd93c2e83f0851f67) · 固定版本 `digest-material-1cd13a9af6885f59d67d2ef2398ad77c71bca19276742cfdd93c2e83f0851f67@1`

> 12 月 7 日，Patrick Loeber 公布了 Gemini API 的一项缓存更新：Gemini 4 的隐式缓存可以从内存延伸到加密 SSD。

> MiniMax-AI/MFlashKV\[4\] 于 12 月 7 日以 MIT 许可证发布，当前仓库主要提供底层 4 KiB NVMe I/O 引擎，支持 NVIDIA CUDA SM90+ 和 Ascend 950 AIV。

关联一手材料：

- MiniMax M4: The Intelligence Frontier Under Compute Constraints（MiniMax）· [原站](https://www.minimax.io/blog/m4) · [本地原件](../../../../raw/f3a8880675db2ba5145b154033ad4b44b319573a9539ed2c5e1739aa5a388c90) · 版本 `digest-material-f3a8880675db2ba5145b154033ad4b44b319573a9539ed2c5e1739aa5a388c90@1`
  > Allow us to introduce MiniMax M4. Natively multimodal with 2.74 trillion total parameters, 66 billion active parameters per token, and a 1-million-token context window, it is the most intelligent model we have ever trained. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：MFlashKV 官方 GitHub 仓库当前仅以 MIT 协议开源底层 4 KiB NVMe I/O 引擎（CUDA SM90+ 与 Ascend 950 AIV 初始化器及 mflashkv\_target.ko 内核模块），模型侧两层前瞻索引器、Softmax Pool 训练权重与 MiniMax-M4 完整推理栈尚未随仓公开。 [线索](https://github.com/MiniMax-AI/MFlashKV)（关联：[《Google Gemini 4 持久化隐式缓存与 MiniMax MFlashKV：长上下文 Agent 的 SSD KV 分层实证》](../../blogs/Google%20%E5%92%8C%20MiniMax%20%E5%90%8C%E6%97%B6%E6%8A%8A%20SSD%20%E6%94%BE%E8%BF%9B%E6%8E%A8%E7%90%86%E9%93%BE%E8%B7%AF%EF%BC%9AAgent%20%E7%9A%84%20KV%20Cache%20%E5%BC%80%E5%A7%8B%E5%88%86%E5%B1%82.md)）
- `not_disclosed`：Google Gemini API 官方文档与 Patrick Loeber 公告未披露 Gemini 4 加密 SSD 持久化缓存层的单项目容量配额上限、硬件集群分布与读取延迟分位数，仅明确最长 12 小时的尽力而为（best-effort）保留策略。 [线索](https://ai.google.dev/gemini-api/docs/caching)（关联：[《Google Gemini 4 持久化隐式缓存与 MiniMax MFlashKV：长上下文 Agent 的 SSD KV 分层实证》](../../blogs/Google%20%E5%92%8C%20MiniMax%20%E5%90%8C%E6%97%B6%E6%8A%8A%20SSD%20%E6%94%BE%E8%BF%9B%E6%8E%A8%E7%90%86%E9%93%BE%E8%B7%AF%EF%BC%9AAgent%20%E7%9A%84%20KV%20Cache%20%E5%BC%80%E5%A7%8B%E5%88%86%E5%B1%82.md)）
- `pending_verification`：MFlashKV 在 429 个 DeepSWE 会话（10 倍回放）及 768/1152/1920 并发下的吞吐与 TPOT 数据均来自 MiniMax 官方技术报告自测环境，截至 2026 年 12 月 8 日尚无第三方独立集群复现。 [线索](https://github.com/MiniMax-AI/MFlashKV/blob/main/docs/MFlashKV-MiniMax.pdf)（关联：[《Google Gemini 4 持久化隐式缓存与 MiniMax MFlashKV：长上下文 Agent 的 SSD KV 分层实证》](../../blogs/Google%20%E5%92%8C%20MiniMax%20%E5%90%8C%E6%97%B6%E6%8A%8A%20SSD%20%E6%94%BE%E8%BF%9B%E6%8E%A8%E7%90%86%E9%93%BE%E8%B7%AF%EF%BC%9AAgent%20%E7%9A%84%20KV%20Cache%20%E5%BC%80%E5%A7%8B%E5%88%86%E5%B1%82.md)）
- `unavailable`：一手获取失败：Context caching - Gemini API | Google AI Studio (ValueError) [线索](https://ai.google.dev/gemini-api/docs/caching)（关联：[《Google Gemini 4 持久化隐式缓存与 MiniMax MFlashKV：长上下文 Agent 的 SSD KV 分层实证》](../../blogs/Google%20%E5%92%8C%20MiniMax%20%E5%90%8C%E6%97%B6%E6%8A%8A%20SSD%20%E6%94%BE%E8%BF%9B%E6%8E%A8%E7%90%86%E9%93%BE%E8%B7%AF%EF%BC%9AAgent%20%E7%9A%84%20KV%20Cache%20%E5%BC%80%E5%A7%8B%E5%88%86%E5%B1%82.md)）

- [《Google Gemini 4 持久化隐式缓存与 MiniMax MFlashKV：长上下文 Agent 的 SSD KV 分层实证》](../../blogs/Google%20%E5%92%8C%20MiniMax%20%E5%90%8C%E6%97%B6%E6%8A%8A%20SSD%20%E6%94%BE%E8%BF%9B%E6%8E%A8%E7%90%86%E9%93%BE%E8%B7%AF%EF%BC%9AAgent%20%E7%9A%84%20KV%20Cache%20%E5%BC%80%E5%A7%8B%E5%88%86%E5%B1%82.md)：已穿透定位并核验全部上游一手材料：Google Gemini API Context Caching 官方技术文档与 Patrick Loeber 2026 年 12 月 7 日更新公告、MiniMax-AI/MFlashKV GitHub 开源仓库（MIT 协议）与 35 页技术报告（MiniMax、北京大学、中国科学院大学联合发布），以及 MiniMax M4 官方技术博客与 GitHub 仓库。本工作台核查确认 MFlashKV 当前开源范围仅限底层 4 KiB NVMe I/O 引擎，且模型侧两层前瞻与 Softmax Pool 需约 420B token 继续训练恢复。
