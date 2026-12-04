# Huawei

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 核心定位与说明：—
- 关联账号与官方入口：
  - 昇腾官网（Huawei）：[机构／作者主页](https://www.hiascend.com/) · 登记对象 `digest-publisher-16add93667b830785c458d65`
  - 机构官网（Huawei）：[机构／作者主页](https://www.huawei.com/) · 登记对象 `digest-publisher-96b453406542d9aae5f9b570`

<!-- curated-profile:begin -->
## 公司概况与智能驾驶技术生态
- 主体定位：华为技术有限公司（Huawei Technologies Co., Ltd.），通过昇腾 Ascend 算力底座、诺亚方舟实验室及独立运营的车BU新实体深圳引望智能技术有限公司（Yinwang Intelligent Technology）构建从云端世界模型训练到车端 ADS 智驾系统的全栈能力。
- 关联学术线：2026 年关联团队联合中科院自动化所（CASIA）发表 ICML 2026 论文 DynVLA（arXiv:2603.11041），提出以 Dynamics Tokenizer 与自车/环境动力学解耦为核心的 Dynamics Chain-of-Thought，探索紧凑隐空间物理演化推理。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [DeepSeek（深度求索）](../companies/DeepSeek%EF%BC%88%E6%B7%B1%E5%BA%A6%E6%B1%82%E7%B4%A2%EF%BC%89.md) · 供应 / 服务（rule_verified/verified）
- ← [DeepSeek（深度求索）](../companies/DeepSeek%EF%BC%88%E6%B7%B1%E5%BA%A6%E6%B1%82%E7%B4%A2%EF%BC%89.md) · 合作 / 联合研发 · hardware\_software\_co\_optimization（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Bernstein：China AI: DeepSeek + Huawei - Is there any CUDA moat left?](../../blogs/Bernstein%EF%BC%9AChina%20AI_%20DeepSeek%20%2B%20Huawei%20-%20Is%20there%20any%20CUDA%20moat%20left_.md)

2026-12-03 · 来源：Bernstein (Societe Generale Group) · China Semiconductors (2026-12-03 PDF) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Bernstein%EF%BC%9AChina%20AI_%20DeepSeek%20%2B%20Huawei%20-%20Is%20there%20any%20CUDA%20moat%20left_.md) · [微信原件](../../../../raw/b0fc4e47377b53dad9f3e3220e3e035a21e5deb8e838c71bcd0ade7c0a3b97ca) · 固定版本 `digest-material-b0fc4e47377b53dad9f3e3220e3e035a21e5deb8e838c71bcd0ade7c0a3b97ca@1`

> DeepSeek's announcement on optimized inferencing performance on Huawei chip in Dec 1, 2026 is another milestone showing that the CUDA moat for inference no longer exist in China. This represents an important transition: China is no longer simply "porting" models from CUDA onto domestic chips, but building an increasingly independent and more optimized stack around local chip topology, networking, etc. Positive for the Huawei AI supply chain, and also on overall China semis.

> Hardware-software co-optimization boosted the compute efficiency by 1.85x. For inferencing, raw FLOPS increasingly understate real-world performance. Ascend 950DT only have 1 PFLOPS FP8 per chip vs 5 PFLOPS for GB200, only a 20% ratio. But after the optimization, DeepSeek (DS) reported RMB118/card/hour of inference revenue on Huawei (HW) 950DT versus RMB318 for GB200, or a 37% ratio. This indicates that DS + HW collaboration delivers an impressive 1.85x performance improvement.

关联一手材料：

- Atlas 950 SuperPoD Product Specifications (Ascend 950DT / UB Link)（Huawei）· [原站](https://www.hiascend.com/en-sg/hardware/cluster) · [本地原件](../../../../raw/023fd2c798549871b4c9cab4adff3e6e05b0215f4a7a3c48a04e6c94759983b0) · 版本 `digest-material-023fd2c798549871b4c9cab4adff3e6e05b0215f4a7a3c48a04e6c94759983b0@1`
  > \*Theoretical computing power may have a \<1% error in actual testing. — 原文提取
- Groundbreaking SuperPoD Interconnect: Leading a New Paradigm for AI Infrastructure (Huawei Connect 2025 Keynote)（Huawei）· [原站](https://www.huawei.com/en/news/2025/9/hc-xu-keynote-speech) · [本地原件](../../../../raw/baad12e1b81020bc6d1fcdceac21c1ad22809e20430d89976e985a6970c505a0) · 版本 `digest-material-baad12e1b81020bc6d1fcdceac21c1ad22809e20430d89976e985a6970c505a0@1`
  > \[Shanghai, China, September 18, 2025\] Ladies and gentlemen, good morning. Welcome to Huawei Connect 2025. It's great to see you here in Shanghai. — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：Bernstein 未公开渠道调研底稿：中国区 HBM3E 采购 5 倍溢价（69 美元/GB vs 全球合约价 14 美元/GB）与中国区 NVIDIA GB200 NVL72 机柜 3 倍溢价（约 1,172 万–1,200 万美元/机柜 vs 无溢价 391 万美元/机柜）的具体报价样本、分销加价结构与采样时间区间未在研报内披露。 [线索](https://www.bernsteinresearch.com/report/china-ai-deepseek-huawei-cuda-moat-2026-12-03)（关联：[《Bernstein：China AI: DeepSeek + Huawei - Is there any CUDA moat left?》](../../blogs/Bernstein%EF%BC%9AChina%20AI_%20DeepSeek%20%2B%20Huawei%20-%20Is%20there%20any%20CUDA%20moat%20left_.md)）
- `unavailable`：Bernstein 付费模型与估值底表：Exhibit 1 中每 GW 资本开支（华为 296.6 亿美元 vs NVIDIA 1,155.4 亿美元）与单卡小时总成本（2.24 vs 7.90 美元/时）的折旧年限及机房电力拆解底表、Exhibit 2 敏感性矩阵底层模型及 Page 6 7 家中国半导体公司完整盈利预测模型仅限机构付费订阅客户获取。 [线索](https://www.bernsteinresearch.com/report/china-ai-deepseek-huawei-cuda-moat-2026-12-03)（关联：[《Bernstein：China AI: DeepSeek + Huawei - Is there any CUDA moat left?》](../../blogs/Bernstein%EF%BC%9AChina%20AI_%20DeepSeek%20%2B%20Huawei%20-%20Is%20there%20any%20CUDA%20moat%20left_.md)）
- `pending_verification`：DeepSeek 1H27 训练端实测兑现：DeepSeek 采用华为 8,192 颗 Ascend 950DT 组成 UB-Mesh SuperPoD 开展大模型训练（研报称较 VR300 NVL72 强 6.8 倍，华为官方口径为较 NVL144 强 6.7 倍）尚未公布独立训练吞吐与收敛报告，待 2027 年上半年 DeepSeek 下一代模型发布核验。 [线索](https://www.huawei.com/en/news/2025/9/hc-xu-keynote-speech)（关联：[《Bernstein：China AI: DeepSeek + Huawei - Is there any CUDA moat left?》](../../blogs/Bernstein%EF%BC%9AChina%20AI_%20DeepSeek%20%2B%20Huawei%20-%20Is%20there%20any%20CUDA%20moat%20left_.md)）
- `unavailable`：DeepSeek 2026-12-01 知乎技术长文原帖受知乎反爬（HTTP 403）阻断未能直接抓取，但核心推理系统架构、3FS 缓存与线上营收数据已通过同源官方仓库 deepseek-ai/DeepInfer README 及部署 Q&A 文档完整核验。 [线索](https://zhuanlan.zhihu.com/p/2095560295930508953)（关联：[《Bernstein：China AI: DeepSeek + Huawei - Is there any CUDA moat left?》](../../blogs/Bernstein%EF%BC%9AChina%20AI_%20DeepSeek%20%2B%20Huawei%20-%20Is%20there%20any%20CUDA%20moat%20left_.md)）

- [《Bernstein：China AI: DeepSeek + Huawei - Is there any CUDA moat left?》](../../blogs/Bernstein%EF%BC%9AChina%20AI_%20DeepSeek%20%2B%20Huawei%20-%20Is%20there%20any%20CUDA%20moat%20left_.md)：已完成 Bernstein 2026-12-03 研报全文 6 页完整转录核验（保留 Exhibit 1–4 全部指标与 Page 6 中国半导体 8 家/10 行标的估值表），并穿透抓取 DeepSeek DeepInfer 官方开源仓库（README 与部署 Q&A 文档）、TileLang 官方仓库、华为 Connect 2025 徐直军演讲与 Atlas 950 SuperPoD 官方规格页、以及 NVIDIA GB200 NVL72 / Vera Rubin NVL72 官方产品页进行交叉核验；针对未公开的 5x HBM / 3x GB200 渠道底稿、付费估值模型与待兑现的 1H27 8,192 卡训练里程碑显式登记缺口，并锚定 12 个核心实体及工程 stack\_claims。
