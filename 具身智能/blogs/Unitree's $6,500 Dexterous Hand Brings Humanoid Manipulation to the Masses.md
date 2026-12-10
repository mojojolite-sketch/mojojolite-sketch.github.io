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

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==核心定义==：本篇解析 [宇树科技 (Unitree Robotics)](../entities/companies/%E5%AE%87%E6%A0%91%E7%A7%91%E6%8A%80%20%28Unitree%20Robotics%29.md) 1:1 成人手尺寸五指灵巧手 Unitree Dex5-S 的定价与机械取舍——在 620 g 壳体内集成 22 个全部主动自由度、全关节可反向驱动与极限冲击扭矩保护，以 ¥39,900（约 \$6,500）将多指手单自由度采购门槛压至 ¥1,814，主攻科研与遥操数采生态。
- 背景与归属（口径与利益相关方披露）：综合硬件分析站 [RoboKrunch](https://robokrunch.com/post/unitree-dex5-s-dexterous-hand-pricing)（2026-09-27）与宇树官方 [Dex5-S 规格页](https://www.unitree.com/dex5-s)（2026-09-21）及库内 [Dex5-S 深度拆解](Unitree%20Dex5-S%201_1%20Human-Scale%20Five-Finger%20Dexterous%20Hand%20Release_%2022%20Active%20DoF%2C%20620g%20Weight%20%26%20RMB%2039%2C900%20%28%246.md)。RoboKrunch 属第三方拆解专栏；宇树为生态锁定采取标配极简低价策略，高成本触觉阵列与寿命下限未在标准版硬性承诺。
- 核心实证与边界：公开参数为 22 主动 DoF、620 g、1 kg 持续 / 2 kg 峰值负载、1,000 Hz 控频与无外置飞线掌心相机直连，售价比 Linker Hand L20（¥49,900、21 DoF）低 20%。边界在于峰值负载比 L20（10 kg）少 8 kg、触觉须选配 Pro 版，且针对 `q-thesis-dex5s-microgear-thermal-300k-cycle-tco` 仍未披露任何量化循环次数与 6 小时温升曲线。

### 核心机制与关键数据

1. 全 22 关节反向驱动（Backdrivability）与 1,000 Hz 感知闭环：
   - 机械顺应与防撞：1:1 成人手尺寸（1:1 human hand scale，重 620 grams）内集成 22 路全主动直驱关节，施加外力时手指自然让步（类似握手微退）并配合极限冲击扭矩保护（limit impact torque protection），在发生碰桌、到达限位或意外跌倒时防止内部微齿轮直接打齿报废；额定连续工作负载（continuous payload）为 1 kg、峰值负载（max payload）为 2 kg。
   - 状态遥测与无飞线布线：单关节同步回传位置、速度、扭矩、温度、电压与电流六维遥测，控制频率跑在 1,000 Hz（毫秒级响应，正面匹配赛道判断 T1 的 1,000 Hz 伺服控制层要求），掌心相机采用内部直连消除传统腕部外挂线束疲劳断裂点；此外宇树官方明确提及针对长时间重复训练做了热管理优化（库内已有记录核算其 200 W 峰值功率对应 322.6 W/kg 掌内高热功率密度）。
2. 价格颠覆的实质拆解（Price Repricing：¥39,900 vs Linker Hand L20 ¥49,900）：
   - 宇树对 Linker Hand L20 采取了鲜明的非对称降维定价（-20% 单价、+1 DoF）：用 2 kg 最大抓握力替代 L20 的 10 kg 重载能力，且把表皮触觉传感器作为单独选配（Pro 版）。
   - 产业意义拆分：RoboKrunch 指出弹钢琴、剪纸、接球与开易拉罐等演示视频属于编排动作（choreography），尚不足以充当连续生产证明；真正的拐点在于把「双臂 44-DoF 灵巧手采购成本」压进 ¥79,800，使高校与模型团队能够围绕 [G1 + Dex5-S](Unitree%20Dex5-S%201_1%20Human-Scale%20Five-Finger%20Dexterous%20Hand%20Release_%2022%20Active%20DoF%2C%20620g%20Weight%20%26%20RMB%2039%2C900%20%28%246.md) 批量搭建遥操数采工作台，解决此前手部硬件比大脑还贵的资金错配。
3. 正面回应未决问题 `q-thesis-dex5s-microgear-thermal-300k-cycle-tco`（与 Wuji Hand 30 万次寿限量化对照）：
   - 本工作台核查确认，本次 RoboKrunch 拆解与宇树官网更新均未闭合 `q-thesis-dex5s-microgear-thermal-300k-cycle-tco`（缺口保留为 `not_disclosed`）：RoboKrunch 原文仅称热管理设计决定了「连续重复操作 6 小时后关节是否发生温漂」，并在文末把 Dex5-S 定性为「裹在未经验证占空比（unproven duty cycle）上的可信价格信号」。
   - 量化对照账本（本工作台测算，引用 [Where Physical AI Is Heading](Where%20Physical%20AI%20Is%20Heading.md) 与 [无际科技 Wuji Hand 2](Unitree%20Dex5-S%201_1%20Human-Scale%20Five-Finger%20Dexterous%20Hand%20Release_%2022%20Active%20DoF%2C%20620g%20Weight%20%26%20RMB%2039%2C900%20%28%246.md)）：同属约 600 g 掌内直驱拓扑的 Wuji Hand 2 标称空载抓握寿命仅 ≥300,000 次；在日均 9,600 次的工业高频拣选工位上，30 万次寿命对应仅 31.25 天（约 1 个月）损耗周期。即便 Dex5-S 单手降到 ¥39,900（双臂 ¥79,800），若实际带载疲劳寿限仍处于 30 万–50 万次区间，单台机器人每年仅更换双手的耗材折旧即达 ¥56 万–¥93.2 万（仍远超国内普工 ¥8 万–12 万年薪）；相反，在日采 500–1,000 次的科研数采台场景下，30 万次寿命可持续服役 300–600 天（1–2 年），全反向驱动防撞反而显著降低了 RL 碰撞炸机维修费。

### 横向对比

| 型号与厂商 | 主动 DoF / 整重 | 负载能力 (持续 / 峰值) | 触觉与传感配置 | 公开循环寿命基准 | 公开单价与核心定位 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Unitree Dex5-S (本文) | 22 DoF / 620 g | 1 kg / 2 kg | 双编码器六维遥测，1,000 Hz；触觉仅限选配 Pro | 未量化披露（仅定性耐久描述） | ¥39,900 (~\$6,500) · 科研/遥操数采标配底座 |
| Linker Hand L20 | 21 DoF / 未见同表标注 | — / 10 kg | 工业多 SKU 线（20+ SKU） | 未在本文披露 | ¥49,900 (高出 25%) · 高负载工业适配 |
| [Wuji Hand 2](../entities/companies/%E6%97%A0%E9%99%85%E7%A7%91%E6%8A%80%20%28Wuji%20Tech%29.md) | 20 DoF / 580–600 g | 轻载科研操作 | Hand 2.2 可选五指尖触觉垫 | 空载抓握 ≥300,000 次（工业约 31 天） | \$14,600–\$16,000 (约 ¥10.8 万) · 科研直驱对照 |
| [Sharpa Wave](../entities/companies/Sharpa.md) W01 / W02 | 22 / 21 DoF (~1.3 kg / <750 g) | 高刚度精密工具 | 高分辨率多维视触觉指尖 | 本体 >1,000,000 次；触觉指垫 >100,000 次 | ~\$50,000 (约 ¥36 万) · 顶配触觉闭环基线 |

注：Unitree Dex5-S 与 Linker Hand L20 核心数据来自 RoboKrunch 原文及宇树官网；Wuji Hand 2 与 Sharpa Wave 参数引自库内 [Dex5-S 深度横评](Unitree%20Dex5-S%201_1%20Human-Scale%20Five-Finger%20Dexterous%20Hand%20Release_%2022%20Active%20DoF%2C%20620g%20Weight%20%26%20RMB%2039%2C900%20%28%246.md) 与 [Where Physical AI Is Heading](Where%20Physical%20AI%20Is%20Heading.md)。

### 核心观点

- ==观点==：本工作台判断，Unitree Dex5-S 以 ¥39,900 与全 22 关节反向驱动彻底改写了「多指灵巧手科研数采工作台」的 BOM 门槛，但这把手以牺牲 80% 峰值负载（2 kg vs L20 10 kg）并剥离标配触觉为代价，且因未披露量化循环次数与 6 小时持续热降额曲线，尚无证据推翻「掌内微齿轮直驱受困于 30 万次工业磨损红线（T4）」；在宇树或第三方测出 1 kg 带载百万次级 MTBF 数据前，灵巧手市场仍将沿「科研/数采用掌内直驱（Dex5-S / Wuji）+ 24/7 重载工厂用前臂外置肌腱/专用气动夹爪」双轨分化。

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
