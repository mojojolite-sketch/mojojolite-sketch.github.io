---
title: "Closing the loop：如何在 MuJoCo 中建模 Unitree G1 的推杆式踝关节"
type: blog_digest
sector: "具身智能"
source: "Kevin Zakka & Qiayuan Liao (UC Berkeley BAIR)"
published_at: "2026-11-17"
raw_sha256: "1982393b7255196a1038db618be49f436fc6ad05a20e4c9b8a935c2f93460df2"
material_version: "digest-material-1982393b7255196a1038db618be49f436fc6ad05a20e4c9b8a935c2f93460df2@1"
origin_url: "https://kzakka.com/closing-the-loop/"
trigger_source: "human five"
trigger_url: "https://mp.weixin.qq.com/s/57cru8YYFZIK1dcK-a7PfQ"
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
# Closing the loop：如何在 MuJoCo 中建模 Unitree G1 的推杆式踝关节

2026-11-17 · Kevin Zakka & Qiayuan Liao (UC Berkeley BAIR) · 有来源缺口

[本地原件归档](../../../raw/1982393b7255196a1038db618be49f436fc6ad05a20e4c9b8a935c2f93460df2) · 固定材料版本 `digest-material-1982393b7255196a1038db618be49f436fc6ad05a20e4c9b8a935c2f93460df2@1` · [一手原站](https://kzakka.com/closing-the-loop/) · [触发线索（human five）](https://mp.weixin.qq.com/s/57cru8YYFZIK1dcK-a7PfQ)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==核心定义==：Closing the loop 提出一套针对双足人形机器人并联推杆式踝关节的 MuJoCo 闭环建模与稳定仿真方法，通过四条固定肌腱（Fixed Tendon）编码耦合机械限位、通过空间肌腱（Spatial Tendon）或刚体 Connect 等式约束恢复曲柄-推杆传动比与折算惯量，并结合闭式状态重置与 Discrete 积分器解决强化学习大步长仿真中的约束撕裂。
- 背景与归属：作者为 UC Berkeley BAIR 博士研究员 Kevin Zakka（导师 Pieter Abbeel）与 Qiayuan Liao，于 2026-11-16 发布于个人研究主页 kzakka.com/closing-the-loop/，并按 Apache 2.0 协议开放五套 Unitree G1 踝关节 MuJoCo XML 模型套件（G1 网格源自 Unitree 官方开发资源）。
- 核心实证与边界：真机手工遍历测量显示 G1 中立 Pitch 下可达 16–18° Roll、极端 Pitch 下 Roll 余量归零，传统串联矩形限位导致 LAFAN1 重定向中 1.5% 支撑脚越界超 1°；闭环仿真测算单电机 ±25 N·m 超限样本占比低于 0.1%，但独立电机 PD 控制（14.25 N·m/rad）使 256 组 6 秒舞蹈失败率由 16% 升至 20%，且 Discrete 积分器在含 4 ms 步长下均稳定闭合。实证边界在于上述超限统计与失败率对比均源自 MuJoCo 逆动力学接触力拟合（摩擦系数 0.6）与仿真评测，尚缺真机推杆应变或相电流同步测量对账。

> 口径与利益披露：本篇为一手研究博客与开源模型套件（CC BY 4.0 / Apache 2.0），作者同时为 mjlab 与 MuJoCo 开源生态核心维护者，讨论重心偏向如何用 MuJoCo 原生原语（Fixed Tendon、Spatial Tendon、Connect Equality、Discrete Integrator）在训练效率与物理保真间做工程折中，所有实测边界（LAFAN1 重定向统计、256 组 6 s 舞蹈评测）均已在文末细节折叠区披露方法假设。

### 一、核心机制与关键数据

#### 1. 硬件限位测量与四组 Fixed Tendon 耦合边界

- 串联矩形近似的失真：传统 Unitree G1 串联模型将 left_ankle_pitch_joint（-0.87267 至 0.5236 rad）与 left_ankle_roll_joint（-0.2618 至 0.2618 rad，即 ±15°）独立限制，在 Pitch–Roll 空间形成矩形。作者将物理 G1 仰面放置并手动遍历足部极限（电机释放态与阻尼模式测量误差在 1° 以内），证实实际极限在矩形四角被机械限位大幅裁切，满翘脚姿态下几乎不允许任何 Roll 转动。
- 线性不等式编码（c_r * theta_roll + c_p * theta_pitch <= b）：保留 ±15°（±0.2618 rad）的 Roll 关节限位，再用四条开启上限约束的 Fixed Tendon（left_ankle_face0 至 face3，下限设 -100 无效，上限分别为 0.13708 与 0.22846；系数分别为 (-0.2618, 0.2618)、(0.2618, 0.2618)、(-0.14967, -0.2618) 与 (0.14967, -0.2618)，solreflimit="0.005"、solimplimit="0.95 0.999 0.0001"）裁切四个角，与实测角点边界误差约 2°。
- 训练框架适配陷阱（本工作台核查）：mjlab 等 GPU 强化学习框架默认只读取 joint range 计算 Soft Limits、Reset Clipping 与 Limit Penalties，会自动忽略 Tendon 上限；启用四面限位时必须同步向内收缩四个不等式边界并将初始化姿态投影进凸多边形可行域。

#### 2. 闭链运动学闭合、两种 MuJoCo 实现与传动雅可比

- 几何闭合与双装配分支：每根推杆施加标量长度约束 ||p(u) - a(x)|| = L，两根推杆将四关节（双电机 + Pitch/Roll）自由度减回 2 个独立自由度。求曲柄圆周与半径 L 球面的交点得闭式解 u = atan2(beta, alpha) +- arccos(gamma / sqrt(alpha^2 + beta^2))，其中正负号对应两种装配构型（Assembly Configurations），在连杆到达运动极限时重合。在选定物理分支并远离奇异点时，传动雅可比矩阵 G = dh/dx 通过虚功原理与动能相等同时主导速度映射（u_dot = G x_dot）、扭矩映射（tau_x = G^T tau_u）与折算惯量（I_x = G^T I_u G）。
- 两种闭环实现对比（g1_ankle_models.zip 实测 XML 参数）：均采用 solref="0.01 1"（10 ms 时间常数、临界阻尼比 1.0）与 solimp="0.95 0.99 0.0001"（0.1 mm 违约内阻抗由 0.95 升至 0.99），电机侧转子惯量 armature 设为 0.00360972（串联模型直接翻倍近似为 0.00721945）。
  - Spatial Tendon 方案（tendon.xml / tendon_motors.xml）：用连接 crank_tip 与 foot_anchor 两个 site 的 spatial tendon 替代无质量推杆（left_ankle_A_pushrod 基准长度 0.15714 m，left_ankle_B_pushrod 0.221671 m），通过 equality tendon 约束锁定为 qpos0 初始长度；双脚合计仅增加 4 个自由度与 4 行约束。
  - Connect 刚体方案（connect.xml / connect_motors.xml）：为推杆建立胶囊刚体（mass=0.06 kg、radius=0.003 m）并用两个正交铰链（swing1、swing2，避免球铰引入绕杆轴线无阻尼自转自由度）连接曲柄，末端用 equality connect 绑定足部；必须开启 diagexact 防止轻杆在 qpos0 冻结近似对角惯量下数值缩放失真；双脚合计增加 12 个自由度与 12 行约束。

#### 3. 闭环仿真两大工程瓶颈：一致初始化与 Discrete 积分器

- 动捕重置瞬态冲击与闭式解法：仅写回足部 Pitch/Roll 而未同步调整电机 qpos/qvel 时，软等式约束会产生剧烈拉扯——图 6 对比显示不一致重置触发 53.6 N 峰值推杆冲击力，同步闭环重置后降至 2.9 N。作者提供两套解法：通用迭代函数 assemble() 读取 MuJoCo 约束残差 efc_pos 与稀疏/稠密雅可比 efc_J（mj_fwdPosition），以无阻尼 Gauss–Newton 迭代求解自由度步长（tol=1e-10, iterations=20）并按 Jv = 0 求解兼容速度；针对 G1 的解析函数 close_crank() 则利用闭式圆球交点与位点雅可比 mj_jacSite 在单次前向内以机器精度完成双踝初始化，避免大量并行 RL 重置的迭代开销。
- 4 ms 步长积分器发散机理与 Discrete 选型：若为保留 G1 原生接口而将位置执行器留在 Pitch/Roll 输出关节、电机关节设为被动，使用 RL 常用的 4.0 ms 步长配合 implicit 或 implicitfast 积分器会在 1 秒内发生闭环撕裂（如图 7 闭环间隙达 0.26 mm 并持续放大，在 >=2 ms 时即开始失稳）。本工作台核查其数学根因：implicit/implicitfast 在速度更新时将执行器阻尼 D 计入有效惯量 M_hat = M + hD，但约束求解器仍使用原生质量矩阵 M 计算约束力（当出力关节自身惯量极小而主要惯量来自连杆另一端电机时，两套有效系统严重失配）；即便是显式处理阻尼的 Euler 与 RK4 在较大步长下也出现试次失稳。唯有 Discrete 积分器（MuJoCo 3.13 引入，模型需 >=3.16，实验用 4.0.1）在约束求解与动力学更新阶段统一采用 M_hat = M + hD + h^2 K，在所有测试步长下均保持稳定（或将执行器直接移至电机关节，则所有测试积分器均稳定）。

### 二、细节补全与跨文核对

- 原站公式与模型套件数值补全（本工作台核查）：网页嵌入式 KaTeX 与可下载套件 g1_ankle_models.zip 明确了串联 Roll 限位为 ±15°（±0.2618 rad）、中立位实测 Roll 16–18°、角点近似误差约 2°、LAFAN1 越界比例 1.5%（超 1°）、单电机扭矩限位 ±25 N·m（串联 ±50 N·m）、以及 mjlab 串联刚度 28.5 N·m/rad 在独立电机映射（14.25 N·m/rad）下畸变为 Pitch 62 N·m/rad 与 Roll 19 N·m/rad 的精确数量关系，弥补了此前纯文本摘要的公式与数值留白。
- 与库内 SuperMimic / MorphMimic 训练管线的衔接（本工作台推断）：站内已收录的 BAIR SuperMimic（50 Hz 控制、4×5 ms 子步、MuJoCo Warp）与 Caltech MorphMimic 均将 Unitree G1 作为主要真机部署对象（SuperMimic 在 GitHub HybridRobotics/supermimic 中依赖作者团队维护的 mjlab_research）。G1 推杆踝关节在姿态极限处的非矩形限位与增益耦合（K_u = G^{-T} K_x G^{-1}），恰恰解释了高动态动作（如侧滚、跳远落地、高速转弯）直接采用串联模型训练后再迁往真机固件时，足部刚度/阻尼与限位边界出现系统性偏差的底层机械原因。

### 横向对比

![机制横向对比：Serial vs Spatial Tendon 闭环 vs Rod-Body Connect 闭环](assets/auto_1982393b_matrix.svg)

| 模型表示方案 | 自由度与约束增量（双脚合计） | 还原的物理与传动特性 | 适用场景与积分器要求 |
| :--- | :--- | :--- | :--- |
| Serial（串联模型，serial.xml） | +0 自由度 / +0 约束行 | 需叠加强制 4 条 Fixed Tendon 近似机械限位；忽略变增益与折算惯量 | 动作重定向、早期大规模 RL 策略训练（armature 倍增近似至 0.00721945） |
| Spatial Tendon 闭环（tendon.xml） | +4 自由度 / +4 约束行 | 恢复连杆可达域、电机角度/速度状态及随姿态变化的扭矩、速度与折算惯量 | 真机部署前闭环策略验证；执行器留在 Pitch/Roll 时须用 Discrete 积分器 |
| Rod-Body Connect 闭环（connect.xml） | +12 自由度 / +12 约束行 | 完整还原推杆质量（0.06 kg）、转动惯量、几何碰撞与杆端关节限位 | 推杆惯量或碰撞不可忽略的精细动力学分析；需开启 diagexact 防质量矩阵缩放失真 |

### 核心观点

- ==观点==：==针对 Unitree G1 等采用并联推杆传动的人形机器人，最经济的工程管线是「用带四面 Fixed Tendon 限位的串联模型做大规模 RL 预训练，再用 Spatial Tendon 闭环模型配合 Discrete 积分器与闭式重置做部署前物理验证」==；本工作台推断，在没有把 G^{-T} 增益映射或闭环限位对齐写进训练与部署接口前，直接把串联模型在极端踝姿或高刚度 PD 下练出的高动态策略下发真机，仍会在边缘姿态因有效 Pitch 刚度翻倍、Roll 刚度缩水而放大跌倒风险。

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
