# MiniMax-AI

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 核心定位与说明：—
- 关联账号与官方入口：
  - github（MiniMax-AI）：[账号主页](https://github.com/MiniMax-AI) · 登记对象 `digest-publisher-818631375f9c4b35b5f2a32b`

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Google 和 MiniMax 同时把 SSD 放进推理链路：Agent 的 KV Cache 开始分层](../../blogs/Google%20%E5%92%8C%20MiniMax%20%E5%90%8C%E6%97%B6%E6%8A%8A%20SSD%20%E6%94%BE%E8%BF%9B%E6%8E%A8%E7%90%86%E9%93%BE%E8%B7%AF%EF%BC%9AAgent%20%E7%9A%84%20KV%20Cache%20%E5%BC%80%E5%A7%8B%E5%88%86%E5%B1%82.md)

2026-12-08 · 来源：Google Gemini API / MiniMax · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Google%20%E5%92%8C%20MiniMax%20%E5%90%8C%E6%97%B6%E6%8A%8A%20SSD%20%E6%94%BE%E8%BF%9B%E6%8E%A8%E7%90%86%E9%93%BE%E8%B7%AF%EF%BC%9AAgent%20%E7%9A%84%20KV%20Cache%20%E5%BC%80%E5%A7%8B%E5%88%86%E5%B1%82.md) · [微信原件](../../../../raw/1cd13a9af6885f59d67d2ef2398ad77c71bca19276742cfdd93c2e83f0851f67) · 固定版本 `digest-material-1cd13a9af6885f59d67d2ef2398ad77c71bca19276742cfdd93c2e83f0851f67@1`

> 12 月 7 日，Patrick Loeber 公布了 Gemini API 的一项缓存更新：Gemini 4 的隐式缓存可以从内存延伸到加密 SSD。

> MiniMax-AI/MFlashKV\[4\] 于 12 月 7 日以 MIT 许可证发布，当前仓库主要提供底层 4 KiB NVMe I/O 引擎，支持 NVIDIA CUDA SM90+ 和 Ascend 950 AIV。

关联一手材料：

- MiniMax-AI/MFlashKV: Accelerator-driven 4 KiB NVMe KV Cache I/O Engine（MiniMax）· [原站](https://github.com/MiniMax-AI/MFlashKV) · [本地原件](../../../../raw/a62b466f42c91e80f9cca0832a8fdbc849dae3f53f9dd783319afb849eab1887) · 版本 `digest-material-a62b466f42c91e80f9cca0832a8fdbc849dae3f53f9dd783319afb849eab1887@1`
  > MFlashKV lets accelerator kernels read and write 4 KiB blocks on an NVMe SSD. Each IoLink owns one NVMe I/O queue pair. Applications group requests by link and enqueue two stages on a native stream. — 原文提取
- MFlashKV: LLM Model and Storage Infrastructure Co-Design for High-Performance Sparse Attention Serving（MiniMax）· [原站](https://github.com/MiniMax-AI/MFlashKV/blob/main/docs/MFlashKV-MiniMax.pdf) · [本地原件](../../../../raw/023e8a974a84edf9a61f1d329aaee9f93d3d26ff7bff3c240b466fac84569266) · 版本 `digest-material-023e8a974a84edf9a61f1d329aaee9f93d3d26ff7bff3c240b466fac84569266@1`
- MiniMax-AI/MiniMax-M4（MiniMax）· [原站](https://github.com/MiniMax-AI/MiniMax-M4) · [本地原件](../../../../raw/dc0bba74a1f3f4a28f677a42b79ed390800b01f24d800b3b1071509aad47d60e) · 版本 `digest-material-dc0bba74a1f3f4a28f677a42b79ed390800b01f24d800b3b1071509aad47d60e@1`
  > higher throughput and lower latency than many smaller open-weight models running on GB300. — 原文提取


## 2. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：MFlashKV 官方 GitHub 仓库当前仅以 MIT 协议开源底层 4 KiB NVMe I/O 引擎（CUDA SM90+ 与 Ascend 950 AIV 初始化器及 mflashkv\_target.ko 内核模块），模型侧两层前瞻索引器、Softmax Pool 训练权重与 MiniMax-M4 完整推理栈尚未随仓公开。 [线索](https://github.com/MiniMax-AI/MFlashKV)（关联：[《Google 和 MiniMax 同时把 SSD 放进推理链路：Agent 的 KV Cache 开始分层》](../../blogs/Google%20%E5%92%8C%20MiniMax%20%E5%90%8C%E6%97%B6%E6%8A%8A%20SSD%20%E6%94%BE%E8%BF%9B%E6%8E%A8%E7%90%86%E9%93%BE%E8%B7%AF%EF%BC%9AAgent%20%E7%9A%84%20KV%20Cache%20%E5%BC%80%E5%A7%8B%E5%88%86%E5%B1%82.md)）
- `not_disclosed`：Google Gemini API 官方文档与 Patrick Loeber 公告未披露 Gemini 4 加密 SSD 持久化缓存层的单项目容量配额上限、硬件集群分布与读取延迟分位数，仅明确最长 12 小时的尽力而为（best-effort）保留策略。 [线索](https://ai.google.dev/gemini-api/docs/caching)（关联：[《Google 和 MiniMax 同时把 SSD 放进推理链路：Agent 的 KV Cache 开始分层》](../../blogs/Google%20%E5%92%8C%20MiniMax%20%E5%90%8C%E6%97%B6%E6%8A%8A%20SSD%20%E6%94%BE%E8%BF%9B%E6%8E%A8%E7%90%86%E9%93%BE%E8%B7%AF%EF%BC%9AAgent%20%E7%9A%84%20KV%20Cache%20%E5%BC%80%E5%A7%8B%E5%88%86%E5%B1%82.md)）
- `pending_verification`：MFlashKV 在 429 个 DeepSWE 会话（10 倍回放）及 768/1152/1920 并发下的吞吐与 TPOT 数据均来自 MiniMax 官方技术报告自测环境，截至 2026 年 12 月 8 日尚无第三方独立集群复现。 [线索](https://github.com/MiniMax-AI/MFlashKV/blob/main/docs/MFlashKV-MiniMax.pdf)（关联：[《Google 和 MiniMax 同时把 SSD 放进推理链路：Agent 的 KV Cache 开始分层》](../../blogs/Google%20%E5%92%8C%20MiniMax%20%E5%90%8C%E6%97%B6%E6%8A%8A%20SSD%20%E6%94%BE%E8%BF%9B%E6%8E%A8%E7%90%86%E9%93%BE%E8%B7%AF%EF%BC%9AAgent%20%E7%9A%84%20KV%20Cache%20%E5%BC%80%E5%A7%8B%E5%88%86%E5%B1%82.md)）
- `unavailable`：一手获取失败：Context caching - Gemini API | Google AI Studio (ValueError) [线索](https://ai.google.dev/gemini-api/docs/caching)（关联：[《Google 和 MiniMax 同时把 SSD 放进推理链路：Agent 的 KV Cache 开始分层》](../../blogs/Google%20%E5%92%8C%20MiniMax%20%E5%90%8C%E6%97%B6%E6%8A%8A%20SSD%20%E6%94%BE%E8%BF%9B%E6%8E%A8%E7%90%86%E9%93%BE%E8%B7%AF%EF%BC%9AAgent%20%E7%9A%84%20KV%20Cache%20%E5%BC%80%E5%A7%8B%E5%88%86%E5%B1%82.md)）

- [《Google 和 MiniMax 同时把 SSD 放进推理链路：Agent 的 KV Cache 开始分层》](../../blogs/Google%20%E5%92%8C%20MiniMax%20%E5%90%8C%E6%97%B6%E6%8A%8A%20SSD%20%E6%94%BE%E8%BF%9B%E6%8E%A8%E7%90%86%E9%93%BE%E8%B7%AF%EF%BC%9AAgent%20%E7%9A%84%20KV%20Cache%20%E5%BC%80%E5%A7%8B%E5%88%86%E5%B1%82.md)：已穿透定位并核验全部上游一手材料：Google Gemini API Context Caching 官方技术文档与 Patrick Loeber 2026 年 12 月 7 日更新公告、MiniMax-AI/MFlashKV GitHub 开源仓库（MIT 协议）与 35 页技术报告（MiniMax、北京大学、中国科学院大学联合发布），以及 MiniMax M4 官方技术博客与 GitHub 仓库。本工作台核查确认 MFlashKV 当前开源范围仅限底层 4 KiB NVMe I/O 引擎，且模型侧两层前瞻与 Softmax Pool 需约 420B token 继续训练恢复。
