---
title: "Unitree Dex5-S 1:1 Human-Scale Five-Finger Dexterous Hand Release: 22 Active DoF, 620g Weight & RMB 39,900 ($6,500) Pricing for G1/H1"
type: blog_digest
sector: "具身智能"
source: "宇树科技 (Unitree Robotics) · Dex5-S 官方规格"
published_at: "2026-09-21"
raw_sha256: "4ac349de2158600222d0aa31727cd8746443d1b9128859ad25e6bc9e7bf10183"
material_version: "digest-material-4ac349de2158600222d0aa31727cd8746443d1b9128859ad25e6bc9e7bf10183@1"
origin_url: "https://www.unitree.com/dex5-s"
trigger_source: "宇树科技 (Unitree Robotics)"
trigger_url: "https://www.unitree.com/dex5-s"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "本体、灵巧手与触觉硬件"
topic_confidence: 0.9096
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "dexterity_tactile", "pattern_id": "tactile_force_feedback", "system": "Unitree Dex5-S / Dex5-S Pro 五指灵巧手", "entity": "宇树科技 (Unitree Robotics)", "mechanism": "掌指内置22组微电机+微减速器全直驱并配电机/输出端双编码器闭环、低阻抗反向驱动与防撞过载滑移保护，千兆以太网共线直通掌心RGB相机", "metric_or_tradeoff": "620g重，单手39,900元(约6,500美元)，持续1kg/峰值2kg；标准版剥离触觉阵列，322.6 W/kg热密度与未披露循环寿命限连续产线应用", "source_url": "https://www.unitree.com/dex5-s"}, {"layer_id": "data_acquisition", "pattern_id": "teleop_umi_handheld", "system": "Unitree G1 + Dex5-S + DexUMI 数采实验台", "entity": "宇树科技 (Unitree Robotics)", "mechanism": "采用Unitree G1双足整机+一对22-DoF全直驱Dex5-S+开源DexUMI 1:1外骨骼组合，以全反向驱动与内置掌心相机消除跨腕飞线，构建科研与遥操数采台", "metric_or_tradeoff": "双臂44-DoF全套BOM压至20-25万元，适合日采数百至千次抓握(30万次寿命约1-2年)，而非日均9,600次工业产线", "source_url": "https://www.unitree.com/dex5-s"}]
---

<a id="digest-4ac349de21586002"></a>
# Unitree Dex5-S 1:1 Human-Scale Five-Finger Dexterous Hand Release: 22 Active DoF, 620g Weight & RMB 39,900 (\$6,500) Pricing for G1/H1

2026-09-21 · 宇树科技 (Unitree Robotics) · Dex5-S 官方规格 · 有来源缺口

[本地原件归档](../../../raw/4ac349de2158600222d0aa31727cd8746443d1b9128859ad25e6bc9e7bf10183) · 固定材料版本 `digest-material-4ac349de2158600222d0aa31727cd8746443d1b9128859ad25e6bc9e7bf10183@1` · [一手原站](https://www.unitree.com/dex5-s)

## 观点
- 观点：宇树 Dex5-S 以 ¥39,900（约 \$6,500，¥1,814/DoF）击穿 22 主动自由度五指灵巧手定价，靠的是剥离触觉阵列（留给 Pro 版）、模块化微减速器直驱与持续负载下调至 1 kg。受限于 322.6 W/kg 掌内高热功率密度与未公开的额定循环寿命（参考同构 Wuji Hand 约 30 万次），它本质上是面向科研与数采的高性价比标准件，暂不具备替代 24/7 产线气动夹爪的耐久条件。
- 定义：1:1 成人手尺寸（102×187×26 mm）、620 g、22 主动 DoF 全直驱可反向驱动五指灵巧手，原生适配宇树 G1 与 H1 腕部接口。
- 背景与归属：宇树科技官方规格页 `unitree.com/dex5-s`，具借低关节单价绑定生态立场。

![宇树 Unitree Dex5-S 五指灵巧手：22 主动自由度全直驱拓扑、全球主流灵巧手价格寿命横比与 322.6 W/kg 热力学及 30 万次工业磨损复核](assets/unitree_dex5s_22dof_lifespan_comparison.svg)

## 相对前代 Dex5-1 的主要规格增量

Unitree Robotics 本次发布的 Human-Scale Five-Finger Dexterous Hand Release 主打 Weight 620g、Pricing RMB 39,900 与全关节 Backdrivability。

- 减重与构型：整重由前代 ~1,100 g 压至 620 g（减重 43.6% / 480 g），大幅降低 G1 小臂末端摆动惯量；在 20 DoF 基础上为小指新增 1 个独立侧摆/翻滚轴（拇 5 + 三指×4 + 小 5 = 22 Active DoF，零被动耦合连杆），强化掌内拱曲与细柄工具包络对握。
- 传动与接口：放弃欠驱动四连杆与跨腕鲍登腱绳，掌指内置 22 组微电机加微减速器全直驱，全关节支持低阻抗反向驱动、双编码器（位置/角速度/估算力矩/相电流/绕组温度）与极限冲击过载保护。宽压 15–65 V（XT30），峰值 200 W；提供千兆车载以太网（1000BASE-T1）、USB 与 RS-485，掌心相机可直接接入并共用腕部线缆回传。
- 负载与分级拆卖：持续额定负载 1 kg，峰值 2 kg，单指尖约 10 N（前代 Dex5-1 峰值 3.5–4.5 kg，轻量化带来约一半抓力折让）；94 点表皮触觉阵列移至高配 Dex5-S Pro 版。

## 全球六大灵巧手横比

| 型号与厂商 | 自由度 | 传动拓扑 | 整重 | 负载 / 指尖力 | 触觉配置 | 标称寿命 | 售价（单 DoF 均价） |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 宇树 Dex5-S / S Pro | 22 主动 | 掌内微电机+微减速器全直驱 | 620 g | 持续 1 kg / 峰值 2 kg；~10 N | 标准版无；Pro 版带 | 未量化披露 | ¥39,900（¥1,814/DoF） |
| 宇树 Dex5-1 / 1P | 20 主动 | 微力控复合齿轮 | ~1,100 g | 峰值 3.5–4.5 kg | 1P 带 94 点阵列 | 未量化披露 | 高于 Dex5-S |
| 无际 Wuji Hand 2 | 20 主动 | 掌内微电驱全直驱 | 580–600 g | 轻载科研 | 可选指尖扩展 | 空载 ≥300,000 次 | \$14,600–\$16,000（¥5,400/DoF） |
| Sharpa Wave W01/W02 | 22 / 21 | 工业级精密复合驱动 | ~1.3 kg / <750 g | 高刚度工具操作 | 高分辨率多维视触觉 | 整手 >100 万次；指套 >10 万次 | ~\$50,000（¥16,360/DoF） |
| 灵巧智能 DexHand021 | S:8 / Pro:18 主动 | 仿生双腱绳腕手一体 | S ~600 g | S 额定 2.5 kg / 最大 5 kg | 多维力触觉 0.1 N | S 20 万次；Pro 30–50 万次 | S ~¥9,600；Pro ¥96k–98k |
| 英国 Shadow Hand | 20 主动 | 20 电机外置前臂+跨腕腱绳 | ~4.3 kg | 经典科研标杆 | 可选 BioTac | 腱绳需定期张紧 | \$60k–\$100k+ |
| Tesla Optimus Gen-3 | 22 主动 | 50 执行器外置前臂远程传动 | 随整机 ~57 kg | 面向工厂连续重载 | 多维力触觉闭环 | 闭源未公售 | 不单独外售 |

## 三项工程与商业核查

- 热力学硬墙（本工作台测算）：200 W 峰值塞入 0.62 kg 壳体，比功率密度达 322.6 W/kg 且无主动散热。按铝合金比热容 $c \approx 890\text{ J/(kg}\cdot\text{K)}$、400 g 铝件吸热（约 356 J/K）推算，若堵转维持 40 W 平均铜损发热，自然对流下每分钟温升 6–7 °C，连续满负荷握持 5–8 分钟即可触发过温降额，这解释了持续负载为何锁在 1 kg。
- 30 万次寿命与耗材账（本工作台推断）：防撞保护应对偶发摔机断齿，无法消除微齿轮高频啮合疲劳磨损。参考同构 Wuji Hand 30 万次寿命，在日均抓握 9,600 次的工厂工位仅支撑 31.25 天；即使双手一对 ¥79,800，若带载寿命落在 30–50 万次，年换手折旧仍达 ¥56 万–¥95.76 万，远超普工年薪（¥8 万–12 万）。
- 真正的战略生态位（本工作台核查）：在日均数百至千余次抓握的科研与遥操数采场景，30 万次寿命足够服役 1–2 年。G1 整机加一对 Dex5-S（¥79,800）配合开源外骨骼，把双臂 44-DoF 灵巧操作实验台 BOM 从 ¥70 万+（一对 Sharpa 手）砍进 ¥20 万–25 万区间，成为 VLA/WAM 科研事实标准底座。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 宇树科技（Unitree Robotics）正式发布 1:1 人类尺寸五指灵巧手 Dex5-S（适配 G1 与 H1 人形机器人平台）：整手重量约 620g，具备 22 个主动自由度（22 Active DoF），全关节集成双编码器闭环控制、丝滑反向驱动（Backdrivability）与冲击力矩过载保护，官方首发单手定价降至 39,900 元人民币（约 \$6,500），将高自由度科研与遥操作灵巧手硬件 BOM 门槛压降至万美元以内。
> — 原文摘录，文字段落 1；证据 `digest-material-4ac349de2158600222d0aa31727cd8746443d1b9128859ad25e6bc9e7bf10183-excerpt-1@1`

一手材料：

- Unitree Dex5-S 1:1 Human-Scale Five-Finger Dexterous Hand Release: 22 Active DoF, 620g Weight & RMB 39,900 (\$6,500) Pricing for G1/H1 · 宇树科技 (Unitree Robotics) · [原站](https://www.unitree.com/dex5-s) · [主体档案：宇树科技 (Unitree Robotics)](../entities/companies/%E5%AE%87%E6%A0%91%E7%A7%91%E6%8A%80%20%28Unitree%20Robotics%29.md) · [本地原件](../../../raw/4ac349de2158600222d0aa31727cd8746443d1b9128859ad25e6bc9e7bf10183)
  材料版本 `digest-material-4ac349de2158600222d0aa31727cd8746443d1b9128859ad25e6bc9e7bf10183@1`；获取方式 `tg_approved_source_update`。
  > 【信源巡检核心摘要】 宇树科技（Unitree Robotics）正式发布 1:1 人类尺寸五指灵巧手 Dex5-S（适配 G1 与 H1 人形机器人平台）：整手重量约 620g，具备 22 个主动自由度（22 Active DoF），全关节集成双编码器闭环控制、丝滑反向驱动（Backdrivability）与冲击力矩过载保护，官方首发单手定价降至 39,900 元人民币（约 \$6,500），将高自由度科研与遥操作灵巧手硬件 BOM 门槛压降至万美元以内。 — 原文提取

归属与范围：完成宇树科技 Unitree Dex5-S / Dex5-S Pro 五指灵巧手官方规格穿透复核并与前代 Dex5-1P、无际手 Wuji Hand 2、Sharpa Wave、灵巧智能 DexHand021、Shadow Hand 及 Tesla Optimus Gen-3 横向拉通对账：还原 102×187×26 mm 1:1 尺寸、620g 铝合金机身（较前代减重 43.6%）、小指新增 Roll 轴共 22 主动自由度微减速器全直驱反向驱动与全关节防撞保护、1000BASE-T1 千兆网掌心相机直通设计，穿透复核 ¥39,900（¥1,814/DoF）标准版剥离触觉阵列的定价结构、322.6 W/kg 掌内热功率密度上限及未披露循环寿命下的工业高频拣选耗材折旧账本。

来源缺口：

- `not_disclosed`：宇树科技 Dex5-S 官方规格页仅定性描述「超长弯折耐久测试」，未披露空载或 1 kg 额定带载下的量化抓握循环寿命次数，亦未公开搭载表皮触觉传感阵列的 Dex5-S Pro 版本具体售价、触觉点阵密度及单点按压疲劳寿命。 [线索](https://www.unitree.com/dex5-s)

[返回赛道总览](../赛道总览.md#digest-4ac349de21586002) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
