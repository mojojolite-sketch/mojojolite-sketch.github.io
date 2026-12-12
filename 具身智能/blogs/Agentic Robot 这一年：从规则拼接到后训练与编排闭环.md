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

## 观点
- ==观点==：2026 年具身智能演进从脆弱的 VLM 规则拼接转向==通用大模型编排与开源小模型后训练闭环==，在保持泛化同时将控制延迟压进亚秒级。
- ==定义==：Robot-Use Agent（RUA）通过终端、3D 工具或动作队列驱动机械臂，以仿真强化学习与轻量 OOD 热交接补齐延迟与长程鲁棒性缺口。
- 背景与归属：作者 Yusen Xie（ZENO AI 合伙人）结合一线工程与论文综述，具分层编排立场，利益披露明确。

## 从规则拼接到 Skill Graph 粒度墙（2025.12–2026.05）
- 早期规则拼接与三条死胡同：2025 年底至 2026 年初，VLM 具身推理薄弱，工程上只能靠硬编码规则调度细粒度原语，物体位姿或光照微调即导致链路中断。年初行业三条 LLM 控机尝试普遍遇阻，包括让 Agent 写 VLA 训练代码却缺乏真机自动采数与复位、生成状态机在运行时脆断，以及多 Agent 协作抓取导航原语缺乏稳定性。
- 闭环补齐代表工作：CaP-X（Fu et al., 2026）基于 12 个前沿模型实测指出 Code-as-Policies 高度依赖人工脚手架，提出测试时计算扩展（CaP-Agent0）与可验证奖励强化学习（CaP-RL）；CoRL 2026 收录的 ENPIRE（Xiao et al., 2026）在真机集群上补齐自动复位与结果验证闭环，使编码智能体自主迭代出插针盒、系扎带等灵巧任务策略，成功率达 99%。
- Opus 4.6 分水岭与乘法衰减：2026 年 2 月 Anthropic 发布 Claude Opus 4.6 后，模型可直接读取模糊指令与技能描述文件自主组合短链条（Chain-of-Thought，CoT）任务。但长程串联面临乘法衰减，记 H 步任务单步成功率为 p_k、失败恢复率为 r_k，则整链成功率示意为 P_succ(H) = ∏(p_k + (1 - p_k) r_k)；开环下（r_k = 0）即使单步 p_k = 0.90，连串 10 步也会跌至 35%，需单步闭环恢复（如 r_k = 0.70）才能稳在 74% 附近。现场直接生成 Code-as-Policies（Liang et al., 2022）代码既慢又面临真机碰撞试错成本。
- Skill Graph 与粒度困境：2026 年 4–5 月作者转向运行时 Skill Graph，将语义层（SubGoal 与图结构）、契约层（前置条件与后置效果 Contract）与底层执行器解耦，但遭遇通用粒度墙：技能过简则不如 Coding Agent 现场重写，过繁则绑定几何先验难以跨场景复用，库膨胀还会挤占提示词附录。同期 Playful Agentic Robot Learning（Zhang et al., 2026）通过无指令玩耍（RATs）沉淀代码技能库，在 LIBERO-PRO 和 MolmoSpaces 上较 CaP-Agent0 分别提升 20.6 和 17.0 个百分点；ASPIRE（Lu et al., 2026）将多模态执行轨迹接回编码智能体做进化式调试，搭配 Claude Opus 5.5 在 80 项 LIBERO-Pro 任务平均成功率达 99%，未见长程任务零样本成功率从 4% 升至 31%。

## 端侧物理小模型与 GPT-6 Astra 拐点（2026.06–2026 秋）
- 轻量具身基座矩阵：2026 年年中多方团队通过后训练把空间直觉灌入几 B 至几十 B 参数模型，降低云端依赖。
  - Google DeepMind：Gemini Robotics On-Device 基于 Gemma 栈压缩体积，实现双臂与人形本地离线灵巧操作，上层由 Gemini Robotics ER 2 负责连续视频理解、异常检测与多机协作。
  - 阿里达摩院 RynnBrain：2 月开源 1.0 版涵盖 2B、8B 与 30B-A3B MoE 三档，衍生导航、规划与 VLA 变体；7 月推出 1.1 版扩展至 2B、9B 与 122B-A10B，为 2B/9B 小模型引入原生 3D 定位与接触点预测，RynnBrain-VLA 已部署于 Unitree G1、Astribot-S1 与天机五指灵巧手。
  - 智源研究院 BAAI：RoboBrain 2.0（2025）采用 7B 与 32B 异构视觉语言架构，统一可供性预测、空间指代、轨迹预测与长程场景图闭环更新。
- GPT-6 Astra 引发的 Direct 范式爆点：2026 年秋 GPT-6 Astra（同期 Anthropic 推出 Claude Fable 5.2 与 Claude Mythos 5.2）登场，在 WAM 上真机受阻、VLA 进展趋缓的节点，直接以视觉输入输出末端位姿或关节角度（Direct 模式），在多项不限耗时的复杂操作基准上反超专用模型。作者实测其严重短板在于推理极慢，简单 Push-T 任务耗时达 1 小时，且富接触连续操作中过期观测易引发动作失误。

## ICL 轨迹复用与 RUA 后训练破局（2026 秋末–2026.12）
- In-Context Learning 替代死脚本：以 Waddle Labs 在 YC Paper Club 的分享为例，将仿真试错成功的原始轨迹（rollout trace）直接放入下一个 Agent 上下文，使其在仿真变体与真机抓蓝笔场景自动复用“先倾斜夹爪再侧夹”策略，把抽象层级选择推迟至运行时；参照 Recursive Language Models（Zhang et al., 2025），待解难题转化为外部上下文库 C_t 的高效检索。
- 四路并进撬开 RUA 延迟瓶颈：年底多项工作将后训练与队列编排结合，其统一后训练逻辑可示意为最大化可验证任务奖励 R_task 减去推理长度惩罚 L_tok 与慢模型唤醒惩罚 N_wake，并辅以 KL 散度正则维持通用能力。
  - OpenRUA（Chu et al., 2026）：采用零抽象极简设计，仅开放 ROS 2 终端与文档（感知视为文件 I/O，控制视为写脚本），配 Claude Opus 5 在 CaP-Bench 零样本达 99.0%、LIBERO-PRO 达 87.0%，96.80% 回合自发编写传感器度量脚本，50.13% 回合自建闭环控制代码。
  - PEAR（Tang et al., MIT Han Lab, 2026）：纯仿真环境运行 Robot-Use RL（RURL）后训练 27B 开源推理模型，零人类演示将 LIBERO 成功率从基座 1.6% 拉升至 74.4%，LIBERO-Pro 达 57.4%（对比人类演示微调的 π0.5 仅 0.75%），双臂真机零样本成功率达 60%（基座 0%），且在 9 项通用基准无退化。
  - Fast-RUA（Guo et al., 2026）：为 Qwen 模型挂载专用 3D 感知工具免去手算相机内外参，经精简推理 SFT 与仿真 RL 后单次工具调用低于 1 秒；LIBERO 经 30 轮 RL（约 10 小时）达 88.76%（高于 GPT-6 Astra 的 80.6% 参考线），未见 RoboLab 基准零样本由基座 20.0% 升至 SFT 后 42.1% 及 RL 后 50.8%，并已跑通长程真机实时任务。
  - FlashRUA（Yao, 2026）：将低层运动与视觉停止解耦，旁路挂载 1-token 三态 Quick Spotter（GO / PASS / ABORT）与 0 ms 接触反射，把多阶段微动作打包为可抢占 Amortized Action 队列并开展队列级 RL；免训练即可将实物汉诺塔大模型唤醒次数从 82 次压至 5 次（提速 5.60 倍），未见随机布局下本地 7B 规划器零违规成功率从 0% 提升至 50.0%（贪婪解码）与 66.7%（采样解码）。

## 泛化-速度前沿重塑与四层闭环架构
- 三向演化与热交接机制：在泛化-速度平面上，除了常规高频任务向下通过 ACT（Zhao et al., 2023）或 FastOPD（Oh et al., 2026）进行策略蒸馏（FastOPD 以流映射将 VLA 压至 2 步推理，LIBERO 上保留 π0.5 约 84% 表现并将推理延迟降低 78.1%，已部署 MolmoAct2 真机学生策略），以及遇异常通过 FIPER、FAIL-Detect 或基于特征预测误差惊奇度 S_t 触发 Alarm 的轻量旁路 OOD 热交接（Warm Handoff），开源小模型后训练正在形成第三条箭头，将整条前沿曲线向高泛化、亚秒级右上方整体推移。
- 四层合流架构判断：作者提出未来机器人系统由 Agent 居中编排统筹经典控制与 VLA，即顶层 RUA + ICL 负责长程探索与异常兜底；中枢经蒸馏与仿真 RL 后训练的开源小模型挂载 3D 工具将日常决策压至亚秒级；精简 Contract 与稳健 Runtime 打通 VLA、SLAM 与逆运动学并锁死有界末端位姿（bounded EEF）、执行 ACK 与超时校验；底层真机双向回流好轨迹并由轻量 OOD 告警触发接管。
- 2027 年待解工程关口：海量上下文库 C 的亚秒级召回与遗忘机制、后训练小模型对几何刚体与富接触操作（Bimanual Manipulation 等）的路由边界、OOD 阈值误报与漏报的实机统计校准，以及无人值守的物理自动复位。

## 交叉核查与口径边界
- 本工作台核查（信源归属纠偏）：原文将“RoboDojo 10 项双臂任务 Hybrid 48%（平均分 62.60，Astra 仅修改 14.4% 控制步，85.6% 沿用 π0.5）对比 Direct 26%（37.81），以及 RoboLab 10 项单臂任务 Direct 49/50（98%）对比 Hybrid 46/50（92%）”归于 NVIDIA Research 的 Astranomy。经核查一手网页，该组对照实验实际出自独立双语技术报告《GPT 6 Astra as an Embodied Policy》（Su et al., 2026 年 9 月）；NVIDIA Research 的 Astranomy（Yang et al., 2026 年 10 月）评测基准为 RoboLab-120，对比对象为 Direct Policy（EEF 66.3% 成功率、均耗时 18.56 秒、单集 1.96 美元）、Codex 持久会话 Agentic Policy（74.8% 成功率、均耗时 13.37 秒、单集 30.9M tokens / 36.40 美元）与结合 Cosmos3-Nano-Policy 的 Orchestrated Policy（66.5% 成功率）。
- 本工作台核查（版本补注与评测口径）：FlashRUA 在 2026-12-10 的 v3 版本还补充了 libero_10 与 RoboSuite 1.4.1 跨任务平均减少 2.77 倍唤醒次数与 2.13 倍墙钟时间，以及 libero_spatial 达 60.0%（3.0 倍于 Step-Wise RUA）的结果。跨论文数字不可直接横比，各基准任务复杂度、推理期仿真暂停机制及动作步数预算存在差异；原文统一后训练公式 J(θ) 与惊奇度公式 S_t 均为作者教学整合示意，非单一论文原始目标函数。

| 代表工作 | 机制与层级 | 评测环境 | 一手核查实测结果与条件 |
| --- | --- | --- | --- |
| RynnBrain 1.1 (2026) | 2B/9B/122B-A10B 物理与 3D 后训练 | 空间基准 / 真机多本体 | 2B/9B 引入原生 3D 定位与接触点预测；VLA 部署至 Unitree G1、Astribot-S1、天机手 |
| Su et al. (2026) 独立评测 | GPT-6 Astra Direct vs π0.5 Hybrid | 仿真 RoboDojo / RoboLab 10 任务 | 双臂 Hybrid 48% vs Direct 26%（仅改 14.4% 步）；单臂 Direct 49/50 (98%) vs Hybrid 46/50 (92%) |
| Astranomy (NVIDIA, 2026) | Direct / Agentic (Codex) / Orchestrated | 仿真 RoboLab-120 | Agentic 74.8% vs Orchestrated 66.5% vs Direct EEF 66.3%（Cosmos3-Nano 36.8%、π0.5 28.0%） |
| ENPIRE (CoRL 2026) | 自动复位(EN) + 验证与演化闭环 | 真机单机与集群 | 编码智能体自主迭代，插针盒、系扎带、用剪刀剪扎带等达 99% |
| ASPIRE (2026) | 多模态轨迹诊断 + 进化 Skill 库 | LIBERO-Pro / 真机 | 配 Claude Opus 5.5 80 项平均 99%；未见长程任务零样本 31% vs 基线 4% |
| OpenRUA (2026) | 零抽象 ROS 2 终端工作区 | CaP-Bench / LIBERO-PRO | 配 Opus 5 零样本 99.0% / 87.0%；96.80% 回合自写度量脚本，50.13% 自写闭环控制 |
| PEAR (MIT Han Lab, 2026) | 27B 开源模型纯仿真 RURL | LIBERO / 真机双臂 | LIBERO 1.6% 升至 74.4%；LIBERO-Pro 57.4% vs π0.5 0.75%；真机双臂零样本 60% |
| Fast-RUA (2026) | Qwen + 3D 工具 + 精简 SFT/RL | LIBERO / RoboLab / 真机 | 工具调用低于 1 秒；30 轮 RL（约 10 小时）LIBERO 88.76%；RoboLab 20.0% 升至 50.8% |
| FlashRUA (2026) | 1-token Spotter + 队列级 RL (7B) | 实物汉诺塔 / LIBERO / RoboSuite | 免训练汉诺塔唤醒 82 降至 5 次（快 5.60 倍）；7B 未见布局零违规 50.0%（采样 66.7%） |
| FastOPD (2026) | 流映射在策略蒸馏 VLA | LIBERO / RoboTwin / 真机 | 2 步保留 π0.5 约 84% 表现，延迟降 78.1%；真机部署 MolmoAct2 学生策略 |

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
- `unverified_claim`：实体关系入库跳过 (Yusen Xie --affiliated\_with--\> ZENO AI)：valid\_from 非法日期（需完整 YYYY-MM-DD）

[返回赛道总览](../赛道总览.md#digest-f6122b3cd47df4fe) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
