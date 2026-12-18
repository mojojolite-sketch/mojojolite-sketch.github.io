---
title: "Closing the loop: How to model the Unitree G1's push-rod ankle in MuJoCo（闭环重建：如何在 MuJoCo 中建模宇树 G1 的推杆式踝关节）"
type: blog_digest
sector: "具身智能"
source: "Kevin Zakka & Qiayuan Liao (UC Berkeley BAIR)"
published_at: "2026-11-17"
raw_sha256: "1982393b7255196a1038db618be49f436fc6ad05a20e4c9b8a935c2f93460df2"
material_version: "digest-material-1982393b7255196a1038db618be49f436fc6ad05a20e4c9b8a935c2f93460df2@1"
origin_url: "https://kzakka.com/closing-the-loop/"
trigger_source: "human five"
trigger_url: "https://mp.weixin.qq.com/s/57cru8YYFZIK1dcK-a7PfQ"
trigger_title: "Closing the loop：如何在 MuJoCo 中建模 Unitree G1 的推杆式踝关节"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "仿真与评测基准"
topic_confidence: 0.6836
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "sim_verification", "pattern_id": "sim2real_domain_rand", "system": "Unitree G1 Closed-Loop Ankle (MuJoCo)", "entity": "Kevin Zakka & Qiayuan Liao", "mechanism": "用 4 条 Fixed Tendon 复现耦合机械限位，通过 Spatial Tendon 或双铰链刚体配合 Connect 约束还原推杆闭链，并以闭式重置与 Discrete 积分器消除 4 ms 步长发散。", "metric_or_tradeoff": "串联模型致 1.5% 支撑脚超出限位超 1 度、独立电机增益致舞蹈失败率由 16% 升至 20%；Tendon/Connect 分别增 4/12 个自由度与约束。", "source_url": "https://kzakka.com/closing-the-loop/"}]
---

<a id="digest-1982393b7255196a"></a>
# Closing the loop: How to model the Unitree G1's push-rod ankle in MuJoCo（闭环重建：如何在 MuJoCo 中建模宇树 G1 的推杆式踝关节）

2026-11-17 · Kevin Zakka & Qiayuan Liao (UC Berkeley BAIR) · 有来源缺口

[本地原件归档](../../../raw/1982393b7255196a1038db618be49f436fc6ad05a20e4c9b8a935c2f93460df2) · 固定材料版本 `digest-material-1982393b7255196a1038db618be49f436fc6ad05a20e4c9b8a935c2f93460df2@1` · [一手原站](https://kzakka.com/closing-the-loop/) · [触发线索（human five）](https://mp.weixin.qq.com/s/57cru8YYFZIK1dcK-a7PfQ)

## 观点

- 观点：对 Unitree G1 推杆式踝关节，用拟合机械限位配合低自由度串联模型即可完成初步 RL 训练，但部署前必须在闭环模型上完成动力学与增益校验。
- 定义：本文针对宇树科技 G1 双足机器人推杆并联踝关节在 MuJoCo 仿真中的失真问题，给出从硬件限位拟合、闭环传动建模到数值稳定初始化的完整工程方案。
- 背景与归属：场景与利益：开源仿真工具生态推广（作者 Kevin Zakka 与 Qiayuan Liao 为 mjlab 核心开发者，于 2026 年 11 月 16 日联合发布技术博客并开源 Apache 2.0 协议模型代码，意在完善 G1 在 MuJoCo/mjlab 下的高保真验证闭环，与宇树官方无商业利益披露）。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_1982393b_fig1.webp)
![触发稿配图](assets/auto_web_1982393b_fig2.webp)
![触发稿配图](assets/auto_web_1982393b_fig3.webp)
![触发稿配图](assets/auto_web_1982393b_fig4.webp)
![触发稿配图](assets/auto_web_1982393b_fig5.webp)
![触发稿配图](assets/auto_web_1982393b_fig6.webp)
![触发稿配图](assets/auto_web_1982393b_fig7.webp)
![触发稿配图](assets/auto_web_1982393b_fig8.webp)
![触发稿配图](assets/auto_web_1982393b_fig9.webp)
<!-- primary-visual-gallery:end -->

## 硬件实测与机械限位编码

传统串联模型将踝关节简化为独立驱动的 Pitch 与 Roll 铰链（Hinge Joint），在 Pitch–Roll 平面形成矩形可达域，并忽略小腿（Shank）双电机经曲柄（Crank）与推杆（Push Rod）构成的并联传动机构。作者实测 G1 硬件发现，中立 Pitch 附近足部 Roll 可达 16°–18°（略超串联模型 ±15° 上限），但在极限 Pitch 姿态下可用 Roll 急剧收窄，导致矩形四角被物理限位裁切；若沿用矩形限位做 LAFAN1 动作重定向，1.5 % 的承重足部姿态会超出真实边界 1° 以上（最大拟合偏差约 2°）。

为在 MuJoCo 中还原边界，作者保留 ±15°（0.2618 rad）的 Roll 关节限位，并利用四条线性不等式裁切矩形四角，每条边界通过上限受限的 Fixed Tendon（固定肌腱）实现。由于 mjlab 等训练框架默认仅依据 Joint Range 计算软限位与重置裁剪，接入 Fixed Tendon 后需同步将四条边界内缩并投影初始姿态。

## 闭环传动建模与三种方案对比

每根推杆约束曲柄末端与足部连接点间的固定长度 L，使双电机与双足关节的四自由度缩减为两个独立自由度，并在极限位置外出现两种装配分支（Assembly Configurations）汇合与无解区。因 MuJoCo 刚体层级必须维持运动学树（Kinematic Tree），无法直接形成刚体闭环，作者给出两类闭环实现并对比三种建模方案：

- 肌腱闭环模型（Tendon）：用 Spatial Tendon 连接曲柄末端与足部锚点，配合 Equality Constraint 锁定初始参考构型（qpos0）长度，每侧仅增 1 个标量约束即可复现无质量推杆的几何与力传递。
- 推杆刚体模型（Rod body）：将推杆显式建为刚体并赋予测量惯性，曲柄端用两个正交铰链替代会引入绕轴自转的 Ball Joint，足端通过 Connect Equality Constraint 连接（时间常数 10 ms、阻尼比 1，0.1 mm 违约内阻抗由 0.95 升至 0.99），且需开启 diagexact 精确评估轻质推杆的约束空间惯量对角线。

| 建模维度 | 串联模型（Serial） | 肌腱闭环模型（Tendon） | 推杆刚体模型（Rod body） |
| --- | --- | --- | --- |
| 电机角度与速度状态 | 无 | 完整保留 | 完整保留 |
| 随姿态变化的扭矩、速度与折算惯量 | 无（固定 Armature） | 完整捕捉 | 完整捕捉 |
| 单电机独立扭矩上限（±25 N·m） | 无（固定轴向 ±50 N·m） | 驱动端在电机时生效 | 驱动端在电机时生效 |
| 推杆自身质量、惯量与碰撞几何 | 无 | 无 | 完整捕捉 |
| 双踝新增自由度 / 闭环约束行数 | 0 / 0 | 4 / 4 | 12 / 12 |

## 扭矩裕度与控制器增益映射

根据虚功原理与动能等效，传动雅可比矩阵 G 将电机扭矩与惯量映射至足端。尽管可用扭矩随姿态扭曲为动态平行四边形，但逆动力学估算（接触力阈值 10% 自重、摩擦系数 0.6）显示，LAFAN1 重定向采样中仅有不到 0.1 % 的承重姿态会触发单电机 ±25 N·m 饱和，且集中于足部承重超 1.2 倍自重工况，说明带机械限位的串联模型已足以支撑动作重定向与初期 RL 训练。

传动机构同时改变控制增益映射，等效电机空间刚度与阻尼存在非对角耦合项。以 mjlab 常用的 28.5 N·m/rad 关节总刚度为例，若在标称站立姿态（Pitch −0.363 rad）下直接对双电机各施加 14.25 N·m/rad 独立比例增益，足端实际 Pitch 刚度会飙升至约 62 N·m/rad（超训练值两倍），而 Roll 刚度降至约 19 N·m/rad。在 256 次 6 s 舞蹈轨迹回放测试中，未做雅可比映射的独立电机增益使跟踪失败率从 16% 升至 20%。

## 闭环仿真初始化与积分器稳定性

在动作捕捉（Motion Capture）重置时，若仅写入足部 Pitch 与 Roll 而保持电机原地不动，MuJoCo 软等式约束会产生高达 53.6 N 的瞬态拉扯力并引发明显足部姿态偏差；通过读取 Constraint Residuals（约束残差）与雅可比执行无阻尼 Gauss–Newton 迭代（或利用 G1 闭式三角解函数 close_crank 在零奇异点保护下直接求解电机角度与速度），可将峰值推杆力降至 2.9 N 以内，并避免 Free Joint 与 Ball Joint 的 qpos/qvel 索引错位。

在时间步长选择上，若为兼容 G1 原生接口而将位置执行器留在 Pitch 与 Roll 关节，在 RL 常用的 4 ms（4.0 ms）步长下使用 implicitfast 积分器会导致闭环间隙迅速扩大（1 s 内断开，步长达到 2 ms 以上即出现发散；Euler 与 RK4 在大步长下同样失稳）。其根源在于 implicit 与 implicitfast 在动力学更新中采用含执行器阻尼的有效惯量，而约束求解器仍使用原始质量矩阵，对自身惯量极小的足端输出关节造成严重失配；改用 Discrete 积分器（MuJoCo 3.13 引入，模型需 3.16 及以上版本，作者实测于 4.0.1，闭环间隙可控制在 0.26 mm 量级）或将执行器移至电机侧，均可在全测试步长下保持闭环稳定。

## 交叉核查与口径边界

本工作台核查：上述两阶段方案在工程落地中存在明确的算力与架构分工边界——GPU 并行 RL 训练阶段继续沿用四条 Fixed Tendon 裁剪后的串联模型，可在保持低自由度吞吐量的同时剔除 1.5 % 越界动作，而部署前的闭环验证与策略微调必须切换至 Discrete 积分器（步长 4.0 ms）或电机端驱动以消除增益失配风险。本工作台推断，随着 mjlab 等 GPU 并行仿真栈普及，这种「低自由度限位训练 + 闭环离散积分验证」的分阶段工作流将成为并联传动人形机器人的标准工程范式。

---

## 原文摘录与一手信源存证

> 一种常见的 Unitree G1 仿真模型将每个踝关节表示为两个独立驱动的关节，分别控制 Pitch（俯仰）和 Roll（侧倾）。这种串联表示方式简单、高效，非常适合 RL。然而，它也引入了两个重要的近似：一是将踝关节的运动范围视为 Pitch–Roll 空间中的一个矩形；二是忽略电机与足部之间的传动机构。
> — 原文摘录，文字段落 1；证据 `digest-material-1982393b7255196a1038db618be49f436fc6ad05a20e4c9b8a935c2f93460df2-excerpt-1@2`

> 实际的 G1 使用了不同的机械结构。安装在小腿（Shank）上的两台电机通过曲柄（Crank）和推杆（Push Rod）驱动足部。两根推杆分别形成一个闭合运动学回路，由此构成的传动机构具有随踝关节姿态变化的机械增益和折算惯量。连杆机构的几何结构决定了哪些姿态可以到达，而机械限位则进一步限制踝关节的运动范围。串联模型既无法描述这些耦合的机械限位，也无法反映随构型变化的传动特性。
> — 原文摘录，文字段落 2；证据 `digest-material-1982393b7255196a1038db618be49f436fc6ad05a20e4c9b8a935c2f93460df2-excerpt-2@2`

一手材料：

- Closing the loop: How to model the Unitree G1's push-rod ankle in MuJoCo · Kevin Zakka & Qiayuan Liao · [原站](https://kzakka.com/closing-the-loop/) · [主体档案：Kevin Zakka](../entities/people/Kevin%20Zakka.md) / [主体档案：Qiayuan Liao](../entities/people/Qiayuan%20Liao.md) · [本地原件](../../../raw/af58b5b4130928b517727aaa18e8e278e17d82c213a9283bd62789c057469bed)
  材料版本 `digest-material-af58b5b4130928b517727aaa18e8e278e17d82c213a9283bd62789c057469bed@1`；获取方式 `http_full_text`。
  > A common simulation model of the Unitree G1 represents each ankle as two independently actuated joints, one for pitch and one for roll. — 原文提取
  > The physical G1 uses a different mechanism. Two motors mounted in the lower leg, or shank, drive the foot through cranks and push rods. — 原文提取

归属与范围：已穿透抓取 kzakka.com/closing-the-loop/ 一手全文与嵌入式 KaTeX 数学源码及可下载模型套件 g1\_ankle\_models.zip（serial.xml / tendon.xml / tendon\_motors.xml / connect.xml / connect\_motors.xml），补全微信转写丢失的 ±15°、16–18°、±25 N·m、±50 N·m、28.5 N·m/rad、14.25 N·m/rad 等全部定量参数与公式，并挂接 Kevin Zakka、Qiayuan Liao、mjlab 与 MuJoCo 本体关系。

来源缺口：

- `pending_verification`：文中对电机 ±25 N·m 扭矩余量（LAFAN1 合法样本 \<0.1% 超限）与 256 组 6 秒舞蹈回放失败率（16% vs 20%）均基于 MuJoCo 逆动力学接触力拟合（摩擦系数 0.6）与仿真验证，尚未披露在真实 Unitree G1 硬件上同步采集的推杆应变或电机相电流对账日志。 [线索](https://kzakka.com/closing-the-loop/)

[返回赛道总览](../赛道总览.md#digest-1982393b7255196a) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
