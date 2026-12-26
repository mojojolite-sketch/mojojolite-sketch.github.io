---
title: "Berkeley Humanoid（arXiv:2407.21781）：面向学习型控制的 \\$9,955 中型双足平台"
type: blog_digest
sector: "具身智能"
source: "arXiv:2407.21781 (UC Berkeley Hybrid Robotics)"
published_at: "2026-12-25"
raw_sha256: "9837b437b2097c1f52f2cb916f701e77e5baf585d671a012258afef233f0312c"
material_version: "digest-material-9837b437b2097c1f52f2cb916f701e77e5baf585d671a012258afef233f0312c@1"
origin_url: "https://arxiv.org/abs/2407.21781/"
trigger_source: "Qiayuan Liao"
trigger_url: "https://arxiv.org/abs/2407.21781/"
trigger_title: "2407.21781"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "本体、灵巧手与触觉硬件"
topic_confidence: 0.8383
doc_kind: "paper"
research_lens: "tech_arch"
---

<a id="digest-9837b437b2097c1f"></a>
# Berkeley Humanoid（arXiv:2407.21781）：面向学习型控制的 \$9,955 中型双足平台

2026-12-25 · arXiv:2407.21781 (UC Berkeley Hybrid Robotics) · 有来源缺口

[本地原件归档](../../../raw/9837b437b2097c1f52f2cb916f701e77e5baf585d671a012258afef233f0312c) · 固定材料版本 `digest-material-9837b437b2097c1f52f2cb916f701e77e5baf585d671a012258afef233f0312c@1` · [一手原站](https://arxiv.org/abs/2407.21781/)

## 观点

- 观点：Berkeley Humanoid 用去除弹簧阻尼与闭链的直驱关节结构换取极小仿真复杂度，==小批量总成本 \$9,955 USD==，仅靠轻量域随机化即实现室外长距离行走与 38 次摔倒零结构损毁。
- 定义：面向 Learning-based Control 研究的 16 kg 全电动中型双足 Humanoid 平台（高 0.85 m，约 5 岁儿童体型）。
- 背景与归属：UC Berkeley（Qiayuan Liao、Bike Zhang、Zhongyu Li、Koushil Sreenath 等）于 2024-07-31 提交 arXiv。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1: Design, training, and sim-to-real deployment of our custom-built humanoid w…](assets/auto_pdf_9837b437_fig1.webp)
![原论文 p.4 · Figure 2: Overview of design: (a) main components, (b) joints and key dimensions, (c)…](assets/auto_pdf_9837b437_fig2.webp)
![原论文 p.4 · Figure 3: (a) Exposed view and (b) cross view of one of our custom actuators.](assets/auto_pdf_9837b437_fig3.webp)
![原论文 p.8 · Figure 4: Omnidirectional Walking. (a-c) The robot walks forward, turns in place, and…](assets/auto_pdf_9837b437_fig4.webp)
![原论文 p.9 · Figure 5: Walking on Various Terrains. (a) The robot walks on eight different types o…](assets/auto_pdf_9837b437_fig5.webp)
![原论文 p.10 · Figure 7: Recored GPS visualization of a long distance walking.](assets/auto_pdf_9837b437_fig7.webp)
![原论文 p.11 · Figure 8: Sim-to-real gap evaluation. We show trajectories for commanded (blue) and…](assets/auto_pdf_9837b437_fig8.webp)
![原论文 p.11 · Figure 9: Hopping with (a) both legs and (b) a single leg, with noticeable flight ph…](assets/auto_pdf_9837b437_fig9.webp)
<!-- primary-visual-gallery:end -->

## 设计取舍与硬件参数

- 面向仿真的机械取舍：弹簧与闭链连杆增加并行仿真方程开销 → 取消所有柔性吸能部件与闭链机构，所有执行器配交叉滚子轴承直接构成关节 → ==简化多刚体动力学并收窄 sim-to-real 差距==。
- 构型与通信：单腿 6 DoF（大腿 220 mm、小腿 180 mm），双腿总计 12 DoF；自研电机驱动器与手机级 IMU 均运行定制 EtherCAT 从站，机载 PC 以 1 kHz–4 kHz 频率通信（保留 USB/以太网外接相机与雷达）。
- 小批量 BOM 成本（Table 3）：执行器 5013×2（单价 \$422）、8513×6（单价 \$570）、8518×2（单价 \$639）、10413×2（单价 \$676）；IMU \$50、躯干 \$410、腿部×2（单价 \$974）、PC \$347、电池×2（单价 \$153），合计 \$9,955 USD。
- 轻量化与易维护：双电池置于躯干保护仓支持快换，机身内建路由器提供有线/无线调试接口。

## 实测验证与局限边界

- Sim-to-real 速度跟踪（60 s 试验，无历史输入与在线辨识）：矢状方向仿真平均误差 0.051 m/s、真机 0.058 m/s；侧向仿真 0.086 m/s、真机 0.1156 m/s。
- 室外长距离行走：UC Berkeley 校园自由行走 10 min、总距离 364 m；非铺装陡坡（平均 20°，受限于踝关节上仰行程而倒走上坡）连续攀爬超 5 min、距离 96 m。
- 耐摔可靠性：项目累计记录 38 次室外与水泥地摔倒，==仅 2 次因螺丝松动与脱胶故障==，无结构件损毁，多数情况 3 s–5 s 内复位恢复。
- 局限边界：为聚焦双足移动省略了两只 4-DoF 手臂；高动态任务所需的饱和扭矩-电流非线性与电机热保护尚未纳入仿真，关节背隙、行程与机械强度仍需迭代。

---

## 原文摘录与一手信源存证

> Abstract:We introduce Berkeley Humanoid, a reliable and low-cost mid-scale humanoid research platform for learning-based control.
> — 原文摘录，文字段落 1；证据 `digest-material-9837b437b2097c1f52f2cb916f701e77e5baf585d671a012258afef233f0312c-excerpt-1@1`

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.
> — 原文摘录，文字段落 2；证据 `digest-material-9837b437b2097c1f52f2cb916f701e77e5baf585d671a012258afef233f0312c-excerpt-2@1`

> Both individuals and organizations that work with arXivLabs have embraced and accepted our values of openness, community, excellence, and user data privacy.
> — 原文摘录，文字段落 3；证据 `digest-material-9837b437b2097c1f52f2cb916f701e77e5baf585d671a012258afef233f0312c-excerpt-3@1`

一手材料：

- 2407.21781 · Qiayuan Liao · [原站](https://arxiv.org/abs/2407.21781/) · [主体档案：UC Berkeley Hybrid Robotics](../entities/labs/UC%20Berkeley%20Hybrid%20Robotics.md) / [主体档案：Qiayuan Liao](../entities/people/Qiayuan%20Liao.md) · [本地原件](../../../raw/9837b437b2097c1f52f2cb916f701e77e5baf585d671a012258afef233f0312c)
  材料版本 `digest-material-9837b437b2097c1f52f2cb916f701e77e5baf585d671a012258afef233f0312c@1`；获取方式 `tg_approved_full_text`。
  > Abstract:We introduce Berkeley Humanoid, a reliable and low-cost mid-scale humanoid research platform for learning-based control. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取

归属与范围：已穿透抓取 arXiv:2407.21781v1 HTML 全文（57,771 字符），核对硬件参数、Table 3 分项 BOM 成本（合计 \$9,955 USD）、EtherCAT 频率、sim-to-real 跟踪误差与 38 次摔倒可靠性记录。

来源缺口：

- `not_disclosed`：上肢操作与电机饱和/热保护建模：平台设计了两只 4-DoF 手臂但本阶段省略以聚焦双足移动；高动态工况下的扭矩-电流非线性饱和与热保护尚未纳入仿真。

[返回赛道总览](../赛道总览.md#digest-9837b437b2097c1f) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
