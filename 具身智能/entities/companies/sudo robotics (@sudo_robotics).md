# sudo robotics (@sudo\_robotics)

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：苏度科技官方 X 账号 苏度科技官方 YouTube 频道
- 关联账号与官方入口：
  - X（sudo robotics (@sudo\_robotics)）：[账号主页](https://x.com/sudo_robotics) · 登记对象 `digest-publisher-9b0f985d3ff1495f71231f78` — 苏度科技官方 X 账号
  - YouTube（SudoRobotics）：[账号主页](https://www.youtube.com/@SudoRobotics) · 登记对象 `digest-publisher-1f5fe070bdcc705d62391a41` — 苏度科技官方 YouTube 频道

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [苏度科技（sudo robotics）基础技能（S1）架构与九模型实测复核](../../blogs/%E5%88%9A%E5%88%9A%EF%BC%8C%E8%8B%8F%E5%BA%A6%E7%94%A89%E4%B8%AALLM%E9%AA%8C%E8%AF%81%E8%87%AA%E5%AE%B6S1%EF%BC%8C%E7%BC%93%E8%A7%A3%E4%BA%86%E5%A4%A7%E5%AE%B6%E7%9A%84%E9%83%A8%E7%BD%B2%E7%84%A6%E8%99%91%E3%80%82.md)

2026-12-06 · 来源：苏度科技（sudo robotics）官方博客 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E5%88%9A%E5%88%9A%EF%BC%8C%E8%8B%8F%E5%BA%A6%E7%94%A89%E4%B8%AALLM%E9%AA%8C%E8%AF%81%E8%87%AA%E5%AE%B6S1%EF%BC%8C%E7%BC%93%E8%A7%A3%E4%BA%86%E5%A4%A7%E5%AE%B6%E7%9A%84%E9%83%A8%E7%BD%B2%E7%84%A6%E8%99%91%E3%80%82.md) · [微信原件](../../../../raw/04dc861a590afb6ffa80902924c70cbcc7493517f61eaddbbe87f68cb4ad747f) · 固定版本 `digest-material-04dc861a590afb6ffa80902924c70cbcc7493517f61eaddbbe87f68cb4ad747f@1`

> 这次苏度在 blog 里面说他们已经开发了一批基础技能，可以随意的组合。 比如抓取、放置、插接、折叠等等，然后也不会只局限在刚性物体上，柔性的东西比如布料也都可以 Cover。

> 两种方式的对比，是 6分11秒 vs 48秒。 三粒药整单下来，48 秒对 6 分 11 秒（苏度现场计时）。

关联一手材料：

- 基础技能：通用物理智能的基础设施 — sudo robotics（sudo robotics（苏度科技））· [原站](https://www.sudo.ai/blog/sudo-skill-foundation-model) · [本地原件](../../../../raw/51df0bb998fb2e55d0053e65c794f947b45cdb96c9a992f55a4331aac8433aa4) · 版本 `digest-material-51df0bb998fb2e55d0053e65c794f947b45cdb96c9a992f55a4331aac8433aa4@1`
  > 物理世界中的高效执行，绕不开基础技能。松鼠剥开一颗坚果，猫接住从桌边掉落的东西，动作都迅速而准确，而它们既不会算术，也不会说话。人也是如此：拧开一个瓶盖只需两三秒，手指感到打滑便握紧一些，瓶盖一松，力道随之收住，整个过程几乎不经过思考。这类动作背后有一套独立的机制：反应快，代价低，边执行边调整，无需先想清楚再行动。 — 原文提取


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：官方博客未披露电芯插装、按单配药及商超/麻辣烫多轮统计的完整成功率分母、失败样本分类与硬件本体 BOM 成本；商超与麻辣烫 9 款大模型对比仅各运行 1 次，缺乏多随机种子方差与长时运行 MTBF 数据。 [线索](https://www.sudo.ai/blog/sudo-skill-foundation-model)（关联：[《苏度科技（sudo robotics）基础技能（S1）架构与九模型实测复核》](../../blogs/%E5%88%9A%E5%88%9A%EF%BC%8C%E8%8B%8F%E5%BA%A6%E7%94%A89%E4%B8%AALLM%E9%AA%8C%E8%AF%81%E8%87%AA%E5%AE%B6S1%EF%BC%8C%E7%BC%93%E8%A7%A3%E4%BA%86%E5%A4%A7%E5%AE%B6%E7%9A%84%E9%83%A8%E7%BD%B2%E7%84%A6%E8%99%91%E3%80%82.md)）
- `not_disclosed`：官方博客第 04 节提出「虚实融合（仿真+真机+UMI+第一人称人类操作数据）」闭环，但未披露各类数据源配比权重、模型参数规模、端侧推理延迟与训练/推理芯片平台（未官方确认外部提及的平头哥 810E/M890 集群优化或 Astra 6.2 12 分钟对比数据）。 [线索](https://www.sudo.ai/blog/sudo-skill-foundation-model)（关联：[《苏度科技（sudo robotics）基础技能（S1）架构与九模型实测复核》](../../blogs/%E5%88%9A%E5%88%9A%EF%BC%8C%E8%8B%8F%E5%BA%A6%E7%94%A89%E4%B8%AALLM%E9%AA%8C%E8%AF%81%E8%87%AA%E5%AE%B6S1%EF%BC%8C%E7%BC%93%E8%A7%A3%E4%BA%86%E5%A4%A7%E5%AE%B6%E7%9A%84%E9%83%A8%E7%BD%B2%E7%84%A6%E8%99%91%E3%80%82.md)）

- [《苏度科技（sudo robotics）基础技能（S1）架构与九模型实测复核》](../../blogs/%E5%88%9A%E5%88%9A%EF%BC%8C%E8%8B%8F%E5%BA%A6%E7%94%A89%E4%B8%AALLM%E9%AA%8C%E8%AF%81%E8%87%AA%E5%AE%B6S1%EF%BC%8C%E7%BC%93%E8%A7%A3%E4%BA%86%E5%A4%A7%E5%AE%B6%E7%9A%84%E9%83%A8%E7%BD%B2%E7%84%A6%E8%99%91%E3%80%82.md)：已完成官方一手博客《基础技能：通用物理智能的基础设施》（2026-12）与前序报告《#sudo R1》（2026-04）穿透取证，补齐苏度科技（sudo robotics）、苏昊及 MiniMax 主体档案与本体关系，并登记多轮成功率分母、训练推理算力芯片及硬件成本未披露缺口。
