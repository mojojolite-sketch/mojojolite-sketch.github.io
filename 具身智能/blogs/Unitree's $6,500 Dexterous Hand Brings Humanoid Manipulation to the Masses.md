---
title: "Unitree's $6,500 Dexterous Hand Brings Humanoid Manipulation to the Masses"
type: blog_digest
sector: "具身智能"
source: "RoboKrunch · Unitree Dex5-S 官网规格"
published_at: "2026-09-27"
raw_sha256: "1035e6c0fc005c84e88825dd2d9cf19386871fc71a9c99a9facb4128e854da50"
material_version: "digest-material-1035e6c0fc005c84e88825dd2d9cf19386871fc71a9c99a9facb4128e854da50@1"
origin_url: "https://robokrunch.com/post/unitree-dex5-s-dexterous-hand-pricing"
trigger_source: "RoboKrunch"
trigger_url: "https://robokrunch.com/post/unitree-dex5-s-dexterous-hand-pricing"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "本体、灵巧手与触觉硬件"
topic_confidence: 0.9392
doc_kind: "research"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "dexterity_tactile", "pattern_id": "tactile_force_feedback", "system": "Unitree Dex5-S 全反向驱动 22-DoF 灵巧手", "entity": "宇树科技 (Unitree Robotics)", "mechanism": "1:1 成人手尺寸 620 g 内集成 22 路独立主动直驱关节与双编码器闭环（位置/速度/力矩/温度/电压/电流），全关节支持外力顺应反向驱动及极限冲击扭矩保护，1,000 Hz 控频且掌心相机无外置飞线直通。", "metric_or_tradeoff": "单手起售价 39,900 元（约 6,500 美元，较 Linker Hand L20 降价 20%），但峰值负载 2 kg（持续 1 kg）大幅让渡于 L20 的 10 kg，且标配版不含触觉与未披露量化循环次数。", "source_url": "https://robokrunch.com/post/unitree-dex5-s-dexterous-hand-pricing"}]
---

<a id="digest-1035e6c0fc005c84"></a>
# Unitree's \$6,500 Dexterous Hand Brings Humanoid Manipulation to the Masses

2026-09-27 · RoboKrunch · Unitree Dex5-S 官网规格 · 有来源缺口

[本地原件归档](../../../raw/1035e6c0fc005c84e88825dd2d9cf19386871fc71a9c99a9facb4128e854da50) · 固定材料版本 `digest-material-1035e6c0fc005c84e88825dd2d9cf19386871fc71a9c99a9facb4128e854da50@1` · [一手原站](https://robokrunch.com/post/unitree-dex5-s-dexterous-hand-pricing)

## 观点

- 观点：==宇树科技以 RMB 39,900 发布 22 主动自由度灵巧手 Dex5-S，大幅压低科研数采 BOM 门槛==；但产品牺牲 80% 峰值负载并剥离标配触觉，未证百万次寿命前难改写工业产线选型。
- 定义：Unitree Dex5-S 系 1:1 成人手比例 620 g 五指全直驱灵巧手，主打千赫兹闭环与全反向驱动。
- 背景与归属：综合 RoboKrunch（2026-09-27）与宇树 2026-09-21 Release 规格页整理。

## 命题界定、主旨定义与操作框架

RoboKrunch 两篇拆解指向同一判断：操作落地瓶颈已过参数表，正如文中所提“The Price Is the Product（价格即产品）”与“The Real Bottleneck Was Never the Brain（卡点不在大脑）”。大脑高速演进，但万元美元级灵巧手令下游遥操数采难以铺开。

- 仿生构型与防撞：作为 1:1 Human-Scale Five-Finger Dexterous Hand（仿人比例五指灵巧手），Dex5-S 按 Human Hand 的 Anatomy（仿生解剖结构）与 Dimension 将 Weight 控在 620 g，集成 22 个 Active DoF（主动自由度，简称 DOF/DoF）。
- 千赫兹闭环遥测：全关节反向驱动加极限冲击扭矩保护，碰撞时自然让步防打齿；单关节以 1,000 Hz 回传位置、速度、扭矩、温度、电压与电流，掌心相机内连消除腕部线束断折。
- 非对称 Pricing 对照：Dex5-S 售价 RMB 39,900（约 \$6,500，单自由度 ¥1,814），对标千台量产主力 Linker Hand（灵心巧手，20+ SKU）旗下的 Linker Hand L20（简称 Hand L20 或 L20，21 自由度、¥49,900）。

| 参数维度 | Unitree Dex5-S | Linker Hand L20 | 差异取舍 |
| --- | --- | --- | --- |
| 主动自由度 | 22 Active DoF | 21 Active DoF | +1 DoF |
| 单手定价 | RMB 39,900（约 \$6,500） | RMB 49,900 | 降价 20% |
| 抓握负载 Payload（最大承载重） | 持续 1 kg / 峰值 2 kg | 峰值 10 kg | 峰值降 80%（-8 kg） |
| 反向驱动与触觉 | 全 22 关节反向驱动；触觉选配 | 未披露 | 以防撞换重载 |

## 工业磨损红线与科研台经济账

降价把双臂 44-DoF 压进 ¥79,800（适配 G1/H1） → 科研台日采 500 至 1,000 次可服役 1 至 2 年 → ==反向驱动防撞大幅省下炸机维修费==（边界：弹钢琴与接球属编排演示，未证工业耐久）。

- 热密度缺口：按 200 W 峰值推算掌内热密度达 322.6 W/kg，但官方未公开 6 小时温漂曲线与循环寿限。
- 产线折旧红线：参照约 600 g 直驱的 Wuji Hand 2（20 DoF，\$14,600 至 \$16,000，空载寿命 ≥300,000 次），工业日拣 9,600 次仅撑 31.25 天；若带载止步 30 万至 50 万次，单机年折旧达 ¥56 万至 ¥93.2 万（远超普工 ¥8 万至 12 万年薪），与高端工业基线 Sharpa Wave（约 \$50,000、超 100 万次）形成分层。

## 交叉核查与口径边界

本工作台核查确认，本次未公开 1 kg 带载循环寿命、6 小时热降额及 Pro 触觉选配价，负载缺第三方实测，RoboKrunch 直言其为“裹在未验证占空比上的可信价格信号”。本工作台推断：在测出带载百万次无故障寿命前，行业将沿科研低价直驱与工厂外置肌腱/气动夹爪双轨分化。

---

## 原文摘录与一手信源存证

> Unitree built the Dex5-S at approximately one-to-one human hand scale, packing 22 degrees of freedom into a shell weighing roughly 620 grams. Every one of those 22 joints is an active degree of freedom — not a passive hinge dressed up in marketing language. The distinction matters. Passive joints follow; active joints decide.
> — 原文摘录，文字段落 1；证据 `digest-material-1035e6c0fc005c84e88825dd2d9cf19386871fc71a9c99a9facb4128e854da50-excerpt-1@2`

> The engineering headline is full back-drive capability across all 22 joints. When external force is applied, the fingers yield naturally rather than locking into rigid resistance. It is the mechanical equivalent of a handshake that gives slightly instead of fighting back — and it is precisely the behavior that separates a tool from a liability in unstructured environments.
> — 原文摘录，文字段落 2；证据 `digest-material-1035e6c0fc005c84e88825dd2d9cf19386871fc71a9c99a9facb4128e854da50-excerpt-2@2`

> Strip away the spec sheet and the actual story here is a number. The Dex5-S starts at 39,900 yuan, roughly \$6,500 excluding tax and shipping. In a category where high-degree-of-freedom dexterous hands have historically been quoted in the tens of thousands of dollars, this is not a discount. It is a repricing of the entire input layer of embodied intelligence.
> — 原文摘录，文字段落 3；证据 `digest-material-1035e6c0fc005c84e88825dd2d9cf19386871fc71a9c99a9facb4128e854da50-excerpt-3@2`

一手材料：

- Unitree's \$6,500 Dexterous Hand Brings Humanoid Manipulation to the Masses · RoboKrunch · [原站](https://robokrunch.com/post/unitree-dex5-s-dexterous-hand-pricing) · [主体档案：RoboKrunch](../entities/companies/RoboKrunch.md) · [本地原件](../../../raw/1035e6c0fc005c84e88825dd2d9cf19386871fc71a9c99a9facb4128e854da50)
  材料版本 `digest-material-1035e6c0fc005c84e88825dd2d9cf19386871fc71a9c99a9facb4128e854da50@1`；获取方式 `tg_approved_full_text`。
  > Unitree built the Dex5-S at approximately one-to-one human hand scale, packing 22 degrees of freedom into a shell weighing roughly 620 grams. Every one of those 22 joints is an active degree of freedom — not a passive hinge dressed up in marketing language. The distinction matters. Passive joints follow; active joints decide. — 原文提取
  > The engineering headline is full back-drive capability across all 22 joints. When external force is applied, the fingers yield naturally rather than locking into rigid resistance. It is the mechanical equivalent of a handshake that gives slightly instead of fighting back — and it is precisely the behavior that separates a tool from a liability in unstructured environments. — 原文提取
- Unitree Dex5-S 1:1 Human-Scale Five-Finger Dexterous Hand Release: 22 Active DoF, 620g Weight & RMB 39,900 (\$6,500) Pricing for G1/H1 · 宇树科技 (Unitree Robotics) · [原站](https://www.unitree.com/dex5-s) · [主体档案：宇树科技 (Unitree Robotics)](../entities/companies/%E5%AE%87%E6%A0%91%E7%A7%91%E6%8A%80%20%28Unitree%20Robotics%29.md) · [本地原件](../../../raw/4ac349de2158600222d0aa31727cd8746443d1b9128859ad25e6bc9e7bf10183)
  材料版本 `digest-material-4ac349de2158600222d0aa31727cd8746443d1b9128859ad25e6bc9e7bf10183@1`；获取方式 `tg_approved_source_update`。
  > 【信源巡检核心摘要】 宇树科技（Unitree Robotics）正式发布 1:1 人类尺寸五指灵巧手 Dex5-S（适配 G1 与 H1 人形机器人平台）：整手重量约 620g，具备 22 个主动自由度（22 Active DoF），全关节集成双编码器闭环控制、丝滑反向驱动（Backdrivability）与冲击力矩过载保护，官方首发单手定价降至 39,900 元人民币（约 \$6,500），将高自由度科研与遥操作灵巧手硬件 BOM 门槛压降至万美元以内。 — 原文提取

归属与范围：基于 RoboKrunch 拆解原文并穿透宇树科技官网（unitree.com/dex5-s）及库内既有 Dex5-S 与 Wuji Hand 档案：核对 22 主动 DoF、620 g、全关节反向驱动与冲击力矩保护、1 kg 持续 / 2 kg 峰值负载、1,000 Hz 控频及 ¥39,900（约 \$6,500 不含税运）价格；与 Linker Hand L20（¥49,900 / 21 DoF / 10 kg）及 Wuji Hand 2（\$14,600–\$16,000 / 20 DoF / 30 万次空载寿命）量化对照，并正面回应未决问题 q-thesis-dex5s-microgear-thermal-300k-cycle-tco 的循环寿命缺口。

来源缺口：

- `not_disclosed`：正面回应未决问题 q-thesis-dex5s-microgear-thermal-300k-cycle-tco：RoboKrunch 原文与宇树官网（unitree.com/dex5-s）均未披露 Dex5-S 在空载或 1 kg 额定连续带载下的量化抓握循环寿命次数（官网仅定性表述「超长弯折耐久测试」，RoboKrunch 亦直言其为「unproven duty cycle」），尚无法证实能否突破 Wuji Hand 30 万次微齿轮疲劳寿命瓶颈。 [线索](https://www.unitree.com/dex5-s)
- `not_disclosed`：Dex5-S Pro 选配触觉传感阵列的独立售价、税费/运费外溢及连续 6 小时工作下的绕组温升与扭矩降额曲线均未在公开规格中量化披露；RoboKrunch 对「Linker Hand 千台级量产」与「Source 1 / Source 2 / Head Tech」引语亦未附可公开审计的原出处链接。 [线索](https://robokrunch.com/post/unitree-dex5-s-dexterous-hand-pricing)

[返回赛道总览](../赛道总览.md#digest-1035e6c0fc005c84) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
