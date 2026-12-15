# MiniMax-AI

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：MiniMax 官方 GitHub 开源组织账号
- 关联账号与官方入口：
  - github（MiniMax-AI）：[账号主页](https://github.com/MiniMax-AI) · 登记对象 `digest-publisher-818631375f9c4b35b5f2a32b` — MiniMax 官方 GitHub 开源组织账号

<!-- curated-profile:begin -->
MiniMax-AI 为大模型公司 MiniMax 的官方 GitHub 开源技术组织（github.com/MiniMax-AI），负责公开其旗舰基座模型与推理基础设施工程项目，涵盖 2.74T 总参数原生多模态 MoE 模型 MiniMax-M4 及稀疏注意力 SSD 分层 KV 存储引擎 MFlashKV（MIT 协议开源，提供 NVIDIA CUDA SM90+ 经 DOCA GPUNetIO 的 RoCEv2 单边 RDMA 后端、华为 Ascend 950 AIV 经 UDMA/URMA 的本地直驱后端与 Linux 内核模块 mflashkv_target.ko，适配 DapuStor、Samsung 与 Huawei 企业级 NVMe SSD）。
<!-- curated-profile:end -->

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Google Gemini 4 持久化隐式缓存与 MiniMax MFlashKV：长上下文 Agent 的 SSD KV 分层实证](../../blogs/Google%20%E5%92%8C%20MiniMax%20%E5%90%8C%E6%97%B6%E6%8A%8A%20SSD%20%E6%94%BE%E8%BF%9B%E6%8E%A8%E7%90%86%E9%93%BE%E8%B7%AF%EF%BC%9AAgent%20%E7%9A%84%20KV%20Cache%20%E5%BC%80%E5%A7%8B%E5%88%86%E5%B1%82.md)

2026-12-08 · 来源：Google Gemini API / MiniMax · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Google%20%E5%92%8C%20MiniMax%20%E5%90%8C%E6%97%B6%E6%8A%8A%20SSD%20%E6%94%BE%E8%BF%9B%E6%8E%A8%E7%90%86%E9%93%BE%E8%B7%AF%EF%BC%9AAgent%20%E7%9A%84%20KV%20Cache%20%E5%BC%80%E5%A7%8B%E5%88%86%E5%B1%82.md) · [微信原件](../../../../raw/1cd13a9af6885f59d67d2ef2398ad77c71bca19276742cfdd93c2e83f0851f67) · 固定版本 `digest-material-1cd13a9af6885f59d67d2ef2398ad77c71bca19276742cfdd93c2e83f0851f67@1`

> 12 月 7 日，Patrick Loeber 公布了 Gemini API 的一项缓存更新：Gemini 4 的隐式缓存可以从内存延伸到加密 SSD。

> MiniMax-AI/MFlashKV\[4\] 于 12 月 7 日以 MIT 许可证发布，当前仓库主要提供底层 4 KiB NVMe I/O 引擎，支持 NVIDIA CUDA SM90+ 和 Ascend 950 AIV。

关联一手材料：

- MiniMax-AI/MFlashKV: Accelerator-driven 4 KiB NVMe KV Cache I/O Engine（MiniMax）· [原站](https://github.com/MiniMax-AI/MFlashKV) · [本地原件](../../../../raw/a62b466f42c91e80f9cca0832a8fdbc849dae3f53f9dd783319afb849eab1887) · 版本 `digest-material-a62b466f42c91e80f9cca0832a8fdbc849dae3f53f9dd783319afb849eab1887@1`
  > MFlashKV lets accelerator kernels read and write 4 KiB blocks on an NVMe SSD. Each IoLink owns one NVMe I/O queue pair. Applications group requests by link and enqueue two stages on a native stream. — 原文提取
- MFlashKV: LLM Model and Storage Infrastructure Co-Design for High-Performance Sparse Attention Serving（MiniMax / 北京大学 / 中国科学院大学）· [原站](https://github.com/MiniMax-AI/MFlashKV/blob/main/docs/MFlashKV-MiniMax.pdf) · [本地原件](../../../../raw/294c3d5abba986c48e8318b8e4dc74e76677ad5f91efaff486263e66b1cf7359) · 版本 `digest-material-294c3d5abba986c48e8318b8e4dc74e76677ad5f91efaff486263e66b1cf7359@1`
  > Sparse attention makes long-context LLM inference tractable, yet multi-turn agent workflows still accumulate massive KV histories across tool calls and reasoning turns. — PDF p.1
- MiniMax-AI/MiniMax-M4（MiniMax）· [原站](https://github.com/MiniMax-AI/MiniMax-M4) · [本地原件](../../../../raw/dc0bba74a1f3f4a28f677a42b79ed390800b01f24d800b3b1071509aad47d60e) · 版本 `digest-material-dc0bba74a1f3f4a28f677a42b79ed390800b01f24d800b3b1071509aad47d60e@1`
  > higher throughput and lower latency than many smaller open-weight models running on GB300. — 原文提取

### [MiniMax MFlashKV：模型与分布式 SSD 协同稀疏注意力推理架构](../../blogs/%E5%88%9A%E5%88%9A%EF%BC%8CMiniMax%E5%BC%80%E6%BA%90MFlashKV%EF%BC%9AKV%E7%BC%93%E5%AD%98%E5%85%A8%E6%89%94%E8%BF%9BSSD%EF%BC%8C%E9%80%9F%E5%BA%A6%E5%B1%85%E7%84%B6%E6%89%93%E5%B9%B3%E5%85%A8HBM.md)

2026-12-07 · 来源：MiniMax / 北京大学 / 中国科学院大学 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E5%88%9A%E5%88%9A%EF%BC%8CMiniMax%E5%BC%80%E6%BA%90MFlashKV%EF%BC%9AKV%E7%BC%93%E5%AD%98%E5%85%A8%E6%89%94%E8%BF%9BSSD%EF%BC%8C%E9%80%9F%E5%BA%A6%E5%B1%85%E7%84%B6%E6%89%93%E5%B9%B3%E5%85%A8HBM.md) · [微信原件](../../../../raw/e593a16c8e68d6e666e3e93eae1fb7e07929d2bbbae021268b8e368b082fbdba) · 固定版本 `digest-material-e593a16c8e68d6e666e3e93eae1fb7e07929d2bbbae021268b8e368b082fbdba@1`

> MiniMax刚刚开源了一项新技术，把大模型的长文本KV缓存直接扔进廉价SSD，跑出来的推理速度却和昂贵的全HBM显存几乎一模一样。重要程度堪比 DeepSeek 那次 kv cache 开源的东西，堪称业界良心。

> 在768个会话并发的测试中，这套系统在中位数每个输出Token仅耗时14.2毫秒的情况下，吞吐量达到了全显存运行的99.3%。

关联一手材料：

- MiniMax-AI/MFlashKV: Accelerator-driven 4 KiB NVMe KV Cache I/O Engine（MiniMax）· [原站](https://github.com/MiniMax-AI/MFlashKV) · [本地原件](../../../../raw/a62b466f42c91e80f9cca0832a8fdbc849dae3f53f9dd783319afb849eab1887) · 版本 `digest-material-a62b466f42c91e80f9cca0832a8fdbc849dae3f53f9dd783319afb849eab1887@1`
  > MFlashKV lets accelerator kernels read and write 4 KiB blocks on an NVMe SSD. Each IoLink owns one NVMe I/O queue pair. Applications group requests by link and enqueue two stages on a native stream. — 原文提取
- MFlashKV: LLM Model and Storage Infrastructure Co-Design for High-Performance Sparse Attention Serving（MiniMax / 北京大学 / 中国科学院大学）· [原站](https://github.com/MiniMax-AI/MFlashKV/blob/main/docs/MFlashKV-MiniMax.pdf) · [本地原件](../../../../raw/294c3d5abba986c48e8318b8e4dc74e76677ad5f91efaff486263e66b1cf7359) · 版本 `digest-material-294c3d5abba986c48e8318b8e4dc74e76677ad5f91efaff486263e66b1cf7359@1`
  > Sparse attention makes long-context LLM inference tractable, yet multi-turn agent workflows still accumulate massive KV histories across tool calls and reasoning turns. — PDF p.1


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：MFlashKV 官方 GitHub 仓库当前仅以 MIT 协议开源底层 4 KiB NVMe I/O 引擎（CUDA SM90+ 与 Ascend 950 AIV 初始化器及 mflashkv\_target.ko 内核模块），模型侧两层前瞻索引器、Softmax Pool 训练权重与 MiniMax-M4 完整推理栈尚未随仓公开。 [线索](https://github.com/MiniMax-AI/MFlashKV)（关联：[《Google Gemini 4 持久化隐式缓存与 MiniMax MFlashKV：长上下文 Agent 的 SSD KV 分层实证》](../../blogs/Google%20%E5%92%8C%20MiniMax%20%E5%90%8C%E6%97%B6%E6%8A%8A%20SSD%20%E6%94%BE%E8%BF%9B%E6%8E%A8%E7%90%86%E9%93%BE%E8%B7%AF%EF%BC%9AAgent%20%E7%9A%84%20KV%20Cache%20%E5%BC%80%E5%A7%8B%E5%88%86%E5%B1%82.md)）
- `not_disclosed`：Google Gemini API 官方文档与 Patrick Loeber 公告未披露 Gemini 4 加密 SSD 持久化缓存层的单项目容量配额上限、硬件集群分布与读取延迟分位数，仅明确最长 12 小时的尽力而为（best-effort）保留策略。 [线索](https://ai.google.dev/gemini-api/docs/caching)（关联：[《Google Gemini 4 持久化隐式缓存与 MiniMax MFlashKV：长上下文 Agent 的 SSD KV 分层实证》](../../blogs/Google%20%E5%92%8C%20MiniMax%20%E5%90%8C%E6%97%B6%E6%8A%8A%20SSD%20%E6%94%BE%E8%BF%9B%E6%8E%A8%E7%90%86%E9%93%BE%E8%B7%AF%EF%BC%9AAgent%20%E7%9A%84%20KV%20Cache%20%E5%BC%80%E5%A7%8B%E5%88%86%E5%B1%82.md)）
- `pending_verification`：MFlashKV 在 429 个 DeepSWE 会话（10 倍回放）及 768/1152/1920 并发下的吞吐与 TPOT 数据均来自 MiniMax 官方技术报告自测环境，截至 2026 年 12 月 8 日尚无第三方独立集群复现。 [线索](https://github.com/MiniMax-AI/MFlashKV/blob/main/docs/MFlashKV-MiniMax.pdf)（关联：[《Google Gemini 4 持久化隐式缓存与 MiniMax MFlashKV：长上下文 Agent 的 SSD KV 分层实证》](../../blogs/Google%20%E5%92%8C%20MiniMax%20%E5%90%8C%E6%97%B6%E6%8A%8A%20SSD%20%E6%94%BE%E8%BF%9B%E6%8E%A8%E7%90%86%E9%93%BE%E8%B7%AF%EF%BC%9AAgent%20%E7%9A%84%20KV%20Cache%20%E5%BC%80%E5%A7%8B%E5%88%86%E5%B1%82.md)）
- `unavailable`：一手获取失败：Context caching - Gemini API | Google AI Studio (ValueError) [线索](https://ai.google.dev/gemini-api/docs/caching)（关联：[《Google Gemini 4 持久化隐式缓存与 MiniMax MFlashKV：长上下文 Agent 的 SSD KV 分层实证》](../../blogs/Google%20%E5%92%8C%20MiniMax%20%E5%90%8C%E6%97%B6%E6%8A%8A%20SSD%20%E6%94%BE%E8%BF%9B%E6%8E%A8%E7%90%86%E9%93%BE%E8%B7%AF%EF%BC%9AAgent%20%E7%9A%84%20KV%20Cache%20%E5%BC%80%E5%A7%8B%E5%88%86%E5%B1%82.md)）
- `unavailable`：MFlashKV GitHub 仓库当前仅在 MIT 协议下开源底层 4 KiB NVMe I/O 引擎（CUDA SM90+ 与 Ascend 950 AIV 初始化器、IoBatch/IoLink 运行时及 mflashkv\_target.ko 内核模块），模型侧两层前瞻索引器、Softmax Pool 探针权重、跨层全局 exact-LRU 缓存规划器及 MiniMax-M4 完整推理栈与权重尚未随仓公开；文内引用的 MSA2 技术报告（Lai et al., 2026a）亦未附带公开 URL。 [线索](https://github.com/MiniMax-AI/MFlashKV)（关联：[《MiniMax MFlashKV：模型与分布式 SSD 协同稀疏注意力推理架构》](../../blogs/%E5%88%9A%E5%88%9A%EF%BC%8CMiniMax%E5%BC%80%E6%BA%90MFlashKV%EF%BC%9AKV%E7%BC%93%E5%AD%98%E5%85%A8%E6%89%94%E8%BF%9BSSD%EF%BC%8C%E9%80%9F%E5%BA%A6%E5%B1%85%E7%84%B6%E6%89%93%E5%B9%B3%E5%85%A8HBM.md)）
- `pending_verification`：429 个 DeepSWE 会话（10 倍复制回放、51,225 次请求）、1,533 条解码轨迹测试及 768 至 1,920 并发下的吞吐与 TPOT 数据均来自 MiniMax 内部集群回放测试，截至 2026 年 12 月 8 日尚无第三方独立复现；第 9 节提出的将 4 块 ×4 NVMe SSD 直连配对网卡 PCIe 交换机的 8-GPU 服务器硬件拓扑尚属设计提案，未提供实机测试数据。 [线索](https://github.com/MiniMax-AI/MFlashKV/blob/main/docs/MFlashKV-MiniMax.pdf)（关联：[《MiniMax MFlashKV：模型与分布式 SSD 协同稀疏注意力推理架构》](../../blogs/%E5%88%9A%E5%88%9A%EF%BC%8CMiniMax%E5%BC%80%E6%BA%90MFlashKV%EF%BC%9AKV%E7%BC%93%E5%AD%98%E5%85%A8%E6%89%94%E8%BF%9BSSD%EF%BC%8C%E9%80%9F%E5%BA%A6%E5%B1%85%E7%84%B6%E6%89%93%E5%B9%B3%E5%85%A8HBM.md)）
- `not_disclosed`：35 页技术报告未披露测试环境的具体 GPU 型号与单卡 HBM 显存容量、3 个 prefill 实例与 16 路 DP decode 实例的具体节点数配比、32 块低延迟 NVMe SSD 的具体型号与单盘标称 IOPS，以及约 420B token 两阶段续训所消耗的算力成本与完整超参数调度。 [线索](https://github.com/MiniMax-AI/MFlashKV/blob/main/docs/MFlashKV-MiniMax.pdf)（关联：[《MiniMax MFlashKV：模型与分布式 SSD 协同稀疏注意力推理架构》](../../blogs/%E5%88%9A%E5%88%9A%EF%BC%8CMiniMax%E5%BC%80%E6%BA%90MFlashKV%EF%BC%9AKV%E7%BC%93%E5%AD%98%E5%85%A8%E6%89%94%E8%BF%9BSSD%EF%BC%8C%E9%80%9F%E5%BA%A6%E5%B1%85%E7%84%B6%E6%89%93%E5%B9%B3%E5%85%A8HBM.md)）

- [《Google Gemini 4 持久化隐式缓存与 MiniMax MFlashKV：长上下文 Agent 的 SSD KV 分层实证》](../../blogs/Google%20%E5%92%8C%20MiniMax%20%E5%90%8C%E6%97%B6%E6%8A%8A%20SSD%20%E6%94%BE%E8%BF%9B%E6%8E%A8%E7%90%86%E9%93%BE%E8%B7%AF%EF%BC%9AAgent%20%E7%9A%84%20KV%20Cache%20%E5%BC%80%E5%A7%8B%E5%88%86%E5%B1%82.md)：已穿透定位并核验全部上游一手材料：Google Gemini API Context Caching 官方技术文档与 Patrick Loeber 2026 年 12 月 7 日更新公告、MiniMax-AI/MFlashKV GitHub 开源仓库（MIT 协议）与 35 页技术报告（MiniMax、北京大学、中国科学院大学联合发布），以及 MiniMax M4 官方技术博客与 GitHub 仓库。本工作台核查确认 MFlashKV 当前开源范围仅限底层 4 KiB NVMe I/O 引擎，且模型侧两层前瞻与 Softmax Pool 需约 420B token 继续训练恢复。
- [《MiniMax MFlashKV：模型与分布式 SSD 协同稀疏注意力推理架构》](../../blogs/%E5%88%9A%E5%88%9A%EF%BC%8CMiniMax%E5%BC%80%E6%BA%90MFlashKV%EF%BC%9AKV%E7%BC%93%E5%AD%98%E5%85%A8%E6%89%94%E8%BF%9BSSD%EF%BC%8C%E9%80%9F%E5%BA%A6%E5%B1%85%E7%84%B6%E6%89%93%E5%B9%B3%E5%85%A8HBM.md)：已完成 MFlashKV-MiniMax.pdf（35 页完整技术报告）及 GitHub 仓库（README.md、DESIGN.md、API\_IOLINK.md、target/README.md 与 target/mflashkv\_target.c）一手穿透取证；已与同日收录导读《Google 和 MiniMax 同时把 SSD 放进推理链路：Agent 的 KV Cache 开始分层》逐项交叉核对口径一致性，并将全量开源代码接口、两阶段续训恢复、LRU 池化与调度消融、跨节点传输微基准及 NIC 直连 SSD 拓扑提案补充归档。
