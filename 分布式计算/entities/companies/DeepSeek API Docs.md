# DeepSeek API Docs

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：—
- 关联账号与官方入口：
  - Web（DeepSeek API Docs）：[机构／作者主页](https://api-docs.deepseek.com/) · 登记对象 `digest-publisher-94a4467bac50616db8e2fdad`

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [DeepSeek V4.1 Flash 推理架构与百 PiB 级 3FS 缓存池工程拆解](../../blogs/DeepSeek%E7%9A%84%E4%BD%8E%E4%BB%B7%E5%BA%95%E6%B0%94%EF%BC%9A%E8%B6%8511%E4%B8%87TB%E7%BC%93%E5%AD%98%E6%B1%A0%E6%9B%9D%E5%85%89%EF%BC%81.md)

2026-12-07 · 来源：DeepSeek-AI · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/DeepSeek%E7%9A%84%E4%BD%8E%E4%BB%B7%E5%BA%95%E6%B0%94%EF%BC%9A%E8%B6%8511%E4%B8%87TB%E7%BC%93%E5%AD%98%E6%B1%A0%E6%9B%9D%E5%85%89%EF%BC%81.md) · [微信原件](../../../../raw/5b03568238b4e74e9f4e345d2b8050a19fbb313a4fba0542fc6c910080c50b09) · 固定版本 `digest-material-5b03568238b4e74e9f4e345d2b8050a19fbb313a4fba0542fc6c910080c50b09@1`

> 官方披露的原始数字是约100 PiB。光按容量算，就相当于11万多块1TB固态硬盘，专门用来保存KV缓存。

> 官方建议，每台KV缓存存储服务器配备20块30.73TB的SSD，单机容量超过600TB；读取吞吐至少40GB/s，写入吞吐至少5GB/s。

关联一手材料：

- Models & Pricing | DeepSeek API Docs（DeepSeek）· [原站](https://api-docs.deepseek.com/quick_start/pricing) · [本地原件](../../../../raw/bc783b8ec3131e1b180ef3f86d066769e412bc1489f35f2a1f686c1bddc2b96c) · 版本 `digest-material-bc783b8ec3131e1b180ef3f86d066769e412bc1489f35f2a1f686c1bddc2b96c@1`
  > Model prices are listed per 1M tokens. A token, the smallest unit of text that the model recognizes, can be a word, a number, or even a punctuation mark. — 原文提取
- Context Caching | DeepSeek API Docs（DeepSeek）· [原站](https://api-docs.deepseek.com/guides/kv_cache) · [本地原件](../../../../raw/e79cf4e5488f230880b21ef1fdfb1fb8c79ab810a54535974d4b83440ffe44a9) · 版本 `digest-material-e79cf4e5488f230880b21ef1fdfb1fb8c79ab810a54535974d4b83440ffe44a9@1`
  > The DeepSeek API Context Caching on Disk Technology is enabled by default for all users, allowing them to benefit without needing to modify their code. — 原文提取


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：DeepInfer 开源仓库明确未包含生产级 3FS kvcache-store 管理系统、VE/P/D 跨节点分离调度器及副本负载均衡器源码，官方说明该部分与内部基础设施深度耦合，外部开发者无法仅凭开源仓库直接复现完整线上服务。 [线索](https://github.com/deepseek-ai/DeepInfer/blob/main/doc/inference_deployment_qa.md)（关联：[《DeepSeek V4.1 Flash 推理架构与百 PiB 级 3FS 缓存池工程拆解》](../../blogs/DeepSeek%E7%9A%84%E4%BD%8E%E4%BB%B7%E5%BA%95%E6%B0%94%EF%BC%9A%E8%B6%8511%E4%B8%87TB%E7%BC%93%E5%AD%98%E6%B1%A0%E6%9B%9D%E5%85%89%EF%BC%81.md)）
- `not_disclosed`：官方未披露 100 PiB 3FS 缓存池对应的确切在线 GPU 总卡数、存储集群硬件采购 CapEx 与折旧摊销占比，亦未公开多硬件集群之间（SM100 与昇腾 950DT）各自的日均 Token 流量分布。 [线索](https://github.com/deepseek-ai/DeepInfer/blob/main/doc/inference_deployment_qa.md)（关联：[《DeepSeek V4.1 Flash 推理架构与百 PiB 级 3FS 缓存池工程拆解》](../../blogs/DeepSeek%E7%9A%84%E4%BD%8E%E4%BB%B7%E5%BA%95%E6%B0%94%EF%BC%9A%E8%B6%8511%E4%B8%87TB%E7%BC%93%E5%AD%98%E6%B1%A0%E6%9B%9D%E5%85%89%EF%BC%81.md)）

- [《DeepSeek V4.1 Flash 推理架构与百 PiB 级 3FS 缓存池工程拆解》](../../blogs/DeepSeek%E7%9A%84%E4%BD%8E%E4%BB%B7%E5%BA%95%E6%B0%94%EF%BC%9A%E8%B6%8511%E4%B8%87TB%E7%BC%93%E5%AD%98%E6%B1%A0%E6%9B%9D%E5%85%89%EF%BC%81.md)：已穿透定位并读取上游一手信源：GitHub 官方仓库 deepseek-ai/DeepInfer 中的《DeepSeek V4.1 Flash Inference Deployment Q&A》全文（含 2026 年 11 月末昇腾 950DT 与 SM100 指标更新）、DeepInfer README，以及 DeepSeek 官方 API 文档中的 Models & Pricing 与 Context Caching 规范。经核查，外部报道中的 11 万 TB 对应官方披露的约 100 PiB（按十进制 TB 折算约 11.26 万 TB）3FS SSD 缓存池，50 倍缓存命中价差与 8.5 倍示例账单降幅均可在官方公开定价与部署问答中复核，同时已识别闭源组件与未披露物理冗余成本边界。
