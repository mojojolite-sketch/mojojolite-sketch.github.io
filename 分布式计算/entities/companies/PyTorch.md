# PyTorch

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：开源深度学习框架官方站点
- 关联账号与官方入口：
  - website（PyTorch）：[机构／作者主页](https://pytorch.org/) · 登记对象 `digest-publisher-c49505b9cfada09fbd9fbafb` — 开源深度学习框架官方站点

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Amazon Trainium 2027 年末破壁外售拆解：250 亿美元芯片运行率、Trainium3SR 与 TorchNeuron 算子边界](../../blogs/Amazon%20Trainium%20Outside%20AWS%20in%202027_%20Impact%20on%20AI%20Chip%20Adoption.md)

2026-11-12 · 来源：Amazon Q3 2026 & re:Invent 官方发布 · PyTorch (TorchNeuron) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Amazon%20Trainium%20Outside%20AWS%20in%202027_%20Impact%20on%20AI%20Chip%20Adoption.md) · [微信原件](../../../../raw/d21521541de7a24fb417d5306021618dbc9de6362de6811277307244c536b3f0) · 固定版本 `digest-material-d21521541de7a24fb417d5306021618dbc9de6362de6811277307244c536b3f0@1`

> On October 29, Amazon confirmed that it plans to start offering its custom AI chip, Trainium, outside AWS from late 2027. So far, Amazon Trainium was only rented out through its own cloud environment. On the company’s Q3 earnings call, CEO Andy Jassy stated, “With Trainium demand so strong, customers continue encouraging us to make it available outside of AWS.”

关联一手材料：

- Introducing TorchNeuron: Native PyTorch backend for AWS Trainium（PyTorch Foundation · AWS Annapurna Labs）· [原站](https://pytorch.org/blog/introducing-torchneuron-native-pytorch-backend-for-aws-trainium/) · [本地原件](../../../../raw/14bba1e517f6cecb6f810e75eebda0dc66cf69af6d5883de6c5fedb6f116b3bd) · 版本 `digest-material-14bba1e517f6cecb6f810e75eebda0dc66cf69af6d5883de6c5fedb6f116b3bd@1`
  > Frontier models span language, video and audio, on architectures from dense and mixture-of-experts transformers to diffusion, state-space, world and structure-prediction models. — 原文提取


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：Amazon 官方未披露 2027 年末向 AWS 外部数据中心供应 Trainium 的交付形态（裸芯片、服务器或整机柜 UltraServer）、定价与毛利率目标、TorchNeuron 正式 GA 时间表，以及 2026-11-23 宣布收购 Decart AI 优化技术的具体交易对价。 [线索](https://www.aboutamazon.com/news/company-news/amazon-custom-chips-demand-q3-2026-earnings)（关联：[《Amazon Trainium 2027 年末破壁外售拆解：250 亿美元芯片运行率、Trainium3SR 与 TorchNeuron 算子边界》](../../blogs/Amazon%20Trainium%20Outside%20AWS%20in%202027_%20Impact%20on%20AI%20Chip%20Adoption.md)）

- [《Amazon Trainium 2027 年末破壁外售拆解：250 亿美元芯片运行率、Trainium3SR 与 TorchNeuron 算子边界》](../../blogs/Amazon%20Trainium%20Outside%20AWS%20in%202027_%20Impact%20on%20AI%20Chip%20Adoption.md)：触发线索为 I/O Fund 评述（2026-11-12，Aiswarya Gopan），本工作台穿透补采四份官方一手来源：① Amazon 官方 Q3 财报管理层实录（2026-10-30，aboutamazon.com，Andy Jassy 确认 Trainium/Graviton 收入承诺同比增超 20 倍、2027 年末向 AWS 外部提供 Trainium、单季为客户节省逾 20 亿美元）；② PyTorch 官方博客（2026-10-19/20，pytorch.org，Annapurna Labs 与 PyTorch 团队联合披露 TorchNeuron 架构及 2026 年 8 月 154,000 项上游测试中约 69,000 项跳过含约 39,000 项 Neuron 主动跳过与约 22,000 项算子缺失明细）；③ AWS What's New 官方公告（2026-10-20，aws.amazon.com）；④ Amazon re:Invent 2026 官方芯片发布（2026-12-01，aboutamazon.com，披露 Trainium3SR 异构 SRAM 解码达 2,200 tokens/s 与 Trainium4 2027 下半年 10 倍算力路线），并与库内 Amazon 2026Q3 Form 10-Q 导读交叉核对。
