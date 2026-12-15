# MiniMax

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：—
- 关联账号与官方入口：—

<!-- curated-profile:begin -->
MiniMax 为国内通用大模型创业公司，研发 M 系列大语言与多模态基座模型（含 MiniMax M2.1、M2.7 与 M3.1 Flash 等），提供面向开发者的 API 与编码代理工具（mcode）。在工作区跨赛道实证中，MiniMax M2.7 在 Factory 2026 年 4 月发布的 50 PR 代码审查基准取得 45.6% Mean F1 与低单次审查成本（0.15 美元/PR）；MiniMax M3.1 Flash 于 2026 年 12 月入围苏度科技（sudo robotics）基础技能 9 大语言模型物理执行验证，在商超取货（50 元购物卡剩 0.12 元）及自选麻辣烫 5 轮闭环配餐（415 克、满足主食与避油炸约束）中作为 S2 规划大脑完成真实机械臂执行联调。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Peking University](../labs/Peking%20University.md) · 合作 / 联合研发 · joint\_research（rule_verified/verified）
- → [University of Chinese Academy of Sciences](../../../%E5%88%86%E5%B8%83%E5%BC%8F%E8%AE%A1%E7%AE%97/entities/labs/University%20of%20Chinese%20Academy%20of%20Sciences.md) · 合作 / 联合研发 · joint\_research（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [苏度科技（sudo robotics）基础技能（S1）架构与九模型实测复核](../../blogs/%E5%88%9A%E5%88%9A%EF%BC%8C%E8%8B%8F%E5%BA%A6%E7%94%A89%E4%B8%AALLM%E9%AA%8C%E8%AF%81%E8%87%AA%E5%AE%B6S1%EF%BC%8C%E7%BC%93%E8%A7%A3%E4%BA%86%E5%A4%A7%E5%AE%B6%E7%9A%84%E9%83%A8%E7%BD%B2%E7%84%A6%E8%99%91%E3%80%82.md)

2026-12-06 · 来源：苏度科技（sudo robotics）官方博客 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E5%88%9A%E5%88%9A%EF%BC%8C%E8%8B%8F%E5%BA%A6%E7%94%A89%E4%B8%AALLM%E9%AA%8C%E8%AF%81%E8%87%AA%E5%AE%B6S1%EF%BC%8C%E7%BC%93%E8%A7%A3%E4%BA%86%E5%A4%A7%E5%AE%B6%E7%9A%84%E9%83%A8%E7%BD%B2%E7%84%A6%E8%99%91%E3%80%82.md) · [微信原件](../../../../raw/04dc861a590afb6ffa80902924c70cbcc7493517f61eaddbbe87f68cb4ad747f) · 固定版本 `digest-material-04dc861a590afb6ffa80902924c70cbcc7493517f61eaddbbe87f68cb4ad747f@1`

> 这次苏度在 blog 里面说他们已经开发了一批基础技能，可以随意的组合。 比如抓取、放置、插接、折叠等等，然后也不会只局限在刚性物体上，柔性的东西比如布料也都可以 Cover。

> 两种方式的对比，是 6分11秒 vs 48秒。 三粒药整单下来，48 秒对 6 分 11 秒（苏度现场计时）。


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：官方博客未披露电芯插装、按单配药及商超/麻辣烫多轮统计的完整成功率分母、失败样本分类与硬件本体 BOM 成本；商超与麻辣烫 9 款大模型对比仅各运行 1 次，缺乏多随机种子方差与长时运行 MTBF 数据。 [线索](https://www.sudo.ai/blog/sudo-skill-foundation-model)（关联：[《苏度科技（sudo robotics）基础技能（S1）架构与九模型实测复核》](../../blogs/%E5%88%9A%E5%88%9A%EF%BC%8C%E8%8B%8F%E5%BA%A6%E7%94%A89%E4%B8%AALLM%E9%AA%8C%E8%AF%81%E8%87%AA%E5%AE%B6S1%EF%BC%8C%E7%BC%93%E8%A7%A3%E4%BA%86%E5%A4%A7%E5%AE%B6%E7%9A%84%E9%83%A8%E7%BD%B2%E7%84%A6%E8%99%91%E3%80%82.md)）
- `not_disclosed`：官方博客第 04 节提出「虚实融合（仿真+真机+UMI+第一人称人类操作数据）」闭环，但未披露各类数据源配比权重、模型参数规模、端侧推理延迟与训练/推理芯片平台（未官方确认外部提及的平头哥 810E/M890 集群优化或 Astra 6.2 12 分钟对比数据）。 [线索](https://www.sudo.ai/blog/sudo-skill-foundation-model)（关联：[《苏度科技（sudo robotics）基础技能（S1）架构与九模型实测复核》](../../blogs/%E5%88%9A%E5%88%9A%EF%BC%8C%E8%8B%8F%E5%BA%A6%E7%94%A89%E4%B8%AALLM%E9%AA%8C%E8%AF%81%E8%87%AA%E5%AE%B6S1%EF%BC%8C%E7%BC%93%E8%A7%A3%E4%BA%86%E5%A4%A7%E5%AE%B6%E7%9A%84%E9%83%A8%E7%BD%B2%E7%84%A6%E8%99%91%E3%80%82.md)）

- [《苏度科技（sudo robotics）基础技能（S1）架构与九模型实测复核》](../../blogs/%E5%88%9A%E5%88%9A%EF%BC%8C%E8%8B%8F%E5%BA%A6%E7%94%A89%E4%B8%AALLM%E9%AA%8C%E8%AF%81%E8%87%AA%E5%AE%B6S1%EF%BC%8C%E7%BC%93%E8%A7%A3%E4%BA%86%E5%A4%A7%E5%AE%B6%E7%9A%84%E9%83%A8%E7%BD%B2%E7%84%A6%E8%99%91%E3%80%82.md)：已完成官方一手博客《基础技能：通用物理智能的基础设施》（2026-12）与前序报告《#sudo R1》（2026-04）穿透取证，补齐苏度科技（sudo robotics）、苏昊及 MiniMax 主体档案与本体关系，并登记多轮成功率分母、训练推理算力芯片及硬件成本未披露缺口。
