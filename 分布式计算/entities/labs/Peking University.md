# Peking University

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏛️ 实验室、高校与机构平台 (Labs & Institutions)
- 定位与说明：北京大学公共卫生学院，第一作者 Jingsong Luo 与合作者 Wangnan Cao 所在机构
- 关联账号与官方入口：
  - Peking University（Peking University）：[机构／作者主页](https://www.pku.edu.cn/) · 登记对象 `digest-publisher-b26f74c5b62bab05aa1d448f` — 北京大学公共卫生学院，第一作者 Jingsong Luo 与合作者 Wangnan Cao 所在机构

<!-- curated-profile:begin -->
## 机构概况
- 主体定位：北京大学（Peking University，官网 [pku.edu.cn](https://www.pku.edu.cn/)），依托前沿计算研究中心（CFCS）等机构长期布局具身智能、三维感知与灵巧操作研究。
- 产学研关联：前沿计算研究中心助理教授、具身感知与交互实验室（EPIC Lab）负责人王鹤创办银河通用（Galbot），并与清华大学弋力团队合作提出 Humanoid-GPT 与 ALV 等人形全身控制框架。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← [MiniMax](../companies/MiniMax.md) · 合作 / 联合研发 · joint\_research（rule_verified/verified）
- ← [Galbot (银河通用)](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/companies/Galbot%20%28%E9%93%B6%E6%B2%B3%E9%80%9A%E7%94%A8%29.md) · 合作 / 联合研发 · joint\_research（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [刚刚，MiniMax开源MFlashKV：KV缓存全扔进SSD，速度居然打平全HBM](../../blogs/%E5%88%9A%E5%88%9A%EF%BC%8CMiniMax%E5%BC%80%E6%BA%90MFlashKV%EF%BC%9AKV%E7%BC%93%E5%AD%98%E5%85%A8%E6%89%94%E8%BF%9BSSD%EF%BC%8C%E9%80%9F%E5%BA%A6%E5%B1%85%E7%84%B6%E6%89%93%E5%B9%B3%E5%85%A8HBM.md)

2026-12-07 · 来源：MiniMax / 北京大学 / 中国科学院大学 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E5%88%9A%E5%88%9A%EF%BC%8CMiniMax%E5%BC%80%E6%BA%90MFlashKV%EF%BC%9AKV%E7%BC%93%E5%AD%98%E5%85%A8%E6%89%94%E8%BF%9BSSD%EF%BC%8C%E9%80%9F%E5%BA%A6%E5%B1%85%E7%84%B6%E6%89%93%E5%B9%B3%E5%85%A8HBM.md) · [微信原件](../../../../raw/e593a16c8e68d6e666e3e93eae1fb7e07929d2bbbae021268b8e368b082fbdba) · 固定版本 `digest-material-e593a16c8e68d6e666e3e93eae1fb7e07929d2bbbae021268b8e368b082fbdba@1`

> MiniMax刚刚开源了一项新技术，把大模型的长文本KV缓存直接扔进廉价SSD，跑出来的推理速度却和昂贵的全HBM显存几乎一模一样。重要程度堪比 DeepSeek 那次 kv cache 开源的东西，堪称业界良心。

> 在768个会话并发的测试中，这套系统在中位数每个输出Token仅耗时14.2毫秒的情况下，吞吐量达到了全显存运行的99.3%。

关联一手材料：

- MFlashKV: LLM Model and Storage Infrastructure Co-Design for High-Performance Sparse Attention Serving（MiniMax / 北京大学 / 中国科学院大学）· [原站](https://github.com/MiniMax-AI/MFlashKV/blob/main/docs/MFlashKV-MiniMax.pdf) · [本地原件](../../../../raw/294c3d5abba986c48e8318b8e4dc74e76677ad5f91efaff486263e66b1cf7359) · 版本 `digest-material-294c3d5abba986c48e8318b8e4dc74e76677ad5f91efaff486263e66b1cf7359@1`
  > Sparse attention makes long-context LLM inference tractable, yet multi-turn agent workflows still accumulate massive KV histories across tool calls and reasoning turns. — PDF p.1


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：MFlashKV GitHub 仓库当前仅在 MIT 协议下开源底层 4 KiB NVMe I/O 引擎（CUDA SM90+ 与 Ascend 950 AIV 初始化器、IoBatch/IoLink 运行时及 mflashkv\_target.ko 内核模块），模型侧两层前瞻索引器、Softmax Pool 探针权重、跨层全局 exact-LRU 缓存规划器及 MiniMax-M4 完整推理栈与权重尚未随仓公开；文内引用的 MSA2 技术报告（Lai et al., 2026a）亦未附带公开 URL。 [线索](https://github.com/MiniMax-AI/MFlashKV)（关联：[《刚刚，MiniMax开源MFlashKV：KV缓存全扔进SSD，速度居然打平全HBM》](../../blogs/%E5%88%9A%E5%88%9A%EF%BC%8CMiniMax%E5%BC%80%E6%BA%90MFlashKV%EF%BC%9AKV%E7%BC%93%E5%AD%98%E5%85%A8%E6%89%94%E8%BF%9BSSD%EF%BC%8C%E9%80%9F%E5%BA%A6%E5%B1%85%E7%84%B6%E6%89%93%E5%B9%B3%E5%85%A8HBM.md)）
- `pending_verification`：429 个 DeepSWE 会话（10 倍复制回放、51,225 次请求）、1,533 条解码轨迹测试及 768 至 1,920 并发下的吞吐与 TPOT 数据均来自 MiniMax 内部集群回放测试，截至 2026 年 12 月 8 日尚无第三方独立复现；第 9 节提出的将 4 块 ×4 NVMe SSD 直连配对网卡 PCIe 交换机的 8-GPU 服务器硬件拓扑尚属设计提案，未提供实机测试数据。 [线索](https://github.com/MiniMax-AI/MFlashKV/blob/main/docs/MFlashKV-MiniMax.pdf)（关联：[《刚刚，MiniMax开源MFlashKV：KV缓存全扔进SSD，速度居然打平全HBM》](../../blogs/%E5%88%9A%E5%88%9A%EF%BC%8CMiniMax%E5%BC%80%E6%BA%90MFlashKV%EF%BC%9AKV%E7%BC%93%E5%AD%98%E5%85%A8%E6%89%94%E8%BF%9BSSD%EF%BC%8C%E9%80%9F%E5%BA%A6%E5%B1%85%E7%84%B6%E6%89%93%E5%B9%B3%E5%85%A8HBM.md)）
- `not_disclosed`：35 页技术报告未披露测试环境的具体 GPU 型号与单卡 HBM 显存容量、3 个 prefill 实例与 16 路 DP decode 实例的具体节点数配比、32 块低延迟 NVMe SSD 的具体型号与单盘标称 IOPS，以及约 420B token 两阶段续训所消耗的算力成本与完整超参数调度。 [线索](https://github.com/MiniMax-AI/MFlashKV/blob/main/docs/MFlashKV-MiniMax.pdf)（关联：[《刚刚，MiniMax开源MFlashKV：KV缓存全扔进SSD，速度居然打平全HBM》](../../blogs/%E5%88%9A%E5%88%9A%EF%BC%8CMiniMax%E5%BC%80%E6%BA%90MFlashKV%EF%BC%9AKV%E7%BC%93%E5%AD%98%E5%85%A8%E6%89%94%E8%BF%9BSSD%EF%BC%8C%E9%80%9F%E5%BA%A6%E5%B1%85%E7%84%B6%E6%89%93%E5%B9%B3%E5%85%A8HBM.md)）

- [《刚刚，MiniMax开源MFlashKV：KV缓存全扔进SSD，速度居然打平全HBM》](../../blogs/%E5%88%9A%E5%88%9A%EF%BC%8CMiniMax%E5%BC%80%E6%BA%90MFlashKV%EF%BC%9AKV%E7%BC%93%E5%AD%98%E5%85%A8%E6%89%94%E8%BF%9BSSD%EF%BC%8C%E9%80%9F%E5%BA%A6%E5%B1%85%E7%84%B6%E6%89%93%E5%B9%B3%E5%85%A8HBM.md)：已完成 MFlashKV-MiniMax.pdf（35 页完整技术报告）及 GitHub 仓库（README.md、DESIGN.md、API\_IOLINK.md、target/README.md 与 target/mflashkv\_target.c）一手穿透取证；已与同日收录导读《Google 和 MiniMax 同时把 SSD 放进推理链路：Agent 的 KV Cache 开始分层》逐项交叉核对口径一致性，并将全量开源代码接口、两阶段续训恢复、LRU 池化与调度消融、跨节点传输微基准及 NIC 直连 SSD 拓扑提案补充归档。
