---
title: "Agentic Robot 这一年：从规则拼接到后训练与编排闭环"
type: blog_digest
sector: "具身智能"
source: "Yusen Xie (yusenthebot)"
published_at: "2026-12-11"
raw_sha256: "f6122b3cd47df4fe9b1412524db6a8b0fb71fa04d929550cc6f1b79096e7dfe7"
material_version: "digest-material-f6122b3cd47df4fe9b1412524db6a8b0fb71fa04d929550cc6f1b79096e7dfe7@1"
origin_url: "https://yusenthebot.github.io/blog/posts/agentic-robot-evolution/"
trigger_source: "Yusen Xie · Blog"
trigger_url: "https://yusenthebot.github.io/blog/posts/agentic-robot-evolution/"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.8606
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "GPT-6 Astra Hybrid (π0.5 + Astra)", "entity": "Su et al. / Independent Eval", "mechanism": "由 π0.5 生成候选动作轨迹，GPT-6 Astra 仅在关键决策节点审查与局部修正末端位姿", "metric_or_tradeoff": "RoboDojo 双臂成功率 48%（Direct 26%），仅修改 14.4% 控制步但单次推理延迟仍高", "source_url": "https://yusenthebot.github.io/blog/posts/agentic-robot-evolution/"}, {"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "Astranomy Agentic Policy", "entity": "NVIDIA Research", "mechanism": "在持久 Codex 会话中保留历史观测与运动反馈，动态选择 EEF 控制步长并调用原生记忆工具", "metric_or_tradeoff": "RoboLab-120 成功率 74.8%（Direct 66.3%），均耗时 13.37 秒且单集均耗 30.9M tokens（36.40 美元）", "source_url": "https://research.nvidia.com/labs/srl/projects/astranomy/index.html"}, {"layer_id": "data_acquisition", "pattern_id": "sim_synthetic_rl", "system": "PEAR (27B RURL)", "entity": "MIT Han Lab", "mechanism": "纯仿真环境运行 Robot-Use RL 后训练 27B 开源推理模型，零人类演示直接输出末端位姿", "metric_or_tradeoff": "LIBERO 由 1.6% 升至 74.4%，LIBERO-Pro 57.4%（对比 π0.5 0.75%），双臂真机零样本 60%", "source_url": "https://arxiv.org/abs/2611.18562"}, {"layer_id": "training_infra_deploy", "pattern_id": "edge_onboard_inference", "system": "Fast-RUA", "entity": "Fast-RUA Authors", "mechanism": "为 Qwen 模型挂载专用 3D 感知工具免去手算内外参，配合精简推理轨迹 SFT 与仿真 RL", "metric_or_tradeoff": "单次工具调用低于 1 秒；30 轮 RL（约 10 小时）LIBERO 达 88.76%，RoboLab 升至 50.8%", "source_url": "https://arxiv.org/abs/2612.06021"}, {"layer_id": "training_infra_deploy", "pattern_id": "edge_onboard_inference", "system": "FlashRUA", "entity": "Lin Yao", "mechanism": "动作执行与视觉停止解耦，旁路 1-token 三态 Quick Spotter 与 0 ms 接触反射并开展队列级 RL", "metric_or_tradeoff": "实物汉诺塔免训练唤醒从 82 降至 5 次（快 5.60 倍）；7B 规划器未见布局零违规 50.0%", "source_url": "https://arxiv.org/abs/2612.13580"}, {"layer_id": "training_infra_deploy", "pattern_id": "edge_onboard_inference", "system": "FastOPD", "entity": "KAIST / FastOPD Authors", "mechanism": "将流映射适配单态教师监督并结合自洽性目标，对大模型 VLA 进行在策略蒸馏", "metric_or_tradeoff": "2 步推理在 LIBERO 保留 π0.5 约 84% 表现，推理延迟降 78.1%，已部署 MolmoAct2 真机学生", "source_url": "https://arxiv.org/abs/2610.02832"}, {"layer_id": "sim_verification", "pattern_id": "closed_loop_verifier", "system": "ENPIRE", "entity": "ENPIRE Authors", "mechanism": "集成自动复位与验证(EN)、策略改进(PI)、真机集群执行(R)及日志代码演化(E)形成实机闭环", "metric_or_tradeoff": "编码智能体在物理机器人集群自主迭代，插针盒、系扎带等灵巧任务真机成功率达 99%", "source_url": "https://arxiv.org/abs/2606.19980"}]
---

<a id="digest-f6122b3cd47df4fe"></a>
# Agentic Robot 这一年：从规则拼接到后训练与编排闭环

2026-12-11 · Yusen Xie (yusenthebot) · 有来源缺口

[本地原件归档](../../../raw/f6122b3cd47df4fe9b1412524db6a8b0fb71fa04d929550cc6f1b79096e7dfe7) · 固定材料版本 `digest-material-f6122b3cd47df4fe9b1412524db6a8b0fb71fa04d929550cc6f1b79096e7dfe7@1` · [一手原站](https://yusenthebot.github.io/blog/posts/agentic-robot-evolution/)

## 观点
- 观点：==2026 年具身智能演进从脆弱的 VLM 规则拼接转向通用大模型编排与开源小模型后训练闭环，在保持泛化同时将控制延迟压进亚秒级==。
- 定义：Robot-Use Agent（RUA）经终端、3D 工具或动作队列驱动机械臂，以仿真强化学习与轻量 OOD 热交接补齐延迟与长程鲁棒性缺口。
- 背景与归属：Yusen Xie（ZENO AI 合伙人）一线工程与论文综述；利益披露：作者具分层编排工程实践立场。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1. Overview of robot-use reinforcement learning (RURL). Like a computer-use ag…](assets/auto_pdf_f6122b3c_fig1.webp)
![原论文 p.3 · Figure 2. One round of robot use. A computer-use agent (top) observes a screenshot, r…](assets/auto_pdf_f6122b3c_fig2.webp)
![原论文 p.4 · Figure 3. Training curve on LIBERO and comparison with frontier VLMs. (a) The success…](assets/auto_pdf_f6122b3c_fig3.webp)
![原论文 p.5 · Figure 4. Comparison with π0.5 on LIBERO, LIBERO-Plus and LIBERO-Pro. Both policies a…](assets/auto_pdf_f6122b3c_fig4.webp)
![原论文 p.6 · Figure 5. Zero-shot success rate on unseen tasks, a new simulator and robot, and a ne…](assets/auto_pdf_f6122b3c_fig5.webp)
![原论文 p.7 · Figure 6. Training curve on RoboDojo subset and success rate before and after RL. The…](assets/auto_pdf_f6122b3c_fig6.webp)
![原论文 p.8 · Figure 7. Real-robot evaluation on a dual-arm YAM. Our training does not include this…](assets/auto_pdf_f6122b3c_fig7.webp)
![原论文 p.9 · Figure 8. General benchmarks before and after RL. The final model against the base mo…](assets/auto_pdf_f6122b3c_fig8.webp)
![原论文 p.9 · Figure 9. Reasoning effort and inference speed. (a, b) Thinking tokens per round and…](assets/auto_pdf_f6122b3c_fig9.webp)
<!-- primary-visual-gallery:end -->

## 一、旧范式痛点与工程基线对照（2025.12–2026.05）
- 术语界定：VLM（视觉语言模型）指同时处理图像观测与文本指令的多模态模型；VLA（视觉-语言-动作模型）指端到端将视觉与语言直接映射为机器人控制动作的策略网络；OOD（Out-of-Distribution）指超出训练数据分布的异常状态或扰动；ICL（上下文学习）指不更新模型参数而将成功轨迹直接放入上下文供运行时复用；乘法衰减指长程开环任务中单步微小失败率连乘导致整体成功率骤降的现象。
- 旧范式痛点与真机闭环补齐：2025 年底 VLM 具身推理薄弱，硬编码规则拼接易因光照或位姿微调脆断，而 Code-as-Policies（Liang et al., 2022）现场生成代码慢且碰撞试错成本高。CaP-X（Fu et al., 2026）基于 12 模型实测提出 CaP-Agent0 与 CaP-RL；CoRL 2026 ENPIRE（Xiao et al., 2026）补齐真机自动复位与验证闭环，插针盒、系扎带达 99% 成功率。
- Opus 4.6 分水岭与闭环基线对照：2026-02 Claude Opus 4.6 可自主组合短链条 CoT（思维链），但 H 步开环任务受限于乘法衰减（单步 p_k = 0.90 串联 10 步跌至 35%）；引入单步闭环恢复（如 r_k = 0.70）后，10 步任务成功率可稳在 74%。
- Skill Graph 粒度困境与进化式技能库：2026 年 4–5 月作者解耦 SubGoal、Contract 与执行器，却撞上通用粒度墙（过简不如现场重写，过繁绑定几何先验）。Playful Agentic Robot Learning（Zhang et al., 2026）靠无指令玩耍（RATs）在 LIBERO-PRO 与 MolmoSpaces 较 CaP-Agent0 提升 20.6 与 17.0 个百分点；ASPIRE（Lu et al., 2026）配 Opus 5.5 在 80 项 LIBERO-Pro 均达 99%（未见长程零样本由 4% 升至 31%）。

## 二、端侧物理小模型与 GPT-6 Astra 拐点（2026.06–2026 秋）
- 轻量具身基座矩阵：年中多方经后训练将空间直觉注入端侧小模型以降低云端依赖。
  - Google DeepMind：Gemini Robotics On-Device 基于 Gemma 栈实现本地离线双臂/人形操作，上层由 Gemini Robotics ER 2 负责连续视频理解、异常检测与多机协作。
  - 阿里达摩院 RynnBrain：2 月开源 1.0（2B/8B/30B-A3B MoE），7 月推 1.1（2B/9B/122B-A10B）引入原生 3D 定位与接触点预测，RynnBrain-VLA 已部署于 Unitree G1、Astribot-S1 与天机五指灵巧手。
  - 智源研究院 BAAI：RoboBrain 2.0（7B/32B 异构架构）统一可供性预测、空间指代、轨迹预测与长程场景图闭环。
- GPT-6 Astra 范式拐点：2026 秋 GPT-6 Astra（同期 Anthropic 推 Claude Fable 5.2 / Mythos 5.2）以 Direct 模式直出末端位姿或关节角，在不限耗时基准反超专用模型，但推理极慢（简单 Push-T 耗时 1 小时），富接触连续操作易因观测过期失误。

## 三、ICL 轨迹复用与 RUA 后训练破局（2026 秋末–2026.12）
- ICL 替代死脚本：Waddle Labs 将仿真成功 rollout trace 放入上下文，使真机抓蓝笔自动复用「先倾斜再侧夹」策略，延迟抽象至运行时；参照 Recursive Language Models（Zhang et al., 2025），问题转为外部上下文库 C_t 的高效检索。
- RUA 后训练四路破局：统一优化目标为最大化任务奖励 R_task，减去推理长度惩罚 L_tok 与慢模型唤醒惩罚 N_wake（配 KL 正则以约束策略偏离）。
  - OpenRUA（Chu et al., 2026）：零抽象开放 ROS 2 终端，配 Claude Opus 5 在 CaP-Bench 零样本达 99.0%、LIBERO-PRO 达 87.0%，96.80% 回合自写度量脚本、50.13% 自建闭环控制。
  - PEAR（MIT Han Lab, 2026）：纯仿真 RURL 后训练 27B 开源模型，零人类演示将 LIBERO 从 1.6% 拉升至 74.4%，LIBERO-Pro 达 57.4%（对比 π0.5 仅 0.75%），双臂真机零样本 60%（基座 0%）且 9 项通用基准无退化。
  - Fast-RUA（Guo et al., 2026）：Qwen 挂载 3D 感知工具经 SFT 与 30 轮仿真 RL（约 10 小时），单次工具调用 <1 秒，LIBERO 达 88.76%（超 GPT-6 Astra 80.6%），未见 RoboLab 从 20.0% 升至 50.8%。
  - FlashRUA（Yao, 2026）：旁路 1-token Quick Spotter（GO/PASS/ABORT）加 0 ms 接触反射加可抢占 Amortized Action 队列 RL，免训练实物汉诺塔唤醒从 82 次压至 5 次（提速 5.60 倍），本地 7B 未见布局零违规达 50.0%（采样 66.7%）。

## 四、泛化-速度前沿与代表工作横向对比
- 前沿重塑与热交接：高频任务向下靠 ACT（Zhao et al., 2023）或 FastOPD（Oh et al., 2026，流映射压至 2 步保留 π0.5 约 84% 表现、延迟降 78.1%，已部署 MolmoAct2 真机）蒸馏；异常时靠 FIPER / FAIL-Detect / 惊奇度 S_t 触发轻量 OOD 热交接；开源小模型后训练将整条泛化-速度曲线向右上方推移。
- 四层合流架构：顶层 RUA+ICL 承担长程兜底，中枢后训练小模型配 3D 工具实现亚秒决策 → Contract+Runtime 锁死有界末端位姿（bounded EEF）、ACK 与超时 → 底层完成双向回流与 OOD 接管。

| 代表工作 | 机制与层级 | 评测环境 | 一手实测结果与条件 |
| --- | --- | --- | --- |
| RynnBrain 1.1 (2026) | 2B/9B/122B-A10B 物理与 3D 后训练 | 空间基准 / 真机多本体 | 2B/9B 原生 3D 定位与接触点预测；部署 Unitree G1、Astribot-S1、天机手 |
| Su et al. (2026) 独立评测 | GPT-6 Astra Direct vs π0.5 Hybrid | 仿真 RoboDojo / RoboLab 10 任务 | 双臂 Hybrid 48% vs Direct 26%（仅改 14.4% 步）；单臂 Direct 98% vs Hybrid 92% |
| Astranomy (NVIDIA, 2026) | Direct / Agentic (Codex) / Orchestrated | 仿真 RoboLab-120 | Agentic 74.8% vs Orchestrated 66.5% vs Direct EEF 66.3%（Cosmos3-Nano 36.8%、π0.5 28.0%） |
| ENPIRE / ASPIRE (2026) | 自动复位闭环 / 多模态轨迹进化 Skill 库 | 真机集群 / LIBERO-Pro 80 项 | ENPIRE 真机灵巧任务 99%；ASPIRE 配 Opus 5.5 均达 99%（未见长程 31% vs 4%） |
| OpenRUA / PEAR (2026) | 零抽象 ROS 2 终端 / 27B 纯仿真 RURL | CaP-Bench / LIBERO / 双臂真机 | OpenRUA 99.0% / 87.0%；PEAR LIBERO 74.4%、双臂真机零样本 60% |
| Fast-RUA / FlashRUA (2026) | Qwen+3D 工具 RL / 1-token Spotter 队列 RL | LIBERO / RoboLab / 实物汉诺塔 | Fast-RUA 低于 1 秒、LIBERO 88.76%；FlashRUA 唤醒 82→5 次（快 5.60 倍）、7B 达 66.7% |
| FastOPD (2026) | 流映射在策略蒸馏 VLA | LIBERO / RoboTwin / 真机 | 2 步保留 π0.5 约 84% 表现，延迟降 78.1%；真机部署 MolmoAct2 学生策略 |

## 工程边界与可复现条件
- 仿真与算力门槛：PEAR（27B 纯仿真 RURL）与 Fast-RUA（30 轮仿真 RL 约 10 小时）高度依赖高保真仿真器与自动奖励判定；真机部署需配套自动复位机制（如 ENPIRE）与 0 ms 接触反射安全层（如 FlashRUA），并由 Contract+Runtime 严格锁死有界末端位姿（bounded EEF）、ACK 确认与超时回退。
- 延迟与富接触约束：云端慢模型 Direct 模式（简单 Push-T 达 1 小时）仅适合准静态不限耗时任务，富接触高频操作必须下沉至端侧小模型或 FastOPD 2 步蒸馏策略。
- 2027 关键工程关口：外部上下文库 C_t 召回遗忘、富接触快慢路由边界、OOD 惊奇度阈值校准与全自动真机复位闭环仍待攻克。

## 交叉核查与口径边界
- 信源归属纠偏（本工作台核查）：原文将 RoboDojo（Hybrid 48% vs Direct 26%）与 RoboLab（Direct 98% vs Hybrid 92%）归于 NVIDIA Astranomy，实出自独立报告《GPT 6 Astra as an Embodied Policy》（Su et al., 2026-09）；NVIDIA Astranomy（Yang et al., 2026-10）基准为 RoboLab-120（Agentic Codex 74.8% / \$36.40 vs Direct EEF 66.3% / \$1.96）。
- 版本与口径边界（本工作台核查）：FlashRUA v3（2026-12-10）补测 libero_10 与 RoboSuite 1.4.1 均减 2.77 倍唤醒、2.13 倍墙钟时间，libero_spatial 达 60.0%；各基准暂停机制与步数预算不一，公式 J(θ) 与 S_t 系作者教学示意。

---

## 原文摘录与一手信源存证

> 站到年底回头看，这一年之所以会从“没人碰 Agentic Robot”一路反转到今天 RUA 突然爆火，背后是旧范式撞墙、通用模型跨过两个能力分水岭，以及开源小模型后训练把延迟压下来的共同结果。
> — 原文摘录，文字段落 1；证据 `digest-material-f6122b3cd47df4fe9b1412524db6a8b0fb71fa04d929550cc6f1b79096e7dfe7-excerpt-1@2`

> 把今年各条线最核心的实测结果摆在一张表里，也能一眼看清这套拼图里每一块目前真实走到了哪里（所有数字均取自对应论文原文或公开评测页，仿真与真机口径分开标明）：
> — 原文摘录，文字段落 2；证据 `digest-material-f6122b3cd47df4fe9b1412524db6a8b0fb71fa04d929550cc6f1b79096e7dfe7-excerpt-2@2`

一手材料：

- Agentic Robot 这一年：从规则拼接到后训练与编排闭环 · Yusen Xie (yusenthebot) · [原站](https://yusenthebot.github.io/blog/posts/agentic-robot-evolution/) · [主体档案：Yusen Xie · Blog](../entities/people/Yusen%20Xie%20%C2%B7%20Blog.md) · [本地原件](../../../raw/8af6f810694a32724ca1d26d71c223f91aed2e2658a9abad228e5f33622219e7)
  材料版本 `digest-material-8af6f810694a32724ca1d26d71c223f91aed2e2658a9abad228e5f33622219e7@1`；获取方式 `http_full_text`。
  > 回到 2026 年年初的时候，具身智能行业里融资最疯狂的两条线，一个是视觉-语言-动作模型（Vision-Language-Action，VLA）主导公司的最后一波热潮，另一个则是各种世界模型（World Model）和世界动作模型（World Action Model，WAM）。 — 原文提取
  > 我从 2025 年底、2026 年初就开始做分层的 Agentic Robot 系统，一路经历了规则拼接、细粒度技能库、运行时 Skill Graph、后训练小模型调研，直到最近结合上下文学习（In-Context Learning，ICL）与 RUA 后训练重新梳理整套架构。 — 原文提取
- Astranomy: An Empirical Study of GPT-6 Astra as a native robot policy · NVIDIA Research (Seattle Robotics Lab) · [原站](https://research.nvidia.com/labs/srl/projects/astranomy/index.html) · [主体档案：NVIDIA](../entities/labs/NVIDIA.md) · [本地原件](../../../raw/59ffe4647e43512ecdeac1604e40629b332be0b2b351e9f6cf39797dbc19eb9a)
  材料版本 `digest-material-59ffe4647e43512ecdeac1604e40629b332be0b2b351e9f6cf39797dbc19eb9a@1`；获取方式 `http_full_text`。
  > Can and should a general-purpose model serve as a robot policy? — 原文提取
  > We report results on the full RoboLab-120 \[1\] benchmark with focused ablations on a 30-task subset. — 原文提取
- Training Reasoning Models in Simulation to Natively Use Real Robots (PEAR) · MIT Han Lab / arXiv · [原站](https://arxiv.org/abs/2611.18562) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/cb0d9abdc9971bb27767ff20a81b72f6f8681a1a72e9e707c1ccac3d1b393c37)
  材料版本 `digest-material-cb0d9abdc9971bb27767ff20a81b72f6f8681a1a72e9e707c1ccac3d1b393c37@1`；获取方式 `http_full_text`。
  > Abstract:Robot-use agents (RUAs) have emerged as a promising approach to general-purpose robot control. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- OpenRUA: Robot-Use Agents Are Zero-Shot Visuomotor Policies · Terminal World Labs / arXiv · [原站](https://arxiv.org/abs/2610.02459) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/d94569879555bbd855893aed6e3d036e0693735608a6dce09f63f11f9fc73eb7)
  材料版本 `digest-material-d94569879555bbd855893aed6e3d036e0693735608a6dce09f63f11f9fc73eb7@1`；获取方式 `http_full_text`。
  > Abstract:Coding agents are extending their reach into the physical world by writing and executing robot control programs. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- Fast-RUA: Post-Training a Real-Time Robot-Use Agent · Fast-RUA Authors / arXiv · [原站](https://arxiv.org/abs/2612.06021) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/107c550fcfea1e44b33be2bb344d4071d78bac9705f0efaf98e90184fbb37584)
  材料版本 `digest-material-107c550fcfea1e44b33be2bb344d4071d78bac9705f0efaf98e90184fbb37584@1`；获取方式 `http_full_text`。
  > Abstract:Robot-use agents (RUAs) have demonstrated strong capabilities in robotic manipulation, yet two major barriers hinder their practical deployment: strong performance often relies on frontier proprietary models, and high inference latency can stretch the completion time of a single task to tens of minutes. — 原文提取
  > As an initial effort toward locally deployable, real-time robot-use agents, we introduce Fast-RUA, an agent based on an open-source model. — 原文提取
- FlashRUA: Slow-Early, Fast-Late Robot-Use Agents via Amortized Action Queues, Quick Preemption, and Queue-Level RL · Lin Yao / arXiv · [原站](https://arxiv.org/abs/2612.13580) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/7ed9d59c544d05273eceab287f9de391e4c05656f57bcada589347cb2d276b74)
  材料版本 `digest-material-7ed9d59c544d05273eceab287f9de391e4c05656f57bcada589347cb2d276b74@1`；获取方式 `http_full_text`。
  > Abstract:Robot-Use Agents (RUAs) let coding and vision-language models control robots through perception-and-motion harnesses, yet coupling low-level motion with visual termination forces either slow step-by-step replanning or brittle open-loop scripts. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- FastOPD: On-Policy Distillation for Lightweight VLA Deployment · KAIST / FastOPD Authors / arXiv · [原站](https://arxiv.org/abs/2610.02832) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/0b10d2c9d24d86a9a8e4e5765742bda95e5699739fd8d0a09fd2898c5da487a6)
  材料版本 `digest-material-0b10d2c9d24d86a9a8e4e5765742bda95e5699739fd8d0a09fd2898c5da487a6@1`；获取方式 `http_full_text`。
  > Abstract:Vision-Language-Action (VLA) foundation models have scaled rapidly to enhance manipulation performance and generalizability, but this scaling incurs high computational costs that render real-world deployment increasingly challenging. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- ENPIRE: Agentic Robot Policy Self-Improvement in the Real World · ENPIRE Authors / arXiv · [原站](https://arxiv.org/abs/2606.19980) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/4ed8cfaeb5fe0a888bfcf0bba428d745dfbcb5319f6a340de0c35b4509fce6a2)
  材料版本 `digest-material-4ed8cfaeb5fe0a888bfcf0bba428d745dfbcb5319f6a340de0c35b4509fce6a2@1`；获取方式 `http_full_text`。
  > Abstract:Achieving dexterous robotic manipulation in the real world heavily relies on human supervision and algorithm engineering, which becomes a central bottleneck in the pursuit of general physical intelligence. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- ASPIRE: Agentic /Skills Discovery for Robotics · ASPIRE Authors / arXiv · [原站](https://arxiv.org/abs/2607.00272) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/49e138eecd4226ad9c38c9cb3e53bd1939fe13814a590d85b8bff539f4c92d60)
  材料版本 `digest-material-49e138eecd4226ad9c38c9cb3e53bd1939fe13814a590d85b8bff539f4c92d60@1`；获取方式 `http_full_text`。
  > Abstract:Traditional robot programming is notoriously challenging: it requires orchestrating multimodal perception, managing physical contact dynamics, and handling diverse environment configurations and execution failures. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- RynnBrain 1.1: Towards More Capable and Generalizable Embodied Foundation Model · Alibaba DAMO Academy / arXiv · [原站](https://arxiv.org/abs/2607.17977) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/d00f97a177309442e8d06d891dd1fabdc5716eb150e0d22cfd3ec5234e876157)
  材料版本 `digest-material-d00f97a177309442e8d06d891dd1fabdc5716eb150e0d22cfd3ec5234e876157@1`；获取方式 `http_full_text`。
  > Abstract:We present RynnBrain 1.1, a family of embodied foundation models spanning 2B, 9B, and 122B-A10B scales. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- Introducing Claude Opus 4.6 · Anthropic · [原站](https://www.anthropic.com/news/claude-opus-4-6) · [主体档案：Anthropic](../entities/companies/Anthropic.md) · [本地原件](../../../raw/d37adcd619e32170a718d423553b1346feb32c2f9b86d192efb222fb87c6f70c)
  材料版本 `digest-material-d37adcd619e32170a718d423553b1346feb32c2f9b86d192efb222fb87c6f70c@1`；获取方式 `http_full_text`。
  > The new Claude Opus 4.6 improves on its predecessor’s coding skills. — 原文提取
  > Opus 4.6 can also apply its improved abilities to a range of everyday work tasks: running financial analyses, doing research, and using and creating documents, spreadsheets, and presentations. — 原文提取

归属与范围：已通过博客索引与多篇一手论文（arXiv、NVIDIA Research、Anthropic 官方发布页）完成交叉核查。原帖直链在抓取端受限，正文以入库全文为准；交叉核查发现原帖将独立评测报告《GPT 6 Astra as an Embodied Policy》(Su et al., 2026) 的 RoboDojo/RoboLab 数据误归于 NVIDIA Research 的 Astranomy (Yang et al., 2026)，已在文末「交叉核查与口径边界」单列厘清。

来源缺口：

- `conflict`：原文将 RoboDojo 双臂任务（48% vs 26%、修正 14.4% 步）与 RoboLab 10 项单臂任务（49/50 vs 46/50）的 GPT-6 Astra 对照归因于 NVIDIA Research 的 Astranomy；核查确认该组数据实出自独立报告《GPT 6 Astra as an Embodied Policy》(Su et al., 2026-09)，Astranomy (Yang et al., 2026-10) 实测基准为 RoboLab-120。 [线索](https://research.nvidia.com/labs/srl/projects/astranomy/index.html)
- `not_disclosed`：Waddle Labs 在 YC Paper Club 分享中的 Rollout Context 蓝笔抓放与预测编码 OOD 特征误差检测，目前缺少公开同行评审论文与大规模真机误报/漏报阈值校准数据。 [线索](https://www.youtube.com/watch?v=JPt21ArQ8Ec&t=1117s)
- `unavailable`：待收录原文直链在在线浏览工具中返回抓取受限，正文事实依据入库 full\_text、作者博客首页目录及对应上游论文页面完成交叉确认。 [线索](https://yusenthebot.github.io/blog/posts/agentic-robot-evolution/)
- `pending_verification`：实体关系入库跳过 (Yusen Xie --affiliated\_with--\> ZENO AI)：valid\_from 非法日期（需完整 YYYY-MM-DD）

[返回赛道总览](../赛道总览.md#digest-f6122b3cd47df4fe) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
