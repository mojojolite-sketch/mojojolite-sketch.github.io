# Qiyang Li

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：UC Berkeley RAIL Lab / BAIR 博士生
- 关联账号与官方入口：
  - arXiv Author Index（Qiyang Li）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Li%2C+Qiyang) · 登记对象 `digest-publisher-0f31dd3f97376bb4f47f0bd2` — UC Berkeley RAIL Lab / BAIR 博士生

<!-- curated-profile:begin -->
## 背景与核心定位
- 学术任职与师承：加州大学伯克利分校（UC Berkeley）EECS / BAIR（RAIL Lab）博士研究员，师从 Sergey Levine，长期从事强化学习、离线 RL 与机器人精密操作研究。
- 代表性成果：主导或共同提出动作分块强化学习（Reinforcement Learning with Action Chunking / Q-chunking，NeurIPS 2025）、RLDG 通用策略强化学习蒸馏，以及共享控制数据采集框架 Robotic Data Inoculation（arXiv:2610.39054）。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Sergey Levine](../people/Sergey%20Levine.md) · 师承 · PhD Advisor (UC Berkeley RAIL Lab)（rule_verified/verified）
- → [UC Berkeley](../companies/UC%20Berkeley.md) · 任职 / 隶属 · PhD Student (RAIL Lab / BAIR) · Data Inoculation（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [UC Berkeley 数据接种（Data Inoculation）拆解：共享控制在线 RL 如何把真机采集成功率翻倍](../../blogs/Sergey%20Levine%EF%BC%9A%E6%83%B3%E9%87%87%E6%9B%B4%E5%A5%BD%E7%9A%84%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%95%B0%E6%8D%AE%EF%BC%9F%E7%AB%9F%E7%84%B6%E4%B9%9F%E5%8F%AF%E4%BB%A5%E7%94%A8%E5%BC%BA%E5%8C%96%E5%AD%A6%E4%B9%A0.md)

2026-11-04 · 来源：UC Berkeley BAIR (Qiyang Li, Zhiyuan Zhou, Charles Xu, Sergey Levine) · arXiv:2610.39054 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Sergey%20Levine%EF%BC%9A%E6%83%B3%E9%87%87%E6%9B%B4%E5%A5%BD%E7%9A%84%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%95%B0%E6%8D%AE%EF%BC%9F%E7%AB%9F%E7%84%B6%E4%B9%9F%E5%8F%AF%E4%BB%A5%E7%94%A8%E5%BC%BA%E5%8C%96%E5%AD%A6%E4%B9%A0.md) · [微信原件](../../../../raw/53b44df4e6bfdf657ed46de68c64c7020624a2eaaf0e6b1b9e3d50646f43d347) · 固定版本 `digest-material-53b44df4e6bfdf657ed46de68c64c7020624a2eaaf0e6b1b9e3d50646f43d347@1`

> 人在遥操作给机器人采数据的时候，旁边有一个用强化学习训练出来的小模型，偷偷往人的操作里加一点点偏差，逼着人去把它纠正回来。

> 他说，模型想要真正有效，最重要的就是弄清楚需要什么样的数据，数据从哪里来，后续新增的数据又从哪里来。

关联一手材料：

- Robotic Data Inoculation (arXiv:2610.39054v1)（UC Berkeley BAIR (Qiyang Li, Zhiyuan Zhou, Charles Xu, Sergey Levine)）· [原站](https://arxiv.org/pdf/2610.39054) · [本地原件](../../../../raw/cdeee3543a2483da2b5573700128c0007ab7bc248eea09ba0930a04d6a2f998f) · 版本 `digest-material-cdeee3543a2483da2b5573700128c0007ab7bc248eea09ba0930a04d6a2f998f@1`
  > Abstract — Modern robot learning systems feed on high-quality demonstration data, and their performance hinges on coverage. — PDF p.1


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：论文（arXiv:2610.39054v1）仅在 7-DoF Franka Panda 桌面单臂（5D 增量动作空间、3,000–10,000 步过渡数据）上实证，未披露多任务大参数 VLA（如 π0.5）或双臂移动平台上的扩展实验，且开源代码仓库链接尚未在项目主页公开。 [线索](https://arxiv.org/pdf/2610.39054)（关联：[《UC Berkeley 数据接种（Data Inoculation）拆解：共享控制在线 RL 如何把真机采集成功率翻倍》](../../blogs/Sergey%20Levine%EF%BC%9A%E6%83%B3%E9%87%87%E6%9B%B4%E5%A5%BD%E7%9A%84%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%95%B0%E6%8D%AE%EF%BC%9F%E7%AB%9F%E7%84%B6%E4%B9%9F%E5%8F%AF%E4%BB%A5%E7%94%A8%E5%BC%BA%E5%8C%96%E5%AD%A6%E4%B9%A0.md)）

- [《UC Berkeley 数据接种（Data Inoculation）拆解：共享控制在线 RL 如何把真机采集成功率翻倍》](../../blogs/Sergey%20Levine%EF%BC%9A%E6%83%B3%E9%87%87%E6%9B%B4%E5%A5%BD%E7%9A%84%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%95%B0%E6%8D%AE%EF%BC%9F%E7%AB%9F%E7%84%B6%E4%B9%9F%E5%8F%AF%E4%BB%A5%E7%94%A8%E5%BC%BA%E5%8C%96%E5%AD%A6%E4%B9%A0.md)：已抓取并全文核验一手论文 Robotic Data Inoculation (arXiv:2610.39054v1, 2026-10-28, 16 页 PDF, 47,449 字符) 与官方项目主页 data-inoculation.github.io；完整校验 Algorithm 1 公式、3 项 Franka 真机任务与 Table 1-7 全量逐种子实验及超参数数据，并挂接 UC Berkeley、BAIR、Sergey Levine 及三位共同作者实体与关系边。
