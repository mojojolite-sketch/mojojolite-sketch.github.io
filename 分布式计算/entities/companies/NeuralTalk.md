# NeuralTalk

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：20VC 访谈中文深度整理渠道
- 关联账号与官方入口：
  - wechat（NeuralTalk）：[机构入口](https://mp.weixin.qq.com/) · 登记对象 `digest-publisher-0e324484cc942cefb59bb757` — 20VC 访谈中文深度整理渠道

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Fractile 创始人访谈：从内存墙到兆瓦墙，3D 堆叠 DRAM 与推理算力经济学](../../blogs/Fractile%20%E5%88%9B%E5%A7%8B%E4%BA%BA%E8%AE%BF%E8%B0%88%EF%BC%9A%E4%BB%8E%E5%86%85%E5%AD%98%E5%A2%99%E5%88%B0%E5%85%86%E7%93%A6%E5%A2%99%EF%BC%8C3D%20%E5%A0%86%E5%8F%A0%20DRAM%20%E4%B8%8E%E6%8E%A8%E7%90%86%E7%AE%97%E5%8A%9B%E7%BB%8F%E6%B5%8E%E5%AD%A6.md)

2026-12-20 · 来源：20VC (Walter Goodwin · Fractile) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Fractile%20%E5%88%9B%E5%A7%8B%E4%BA%BA%E8%AE%BF%E8%B0%88%EF%BC%9A%E4%BB%8E%E5%86%85%E5%AD%98%E5%A2%99%E5%88%B0%E5%85%86%E7%93%A6%E5%A2%99%EF%BC%8C3D%20%E5%A0%86%E5%8F%A0%20DRAM%20%E4%B8%8E%E6%8E%A8%E7%90%86%E7%AE%97%E5%8A%9B%E7%BB%8F%E6%B5%8E%E5%AD%A6.md) · [微信原件](../../../../raw/f5af3e6e322abb42183c2bfb4e39ae3a0c505c9d16311d9979e91890cfbe892e) · 固定版本 `digest-material-f5af3e6e322abb42183c2bfb4e39ae3a0c505c9d16311d9979e91890cfbe892e@1`

> Fractile 做推理芯片和整机柜系统，卖的是芯片和机柜里的算力，明确不做模型、不和客户抢生意。团队从机器学习研究员一路铺到每隔几周飞台湾的工艺专家，再到盯散热和机械结构的人，台湾和美国都有据点，几周前刚把 Dan Rabinovich 从 Meta 挖来——他在 Meta 做过大量 AI 算力系统，到 Fractile 负责从芯片往上一直到机柜、网络和数据中心集成的整套系统。

> 供应链上，他们把后端的物理设计握在自己手里，拉着几家比自己大得多的伙伴做高度定制的内存堆叠。进度方面，节目里他给出的说法是：已经有硅片从代工厂回来，正在跑更多试产，几个月后做完整产品的 tapeout；公司内部真正盯的里程碑叫 task zero，也就是某个参考负载在整柜 Fractile 芯片上跑通的那天。不过，整场节目他没有点名任何客户，也没有拿出已经商用的产品。

关联一手材料：

- The AI Compute Crisis: Why We Need Thousands of Times More Computing Power | Fractile Founder（20VC）· [原站](https://www.youtube.com/watch?v=UZ8eYaAf08M) · [本地原件](../../../../raw/f5af3e6e322abb42183c2bfb4e39ae3a0c505c9d16311d9979e91890cfbe892e) · 版本 `digest-material-f5af3e6e322abb42183c2bfb4e39ae3a0c505c9d16311d9979e91890cfbe892e@2`
  > Fractile 做推理芯片和整机柜系统，卖的是芯片和机柜里的算力，明确不做模型、不和客户抢生意。团队从机器学习研究员一路铺到每隔几周飞台湾的工艺专家，再到盯散热和机械结构的人，台湾和美国都有据点，几周前刚把 Dan Rabinovich 从 Meta 挖来——他在 Meta 做过大量 AI 算力系统，到 Fractile 负责从芯片往上一直到机柜、网络和数据中心集成的整套系统。 — 原文提取


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：Goodwin 全程未点名任何已签约客户，也未披露硅片良率、单机柜功耗、实测 tokens/s/MW 或完整产品 tapeout 的确切月份。（关联：[《Fractile 创始人访谈：从内存墙到兆瓦墙，3D 堆叠 DRAM 与推理算力经济学》](../../blogs/Fractile%20%E5%88%9B%E5%A7%8B%E4%BA%BA%E8%AE%BF%E8%B0%88%EF%BC%9A%E4%BB%8E%E5%86%85%E5%AD%98%E5%A2%99%E5%88%B0%E5%85%86%E7%93%A6%E5%A2%99%EF%BC%8C3D%20%E5%A0%86%E5%8F%A0%20DRAM%20%E4%B8%8E%E6%8E%A8%E7%90%86%E7%AE%97%E5%8A%9B%E7%BB%8F%E6%B5%8E%E5%AD%A6.md)）
- `pending_verification`：口述称英伟达-Groq 与 OpenAI-Cerebras 两笔交易均签在 12 月 24 日，原文整理者已备注公开公告分别为 12 月 24 日与三周后的 1 月 14 日；另外“7.2 亿 USD 到账”与“英伟达前瞻倍数低于思科泡沫后”未附一手财报/披露链接。（关联：[《Fractile 创始人访谈：从内存墙到兆瓦墙，3D 堆叠 DRAM 与推理算力经济学》](../../blogs/Fractile%20%E5%88%9B%E5%A7%8B%E4%BA%BA%E8%AE%BF%E8%B0%88%EF%BC%9A%E4%BB%8E%E5%86%85%E5%AD%98%E5%A2%99%E5%88%B0%E5%85%86%E7%93%A6%E5%A2%99%EF%BC%8C3D%20%E5%A0%86%E5%8F%A0%20DRAM%20%E4%B8%8E%E6%8E%A8%E7%90%86%E7%AE%97%E5%8A%9B%E7%BB%8F%E6%B5%8E%E5%AD%A6.md)）
- `unverified_claim`：实体关系入库跳过 (Walter Goodwin --produces--\> Fractile)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《Fractile 创始人访谈：从内存墙到兆瓦墙，3D 堆叠 DRAM 与推理算力经济学》](../../blogs/Fractile%20%E5%88%9B%E5%A7%8B%E4%BA%BA%E8%AE%BF%E8%B0%88%EF%BC%9A%E4%BB%8E%E5%86%85%E5%AD%98%E5%A2%99%E5%88%B0%E5%85%86%E7%93%A6%E5%A2%99%EF%BC%8C3D%20%E5%A0%86%E5%8F%A0%20DRAM%20%E4%B8%8E%E6%8E%A8%E7%90%86%E7%AE%97%E5%8A%9B%E7%BB%8F%E6%B5%8E%E5%AD%A6.md)）

- [《Fractile 创始人访谈：从内存墙到兆瓦墙，3D 堆叠 DRAM 与推理算力经济学》](../../blogs/Fractile%20%E5%88%9B%E5%A7%8B%E4%BA%BA%E8%AE%BF%E8%B0%88%EF%BC%9A%E4%BB%8E%E5%86%85%E5%AD%98%E5%A2%99%E5%88%B0%E5%85%86%E7%93%A6%E5%A2%99%EF%BC%8C3D%20%E5%A0%86%E5%8F%A0%20DRAM%20%E4%B8%8E%E6%8E%A8%E7%90%86%E7%AE%97%E5%8A%9B%E7%BB%8F%E6%B5%8E%E5%AD%A6.md)：本地已归档 NeuralTalk 整理的 20VC 长访谈中文稿（35,234 bytes，原视频 https://www.youtube.com/watch?v=UZ8eYaAf08M）。全文完整保留内存墙物理账、3D DRAM 架构取舍、博通后端平台化约束、task zero 里程碑、土地电力与英伟达买 Groq 推演及 7.2 亿 USD 融资后布局。访谈中未点名具体客户，OpenAI/Cerebras 交易日期差异已在文内标注（12 月 24 日 vs 次年 1 月 14 日）。
