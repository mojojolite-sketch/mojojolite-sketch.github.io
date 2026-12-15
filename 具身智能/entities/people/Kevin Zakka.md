# Kevin Zakka

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：UC Berkeley BAIR 博士生（Pieter Abbeel 指导），mjlab / MuJoCo Menagerie / mink / MuJoCo Playground 作者
- 关联账号与官方入口：
  - Website（Kevin Zakka）：[机构／作者主页](https://kzakka.com/) · 登记对象 `digest-publisher-0ef2a9e3a92a89a36b154632` — UC Berkeley BAIR 博士生（Pieter Abbeel 指导），mjlab / MuJoCo Menagerie / mink / MuJoCo Playground 作者

<!-- curated-profile:begin -->
## 背景与核心定位
- 学术归属与履历：Kevin Zakka 系加州大学伯克利分校（UC Berkeley）BAIR 博士生，师从 Pieter Abbeel（Google PhD Fellow，Ramamoorthy 杰出研究奖获得者），曾于 Boston Dynamics Atlas 团队（随 Scott Kuindersma）及 Google DeepMind 仿真团队（随 Yuval Tassa）实习。
- 核心开源与科研贡献：主导并维护多项 MuJoCo 机器人学习核心基础设施，包括 GPU 加速机器人学习框架 mjlab（arXiv:2601.22074）、机器人模型库 MuJoCo Menagerie、微分逆运动学库 mink、MuJoCo Playground、mjbatch 与 mujoco.sysid，并与 Qiayuan Liao 联合发表 SuperMimic（CoRL 2026 最佳论文）及 Unitree G1 推杆式踝关节闭环仿真研究。
<!-- curated-profile:end -->

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Closing the loop: How to model the Unitree G1's push-rod ankle in MuJoCo（闭环重建：如何在 MuJoCo 中建模宇树 G1 的推杆式踝关节）](../../blogs/Closing%20the%20loop%EF%BC%9A%E5%A6%82%E4%BD%95%E5%9C%A8%20MuJoCo%20%E4%B8%AD%E5%BB%BA%E6%A8%A1%20Unitree%20G1%20%E7%9A%84%E6%8E%A8%E6%9D%86%E5%BC%8F%E8%B8%9D%E5%85%B3%E8%8A%82.md)

2026-11-17 · 来源：Kevin Zakka & Qiayuan Liao (UC Berkeley BAIR) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Closing%20the%20loop%EF%BC%9A%E5%A6%82%E4%BD%95%E5%9C%A8%20MuJoCo%20%E4%B8%AD%E5%BB%BA%E6%A8%A1%20Unitree%20G1%20%E7%9A%84%E6%8E%A8%E6%9D%86%E5%BC%8F%E8%B8%9D%E5%85%B3%E8%8A%82.md) · [微信原件](../../../../raw/1982393b7255196a1038db618be49f436fc6ad05a20e4c9b8a935c2f93460df2) · 固定版本 `digest-material-1982393b7255196a1038db618be49f436fc6ad05a20e4c9b8a935c2f93460df2@1`

> 一种常见的 Unitree G1 仿真模型将每个踝关节表示为两个独立驱动的关节，分别控制 Pitch（俯仰）和 Roll（侧倾）。这种串联表示方式简单、高效，非常适合 RL。然而，它也引入了两个重要的近似：一是将踝关节的运动范围视为 Pitch–Roll 空间中的一个矩形；二是忽略电机与足部之间的传动机构。

> 实际的 G1 使用了不同的机械结构。安装在小腿（Shank）上的两台电机通过曲柄（Crank）和推杆（Push Rod）驱动足部。两根推杆分别形成一个闭合运动学回路，由此构成的传动机构具有随踝关节姿态变化的机械增益和折算惯量。连杆机构的几何结构决定了哪些姿态可以到达，而机械限位则进一步限制踝关节的运动范围。串联模型既无法描述这些耦合的机械限位，也无法反映随构型变化的传动特性。

关联一手材料：

- Closing the loop: How to model the Unitree G1's push-rod ankle in MuJoCo（Kevin Zakka & Qiayuan Liao）· [原站](https://kzakka.com/closing-the-loop/) · [本地原件](../../../../raw/af58b5b4130928b517727aaa18e8e278e17d82c213a9283bd62789c057469bed) · 版本 `digest-material-af58b5b4130928b517727aaa18e8e278e17d82c213a9283bd62789c057469bed@1`
  > A common simulation model of the Unitree G1 represents each ankle as two independently actuated joints, one for pitch and one for roll. — 原文提取


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `pending_verification`：文中对电机 ±25 N·m 扭矩余量（LAFAN1 合法样本 \<0.1% 超限）与 256 组 6 秒舞蹈回放失败率（16% vs 20%）均基于 MuJoCo 逆动力学接触力拟合（摩擦系数 0.6）与仿真验证，尚未披露在真实 Unitree G1 硬件上同步采集的推杆应变或电机相电流对账日志。 [线索](https://kzakka.com/closing-the-loop/)（关联：[《Closing the loop: How to model the Unitree G1's push-rod ankle in MuJoCo（闭环重建：如何在 MuJoCo 中建模宇树 G1 的推杆式踝关节）》](../../blogs/Closing%20the%20loop%EF%BC%9A%E5%A6%82%E4%BD%95%E5%9C%A8%20MuJoCo%20%E4%B8%AD%E5%BB%BA%E6%A8%A1%20Unitree%20G1%20%E7%9A%84%E6%8E%A8%E6%9D%86%E5%BC%8F%E8%B8%9D%E5%85%B3%E8%8A%82.md)）

- [《Closing the loop: How to model the Unitree G1's push-rod ankle in MuJoCo（闭环重建：如何在 MuJoCo 中建模宇树 G1 的推杆式踝关节）》](../../blogs/Closing%20the%20loop%EF%BC%9A%E5%A6%82%E4%BD%95%E5%9C%A8%20MuJoCo%20%E4%B8%AD%E5%BB%BA%E6%A8%A1%20Unitree%20G1%20%E7%9A%84%E6%8E%A8%E6%9D%86%E5%BC%8F%E8%B8%9D%E5%85%B3%E8%8A%82.md)：已穿透抓取 kzakka.com/closing-the-loop/ 一手全文与嵌入式 KaTeX 数学源码及可下载模型套件 g1\_ankle\_models.zip（serial.xml / tendon.xml / tendon\_motors.xml / connect.xml / connect\_motors.xml），补全微信转写丢失的 ±15°、16–18°、±25 N·m、±50 N·m、28.5 N·m/rad、14.25 N·m/rad 等全部定量参数与公式，并挂接 Kevin Zakka、Qiayuan Liao、mjlab 与 MuJoCo 本体关系。
