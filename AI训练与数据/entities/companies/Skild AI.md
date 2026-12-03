# Skild AI

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 核心定位与说明：官方公司与模型发布入口
- 关联账号与官方入口：
  - Official Website（Skild AI）：[机构／作者主页](https://www.skild.ai/) · 登记对象 `digest-publisher-9a718759ea04e911036385b8` — 官方公司与模型发布入口

<!-- curated-profile:begin -->
## 公司概况与核心档案
- 创立团队：2023 年创立于匹兹堡，由 CMU 教授 Deepak Pathak（CEO）与 Abhinav Gupta（President）创办，专注跨本体通用机器人大脑。
- 核心模型：Skild Brain 与 S1（2026 年 9 月）直接从传感器输出 100 Hz 关节指令，结合 10 万小时精选数据的视频上下文学习（单条演示驱动 10 分钟未见长程操作）与 Physical Self-Play RL 后训练，工业交付采用纯视觉+夹爪加小样本微调。
- 商业部署：深度集成 NVIDIA Physical AI 全栈（Cosmos/Isaac Lab/共研 Newton 求解器/TensorRT），与 Foxconn 在休斯敦工厂开展 Blackwell 装配（3 小时微调达 100% 准确率），覆盖 LG CNS、三井食品包装、仓库抓取与西海岸配送，累计 60 余项合作。
- 里程碑与融资：首个商用部署 10 个月后自报年化营收突破 \$100M，2026 年 4 月收购 Zebra Technologies 机器人自动化业务（原 Fetch Robotics）补充安全认证与部署团队；估值达 \$14B 级，投资方含 SoftBank、Lightspeed、Coatue、Sequoia、NVIDIA 与 Bezos Expeditions。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← [Deepak Pathak](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Deepak%20Pathak.md) · 任职 / 隶属 · CEO（decision1_verified/verified）
- → [NVIDIA](../companies/NVIDIA.md) · 合作 / 联合研发 · GPU-accelerated simulation solvers / Newton · Physical AI / Cosmos / Isaac Lab / Newton GPU solvers / Foxconn Blackwell assembly（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Generalist AI GEN-1.5 One-Shot Physical Prompting (3–12s Demo) & Skild AI S1 Video In-Context Learning + Physical Self-Play RL](../../blogs/Generalist%20AI%20GEN-1.5%20One-Shot%20Physical%20Prompting%20%283%E2%80%9312s%20Demo%29%20%26%20Skild%20AI%20S1%20Video%20In-Context%20Learning%20%2B%20Physi.md)

2026-09-15 · 来源：Generalist AI & Skild AI · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Generalist%20AI%20GEN-1.5%20One-Shot%20Physical%20Prompting%20%283%E2%80%9312s%20Demo%29%20%26%20Skild%20AI%20S1%20Video%20In-Context%20Learning%20%2B%20Physi.md) · [微信原件](../../../../raw/42129386af82268ad1db86e120cd393ad13b888c4f32f6b87a576161865099d1) · 固定版本 `digest-material-42129386af82268ad1db86e120cd393ad13b888c4f32f6b87a576161865099d1@1`

> 【信源巡检核心摘要】 Generalist AI 发布 GEN-1.5 基础模型（基于数十万小时真机物理交互预训练的 GEN-1 演进，特定基准成功率达 99%），仅需上下文窗口内单次 3–12 秒演示即可实现零梯度更新的 One-Shot 物理技能泛化（Physical Prompting）；同期 Skild AI 发布 S1 基础模型与 Physical Self-Play 强化学习后训练（2026-08/09），将单条人类演示视频作为上下文 Prompt 直接驱动长达 10 分钟的未见长程操作任务。

关联一手材料：

- Generalist AI GEN-1.5 One-Shot Physical Prompting (3–12s Demo) & Skild AI S1 Video In-Context Learning + Physical Self-Play RL（Generalist AI & Skild AI）· [原站](https://generalistai.com/blog/gen-1-5) · [本地原件](../../../../raw/42129386af82268ad1db86e120cd393ad13b888c4f32f6b87a576161865099d1) · 版本 `digest-material-42129386af82268ad1db86e120cd393ad13b888c4f32f6b87a576161865099d1@1`
  > 【信源巡检核心摘要】 Generalist AI 发布 GEN-1.5 基础模型（基于数十万小时真机物理交互预训练的 GEN-1 演进，特定基准成功率达 99%），仅需上下文窗口内单次 3–12 秒演示即可实现零梯度更新的 One-Shot 物理技能泛化（Physical Prompting）；同期 Skild AI 发布 S1 基础模型与 Physical Self-Play 强化学习后训练（2026-08/09），将单条人类演示视频作为上下文 Prompt 直接驱动长达 10 分钟的未见长程操作任务。 — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：GEN-1.5 在零梯度 Physical Prompting 模式下面对高反光/透明柔性物体或毫米级插拔公差时的失败率边界尚未公开完整评测表。（关联：[《Generalist AI GEN-1.5 One-Shot Physical Prompting (3–12s Demo) & Skild AI S1 Video In-Context Learning + Physical Self-Play RL》](../../blogs/Generalist%20AI%20GEN-1.5%20One-Shot%20Physical%20Prompting%20%283%E2%80%9312s%20Demo%29%20%26%20Skild%20AI%20S1%20Video%20In-Context%20Learning%20%2B%20Physi.md)）

- [《Generalist AI GEN-1.5 One-Shot Physical Prompting (3–12s Demo) & Skild AI S1 Video In-Context Learning + Physical Self-Play RL》](../../blogs/Generalist%20AI%20GEN-1.5%20One-Shot%20Physical%20Prompting%20%283%E2%80%9312s%20Demo%29%20%26%20Skild%20AI%20S1%20Video%20In-Context%20Learning%20%2B%20Physi.md)：Generalist AI 发布 GEN-1.5 基础模型（基于数十万小时真机物理交互预训练的 GEN-1 演进，特定基准成功率达 99%），仅需上下文窗口内单次 3–12 秒演示即可实现零梯度更新的 One-Shot 物理技能泛化（Physical Prompting）；同期 Skild AI 发布 S1 基础模型与 Physical Self-Play 强化学习后训练（2026-08/09），将单条人类演示视频作为上下文 Prompt 直接驱动长达 10 分钟的未见长程操作任务。
