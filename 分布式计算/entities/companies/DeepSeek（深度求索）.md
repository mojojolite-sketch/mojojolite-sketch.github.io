# DeepSeek（深度求索）

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：—
- 关联账号与官方入口：
  - Official Website（DeepSeek（深度求索））：[机构／作者主页](https://www.deepseek.com/) · 登记对象 `digest-publisher-bd62c0962c92f5aec74eaff6`
  - github（DeepSeek（深度求索））：[账号主页](https://github.com/deepseek-ai) · 登记对象 `digest-publisher-fceb486df6ca59cf3b1ce1eb`

<!-- curated-profile:begin -->
## 公司概况与核心档案
- 创立与核心背景：杭州深度求索人工智能基础技术研究有限公司于 2023 年 7 月在杭州成立，由量化私募幻方量化创始人梁文锋创立并担任 CEO（前高瓴创投合伙人严文韬任 CFO），依托幻方早期积累的万卡算力与工程班底切入通用大模型底层研发。
- 技术路线与产品影响：以高性价比开源与推理模型路线著称（推出 MoE 架构 DeepSeek-V2/V3 及推理模型 DeepSeek-R1 等），在训练效率、低推理成本与长上下文优化上形成显著全球行业影响。
- 融资结构与治理特征：据公开报道与法定披露穿透，公司累计完成两轮合计约 1,500 亿元人民币融资，其中 2026 年 10 月第二轮融资约 1,000 亿元（投后估值约 6,000 亿元人民币），引入国家人工智能产业投资基金（直投 9.8 亿元）、腾讯、浙江省国资（经砺思星灵/星深基金等通道）及产业 LP；除国家级直投外，多数外部 SPV/LP 均设 5 年锁定期且无投票权。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← [腾讯](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/companies/%E8%85%BE%E8%AE%AF.md) · 投资 / 领投 · \>RMB 10B [2026-05-20..至今]（rule_verified/verified）
- ← [Huawei](../companies/Huawei.md) · 供应 / 服务（rule_verified/verified）
- → [Huawei](../companies/Huawei.md) · 合作 / 联合研发 · hardware\_software\_co\_optimization（rule_verified/verified）
- ← 严文韬 · 任职 / 隶属 · CFO（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [DeepSeek V4.1 Flash 推理架构与百 PiB 级 3FS 缓存池工程拆解](../../blogs/DeepSeek%E7%9A%84%E4%BD%8E%E4%BB%B7%E5%BA%95%E6%B0%94%EF%BC%9A%E8%B6%8511%E4%B8%87TB%E7%BC%93%E5%AD%98%E6%B1%A0%E6%9B%9D%E5%85%89%EF%BC%81.md)

2026-12-07 · 来源：DeepSeek-AI · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/DeepSeek%E7%9A%84%E4%BD%8E%E4%BB%B7%E5%BA%95%E6%B0%94%EF%BC%9A%E8%B6%8511%E4%B8%87TB%E7%BC%93%E5%AD%98%E6%B1%A0%E6%9B%9D%E5%85%89%EF%BC%81.md) · [微信原件](../../../../raw/5b03568238b4e74e9f4e345d2b8050a19fbb313a4fba0542fc6c910080c50b09) · 固定版本 `digest-material-5b03568238b4e74e9f4e345d2b8050a19fbb313a4fba0542fc6c910080c50b09@1`

> 官方披露的原始数字是约100 PiB。光按容量算，就相当于11万多块1TB固态硬盘，专门用来保存KV缓存。

> 官方建议，每台KV缓存存储服务器配备20块30.73TB的SSD，单机容量超过600TB；读取吞吐至少40GB/s，写入吞吐至少5GB/s。

关联一手材料：

- DeepSeek V4.1 Flash Inference Deployment Q&A（DeepSeek（深度求索））· [原站](https://github.com/deepseek-ai/DeepInfer/blob/main/doc/inference_deployment_qa.md) · [本地原件](../../../../raw/eb2e030bc6995ef66bcce9597aa2475d465bb77485cc05b38eeeae2bcceba4bd) · 版本 `digest-material-eb2e030bc6995ef66bcce9597aa2475d465bb77485cc05b38eeeae2bcceba4bd@1`
  > A model defines the boundary of what is possible; serving those capabilities to a massive user base at a reasonable cost is the core problem an inference framework has to solve. — 原文提取
- deepseek-ai/DeepInfer: High-performance, large-scale inference framework for DeepSeek models（DeepSeek-AI）· [原站](https://github.com/deepseek-ai/DeepInfer) · [本地原件](../../../../raw/e390e72e828058f46b9e63a221421199f0e0827dc7decca0d0f7bfc3710305f1) · 版本 `digest-material-e390e72e828058f46b9e63a221421199f0e0827dc7decca0d0f7bfc3710305f1@1`
  > DeepInfer is the high-performance inference framework that powers DeepSeek's large-scale production services. This open-source release provides offline inference with the core features needed for serving at scale. — 原文提取

### [Bernstein 中国算力快评：DeepSeek 协同昇腾 950DT 与非 CUDA 经济账](../../blogs/Bernstein%EF%BC%9AChina%20AI_%20DeepSeek%20%2B%20Huawei%20-%20Is%20there%20any%20CUDA%20moat%20left_.md)

2026-12-03 · 来源：Bernstein (Societe Generale Group) · China Semiconductors (2026-12-03 PDF) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Bernstein%EF%BC%9AChina%20AI_%20DeepSeek%20%2B%20Huawei%20-%20Is%20there%20any%20CUDA%20moat%20left_.md) · [微信原件](../../../../raw/b0fc4e47377b53dad9f3e3220e3e035a21e5deb8e838c71bcd0ade7c0a3b97ca) · 固定版本 `digest-material-b0fc4e47377b53dad9f3e3220e3e035a21e5deb8e838c71bcd0ade7c0a3b97ca@1`

> DeepSeek's announcement on optimized inferencing performance on Huawei chip in Dec 1, 2026 is another milestone showing that the CUDA moat for inference no longer exist in China. This represents an important transition: China is no longer simply "porting" models from CUDA onto domestic chips, but building an increasingly independent and more optimized stack around local chip topology, networking, etc. Positive for the Huawei AI supply chain, and also on overall China semis.

> Hardware-software co-optimization boosted the compute efficiency by 1.85x. For inferencing, raw FLOPS increasingly understate real-world performance. Ascend 950DT only have 1 PFLOPS FP8 per chip vs 5 PFLOPS for GB200, only a 20% ratio. But after the optimization, DeepSeek (DS) reported RMB118/card/hour of inference revenue on Huawei (HW) 950DT versus RMB318 for GB200, or a 37% ratio. This indicates that DS + HW collaboration delivers an impressive 1.85x performance improvement.

关联一手材料：

- DeepInfer: High-performance, large-scale inference framework for DeepSeek models（DeepSeek（深度求索））· [原站](https://github.com/deepseek-ai/DeepInfer/blob/main/README.md) · [本地原件](../../../../raw/d3ea92cc74d878924d86cd4959bedab3777108763ad6acbb5c7f747df199e1db) · 版本 `digest-material-d3ea92cc74d878924d86cd4959bedab3777108763ad6acbb5c7f747df199e1db@1`
  > FilesExpand file tree main / README.md Copy path Blame More file actions Blame More file actions Latest commit History History History 118 lines (82 loc) · 5.89 KB main / README.md Copy path Top File metadata — 原文提取
- DeepSeek V4.1 Flash Inference Deployment Q&A（DeepSeek（深度求索））· [原站](https://github.com/deepseek-ai/DeepInfer/blob/main/doc/inference_deployment_qa.md) · [本地原件](../../../../raw/eb2e030bc6995ef66bcce9597aa2475d465bb77485cc05b38eeeae2bcceba4bd) · 版本 `digest-material-eb2e030bc6995ef66bcce9597aa2475d465bb77485cc05b38eeeae2bcceba4bd@1`
  > A model defines the boundary of what is possible; serving those capabilities to a massive user base at a reasonable cost is the core problem an inference framework has to solve. — 原文提取

### [DeepSeek 开源 TileKernels：基于 TileLang 统一适配 NVIDIA 与昇腾的高性能算子库](../../blogs/DeepSeek%20%E5%BC%80%E6%BA%90%20TileKernels%EF%BC%9A%E5%9F%BA%E4%BA%8E%20TileLang%20%E7%BB%9F%E4%B8%80%E9%80%82%E9%85%8D%20NVIDIA%20%E4%B8%8E%E6%98%87%E8%85%BE%E7%9A%84%E9%AB%98%E6%80%A7%E8%83%BD%E7%AE%97%E5%AD%90%E5%BA%93.md)

2026-11-27 · 来源：DeepSeek（深度求索） · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/DeepSeek%20%E5%BC%80%E6%BA%90%20TileKernels%EF%BC%9A%E5%9F%BA%E4%BA%8E%20TileLang%20%E7%BB%9F%E4%B8%80%E9%80%82%E9%85%8D%20NVIDIA%20%E4%B8%8E%E6%98%87%E8%85%BE%E7%9A%84%E9%AB%98%E6%80%A7%E8%83%BD%E7%AE%97%E5%AD%90%E5%BA%93.md) · [微信原件](../../../../raw/98aec8c0df2d9b8899fc0b2436b9836c543862ef23de639dfbc6b35ae19a9db4) · 固定版本 `digest-material-98aec8c0df2d9b8899fc0b2436b9836c543862ef23de639dfbc6b35ae19a9db4@1`

关联一手材料：

- deepseek-ai/TileKernels — A kernel library written in tilelang（DeepSeek（深度求索））· [原站](https://github.com/deepseek-ai/TileKernels) · [本地原件](../../../../raw/1e21bf272dac753d2f0c2448ed2ecbb607b95b23619487ce604e6e1cf604209d) · 版本 `digest-material-1e21bf272dac753d2f0c2448ed2ecbb607b95b23619487ce604e6e1cf604209d@1`
  > TileKernels is a library of dozens of highly optimized kernels implemented in TileLang, a domain-specific language supporting multiple hardware backends. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：DeepInfer 开源仓库明确未包含生产级 3FS kvcache-store 管理系统、VE/P/D 跨节点分离调度器及副本负载均衡器源码，官方说明该部分与内部基础设施深度耦合，外部开发者无法仅凭开源仓库直接复现完整线上服务。 [线索](https://github.com/deepseek-ai/DeepInfer/blob/main/doc/inference_deployment_qa.md)（关联：[《DeepSeek V4.1 Flash 推理架构与百 PiB 级 3FS 缓存池工程拆解》](../../blogs/DeepSeek%E7%9A%84%E4%BD%8E%E4%BB%B7%E5%BA%95%E6%B0%94%EF%BC%9A%E8%B6%8511%E4%B8%87TB%E7%BC%93%E5%AD%98%E6%B1%A0%E6%9B%9D%E5%85%89%EF%BC%81.md)）
- `not_disclosed`：官方未披露 100 PiB 3FS 缓存池对应的确切在线 GPU 总卡数、存储集群硬件采购 CapEx 与折旧摊销占比，亦未公开多硬件集群之间（SM100 与昇腾 950DT）各自的日均 Token 流量分布。 [线索](https://github.com/deepseek-ai/DeepInfer/blob/main/doc/inference_deployment_qa.md)（关联：[《DeepSeek V4.1 Flash 推理架构与百 PiB 级 3FS 缓存池工程拆解》](../../blogs/DeepSeek%E7%9A%84%E4%BD%8E%E4%BB%B7%E5%BA%95%E6%B0%94%EF%BC%9A%E8%B6%8511%E4%B8%87TB%E7%BC%93%E5%AD%98%E6%B1%A0%E6%9B%9D%E5%85%89%EF%BC%81.md)）
- `not_disclosed`：Bernstein 未公开渠道调研底稿：中国区 HBM3E 采购 5 倍溢价（69 美元/GB vs 全球合约价 14 美元/GB）与中国区 NVIDIA GB200 NVL72 机柜 3 倍溢价（约 1,172 万–1,200 万美元/机柜 vs 无溢价 391 万美元/机柜）的具体报价样本、分销加价结构与采样时间区间未在研报内披露。 [线索](https://www.bernsteinresearch.com/report/china-ai-deepseek-huawei-cuda-moat-2026-12-03)（关联：[《Bernstein 中国算力快评：DeepSeek 协同昇腾 950DT 与非 CUDA 经济账》](../../blogs/Bernstein%EF%BC%9AChina%20AI_%20DeepSeek%20%2B%20Huawei%20-%20Is%20there%20any%20CUDA%20moat%20left_.md)）
- `unavailable`：Bernstein 付费模型与估值底表：Exhibit 1 中每 GW 资本开支（华为 296.6 亿美元 vs NVIDIA 1,155.4 亿美元）与单卡小时总成本（2.24 vs 7.90 美元/时）的折旧年限及机房电力拆解底表、Exhibit 2 敏感性矩阵底层模型及 Page 6 7 家中国半导体公司完整盈利预测模型仅限机构付费订阅客户获取。 [线索](https://www.bernsteinresearch.com/report/china-ai-deepseek-huawei-cuda-moat-2026-12-03)（关联：[《Bernstein 中国算力快评：DeepSeek 协同昇腾 950DT 与非 CUDA 经济账》](../../blogs/Bernstein%EF%BC%9AChina%20AI_%20DeepSeek%20%2B%20Huawei%20-%20Is%20there%20any%20CUDA%20moat%20left_.md)）
- `pending_verification`：DeepSeek 1H27 训练端实测兑现：DeepSeek 采用华为 8,192 颗 Ascend 950DT 组成 UB-Mesh SuperPoD 开展大模型训练（研报称较 VR300 NVL72 强 6.8 倍，华为官方口径为较 NVL144 强 6.7 倍）尚未公布独立训练吞吐与收敛报告，待 2027 年上半年 DeepSeek 下一代模型发布核验。 [线索](https://www.huawei.com/en/news/2025/9/hc-xu-keynote-speech)（关联：[《Bernstein 中国算力快评：DeepSeek 协同昇腾 950DT 与非 CUDA 经济账》](../../blogs/Bernstein%EF%BC%9AChina%20AI_%20DeepSeek%20%2B%20Huawei%20-%20Is%20there%20any%20CUDA%20moat%20left_.md)）
- `unavailable`：DeepSeek 2026-12-01 知乎技术长文原帖受知乎反爬（HTTP 403）阻断未能直接抓取，但核心推理系统架构、3FS 缓存与线上营收数据已通过同源官方仓库 deepseek-ai/DeepInfer README 及部署 Q&A 文档完整核验。 [线索](https://zhuanlan.zhihu.com/p/2095560295930508953)（关联：[《Bernstein 中国算力快评：DeepSeek 协同昇腾 950DT 与非 CUDA 经济账》](../../blogs/Bernstein%EF%BC%9AChina%20AI_%20DeepSeek%20%2B%20Huawei%20-%20Is%20there%20any%20CUDA%20moat%20left_.md)）
- `not_disclosed`：仓库 README 声称大多数算子接近硬件计算吞吐或内存带宽上限，但未在首页公开具体的 Roofline 利用率、TFLOPS 或 NVIDIA vs Ascend 950 横向实测数据表。（关联：[《DeepSeek 开源 TileKernels：基于 TileLang 统一适配 NVIDIA 与昇腾的高性能算子库》](../../blogs/DeepSeek%20%E5%BC%80%E6%BA%90%20TileKernels%EF%BC%9A%E5%9F%BA%E4%BA%8E%20TileLang%20%E7%BB%9F%E4%B8%80%E9%80%82%E9%85%8D%20NVIDIA%20%E4%B8%8E%E6%98%87%E8%85%BE%E7%9A%84%E9%AB%98%E6%80%A7%E8%83%BD%E7%AE%97%E5%AD%90%E5%BA%93.md)）

- [《DeepSeek V4.1 Flash 推理架构与百 PiB 级 3FS 缓存池工程拆解》](../../blogs/DeepSeek%E7%9A%84%E4%BD%8E%E4%BB%B7%E5%BA%95%E6%B0%94%EF%BC%9A%E8%B6%8511%E4%B8%87TB%E7%BC%93%E5%AD%98%E6%B1%A0%E6%9B%9D%E5%85%89%EF%BC%81.md)：已穿透定位并读取上游一手信源：GitHub 官方仓库 deepseek-ai/DeepInfer 中的《DeepSeek V4.1 Flash Inference Deployment Q&A》全文（含 2026 年 11 月末昇腾 950DT 与 SM100 指标更新）、DeepInfer README，以及 DeepSeek 官方 API 文档中的 Models & Pricing 与 Context Caching 规范。经核查，外部报道中的 11 万 TB 对应官方披露的约 100 PiB（按十进制 TB 折算约 11.26 万 TB）3FS SSD 缓存池，50 倍缓存命中价差与 8.5 倍示例账单降幅均可在官方公开定价与部署问答中复核，同时已识别闭源组件与未披露物理冗余成本边界。
- [《Bernstein 中国算力快评：DeepSeek 协同昇腾 950DT 与非 CUDA 经济账》](../../blogs/Bernstein%EF%BC%9AChina%20AI_%20DeepSeek%20%2B%20Huawei%20-%20Is%20there%20any%20CUDA%20moat%20left_.md)：已完成 Bernstein 2026-12-03 研报全文 6 页完整转录核验（保留 Exhibit 1–4 全部指标与 Page 6 中国半导体 8 家/10 行标的估值表），并穿透抓取 DeepSeek DeepInfer 官方开源仓库（README 与部署 Q&A 文档）、TileLang 官方仓库、华为 Connect 2025 徐直军演讲与 Atlas 950 SuperPoD 官方规格页、以及 NVIDIA GB200 NVL72 / Vera Rubin NVL72 官方产品页进行交叉核验；针对未公开的 5x HBM / 3x GB200 渠道底稿、付费估值模型与待兑现的 1H27 8,192 卡训练里程碑显式登记缺口，并锚定 12 个核心实体及工程 stack\_claims。
- [《DeepSeek 开源 TileKernels：基于 TileLang 统一适配 NVIDIA 与昇腾的高性能算子库》](../../blogs/DeepSeek%20%E5%BC%80%E6%BA%90%20TileKernels%EF%BC%9A%E5%9F%BA%E4%BA%8E%20TileLang%20%E7%BB%9F%E4%B8%80%E9%80%82%E9%85%8D%20NVIDIA%20%E4%B8%8E%E6%98%87%E8%85%BE%E7%9A%84%E9%AB%98%E6%80%A7%E8%83%BD%E7%AE%97%E5%AD%90%E5%BA%93.md)：已读取本地 GitHub 仓库与 README 快照（14,399 bytes），核对双后端环境依赖、2026-09-30 昇腾支持更新、九大模块目录及 MIT 协议；首页未附带具体算子 TFLOPS 或横向基准测试数据表。
