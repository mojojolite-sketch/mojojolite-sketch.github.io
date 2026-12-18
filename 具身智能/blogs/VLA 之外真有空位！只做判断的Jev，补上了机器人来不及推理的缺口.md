---
title: "VLA 之外真有空位！只做判断的Jev，补上了机器人来不及推理的缺口"
type: blog_digest
sector: "具身智能"
source: "GitHub 开源实验与顶会论文集群（RomanSlack / Standard Agents / OpenRoboto AI / FiS-VLA / DualVLN / AR-VLA）"
published_at: "2026-10-24"
raw_sha256: "ae417b072bad8d8943b067155969597ac25b25c843fe4644d784fe8b6010d06a"
material_version: "digest-material-ae417b072bad8d8943b067155969597ac25b25c843fe4644d784fe8b6010d06a@1"
origin_url: "https://github.com/RomanSlack/jev-drone"
trigger_source: "深蓝具身智能"
trigger_url: "https://mp.weixin.qq.com/s/35PKHokdmGpSMTn26YMMzw"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.8964
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "jev-drone 四层异步飞行控制栈", "entity": "Roman Slack / TypeSafe AI", "mechanism": "15 Hz 经典 CV 将深度与分割提取为符号场景，Jev 以 2.5 Hz 做机动与风险裁决，50 Hz 安全反射保留硬否决权，500 Hz 几何飞控执行姿态推力", "metric_or_tradeoff": "单次 65 s 运行 47 s 完成 77.5 m 全程（基线止步 17.7 m）；Jev 中位延迟 0.11 s，9 m/s 隧道追车受限于机体 0.70 s 横移惯性", "source_url": "https://github.com/RomanSlack/jev-drone"}, {"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "FiS-VLA (Fast-in-Slow)", "entity": "北京大学 / 香港中文大学 / 智平方 / 智源研究院", "mechanism": "复用 7B 预训练 VLM（SigLIP + DINOv2 + LLaMA2）末端 Transformer 层作为高频 System 1，与完整 VLM System 2 以 1:4 异步频率协同及双目标联合训练", "metric_or_tradeoff": "无 action chunking 达 21.9 Hz，chunk=8 达 117.7 Hz；仿真与真机平均成功率分别提升 8% 与 11%", "source_url": "https://fast-in-slow.github.io/"}, {"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "DualVLN", "entity": "上海人工智能实验室 / 香港大学", "mechanism": "7B VLM System 2 以 2 Hz 慢速预测中期像素航点与潜在特征，轻量扩散 Transformer 策略 System 1 以 30 Hz 结合实时 RGB 生成平滑避障轨迹", "metric_or_tradeoff": "VLN-CE 未见拆分集 SR 64.3%、SPL 58.5%；动态行人 Social-VLN 基准下 SR 较静态任务下降约 27%", "source_url": "https://dualvln.github.io/"}, {"layer_id": "policy_architecture", "pattern_id": "vla_autoregressive", "system": "AR-VLA", "entity": "INSAIT / KU Leuven", "mechanism": "用保留长程历史记忆的因果自回归动作专家替代传统快照式动作块头，条件化于可异步刷新的视觉语言前缀并通过重锚定对齐感知延迟", "metric_or_tradeoff": "消除块间轨迹微抖动，真机杯下藏电池三物体遮挡堆叠平均完成率达 81.2%", "source_url": "https://arvla.insait.ai/"}, {"layer_id": "sim_verification", "pattern_id": "closed_loop_verifier", "system": "jev-robot-control xArm7 对比与离线校验器", "entity": "OpenRoboto AI", "mechanism": "每周期由模型选择意图与 X/Y/Z 离散方向增量并交由固定朝向 IK 步进 0.32 s，配套基于 MuJoCo 状态 1e-7 容差的离线哈希回放审计", "metric_or_tradeoff": "种子 0 单次试验：Jev 1.13 成本 0.018825 USD（耗时 181.847 s），GPT-6 Astra 成本 5.933624 USD（耗时 707.274 s）", "source_url": "https://github.com/openroboto-ai/jev-robot-control"}, {"layer_id": "sim_verification", "pattern_id": "closed_loop_verifier", "system": "Roboglot (quackd) 影子决策门控", "entity": "Rok Benko", "mechanism": "在多机器人统一协议契约外置 `--decision-llm jev` 与 `--decision-mode shadow`，在不改写机器人实际执行轨迹的前提下记录 Jev 对既定动词集的选择日志", "metric_or_tradeoff": "支持 10 类机器人适配器但仅 SO-101 与 Microduck 跑通真机，其余 9 类目前仅运行 Mock 替身", "source_url": "https://github.com/rokbenko/quackd"}]
---

<a id="digest-ae417b072bad8d89"></a>
# VLA 之外真有空位！只做判断的Jev，补上了机器人来不及推理的缺口

2026-10-24 · GitHub 开源实验与顶会论文集群（RomanSlack / Standard Agents / OpenRoboto AI / FiS-VLA / DualVLN / AR-VLA） · 有来源缺口

[本地原件归档](../../../raw/ae417b072bad8d8943b067155969597ac25b25c843fe4644d784fe8b6010d06a) · 固定材料版本 `digest-material-ae417b072bad8d8943b067155969597ac25b25c843fe4644d784fe8b6010d06a@1` · [一手原站](https://github.com/RomanSlack/jev-drone) · [触发线索（深蓝具身智能）](https://mp.weixin.qq.com/s/35PKHokdmGpSMTn26YMMzw)

## 观点

- 观点：TypeSafe AI 离散 JSON 决策模型 Jev 将低延迟策略路由压进百毫秒区间，并在多组开源仿真展现远低于通用大模型的延迟与成本，但全部机器人验证仍停留在单次仿真与人工特征提取阶段，与双系统 VLA 在真机泛化上存在本质分工。
- 定义：Jev 为 System One 离散决策模型，仅返回结构化 Choice、Score 与 Noul；本文同步横评 FiS-VLA、DualVLN 与 AR-VLA 三条双系统 VLA 路线。
- 背景与归属：围绕 `RomanSlack/jev-drone`、`standardagents/jevpilot`、`jev-robotics-demo`、`jev-robot-control`、`rokbenko/quackd` 等社区实验及 NeurIPS/ICLR/RSS 论文。

<!-- primary-visual-gallery:begin -->
![原站图表 · climbing over a barrier](assets/auto_web_ae417b07_fig1.webp)
![原站图表 · chasing through the course](assets/auto_web_ae417b07_fig2.webp)
![原站图表 · threading the sliding gate](assets/auto_web_ae417b07_fig3.webp)
![原站图表 · Final comparison](assets/auto_web_ae417b07_fig4.webp)
![原站图表 · Three webcam frames from the run, side by side. Left: the arm folded on the bench with a…](assets/auto_web_ae417b07_fig5.webp)
![原站图表 · The roboglot ui page in a browser. A sidebar shows the working folder and that nothing i…](assets/auto_web_ae417b07_fig6.webp)
<!-- primary-visual-gallery:end -->

## Jev 开源仿真实验矩阵

- 无人机避障分层（`RomanSlack/jev-drone`）：在 MuJoCo Skydio X2 77.5m 五障碍赛道中，构建 500 Hz 几何飞控、50 Hz 安全反射否决、15 Hz 经典 numpy 深度视觉与 ~2.5 Hz Jev 决策四层架构。
- 避障实测数据：Jev 中位延迟 0.11s，单趟 80 次调用消耗 96k tokens，在 3.6 m/s 巡航下约 47s/65s 完赛，目标可见度 82%、反射接管 9%；无 Jev 基线在 3 组随机种子中均卡死于 17.7m 低横梁处。
- 高速隧道压力测试：620m `tunnel.py` 基准下 Jev 中位延迟 0.118s、p90 为 0.164s，并发吞吐达 21 dec/s，连续 2000 次调用 0 报错；但在 9 m/s 下因 0.70s 机身惯性占去 80% 反应预算而撞毁，属部分成功。
- 驾驶轨迹择优（`standardagents/jevpilot`）：由利益相关方 Andrew Boyd 在 Three.js Interstate 08 场景下以 1.5–4 Hz 频率从候选轨迹中做离散选择，验证轻量化语义路由。
- 机械臂成本与时延对比：Fazal Ali 的 `jev-robotics-demo`（MuJoCo Franka + Allegro）中 Jev 耗时 19.1s、花费 \$0.0006，而带重试的 Claude Opus 5 耗时 158.8s、花费 \$0.75。
- xArm7 抓取基准（`jev-robot-control`）：OpenRoboto AI（Bittensor subnet 80）在 MuJoCo xArm7 苹果入盘 seed 0 测试中，Jev 1.13 耗时 181.847s（113 周期、226 次调用、\$0.018825）。
- 同场景大模型对照：同实验下 GPT-6 Astra low 需 106 周期、耗时 707.274s、花费 \$5.933624；GPT-4.1 mini 则在 160 周期、消耗 \$0.288512 后任务失败。
- 原语调度与硬件适配：Tarun Tomar 的 `jev-askable-arm` 在 ManiSkill Franka 约 30 个硬编码原语上于 seed 0 以 3/7/4 步完成（约 1s/call）；`rokbenko/quackd` 提供 10 个适配器，但仅 SO-101 与 Microduck 接入真机且默认 `--decision-mode shadow`。

## 并行双系统 VLA 学术路线

- FiS-VLA（NeurIPS 2025）：北大、港中文、智平方与智源研究院联合提出，将 7B Prismatic VLM 末层切分为 1:4 异步 System 1，控制频率达 21.9 Hz（chunk=8 时等效 117.7 Hz），Agilex 真机成功率 68% 对照 π0 的 59%。
- DualVLN（ICLR 2026）：上海人工智能实验室、港大、浙大与清华提出，采用 2 Hz 7B VLM 搭配 30 Hz Diffusion Transformer，在 VLN-CE 取得 64.3% SR 与 58.5% SPL，并实现 Unitree H1 零样本部署，但 Social-VLN 场景掉点约 27%。
- AR-VLA（RSS 2026）：INSAIT 与鲁汶大学（KU Leuven）提出自回归动作专家与重锚定机制（re-anchoring），在遮挡三物体堆叠任务中实现 81.2% 成功率。
- 路线本质分水岭：Jev 走“外部确定性感知提取 + 离散高层决策路由 + 经典底层控制器”解耦路径，工程部署极轻；双系统 VLA 则追求端到端视觉—语言—连续动作表征融合，直接攻克非结构化真机操作。

- 无人机避障基线对照细节：在 77.5m 五障碍赛道中，无 Jev 贪婪避障基线在 3 个种子中目标视野保留率仅约 19%，且 65%–71% 时间处于安全反射接管状态，最终均卡死于 17.7m 低横梁；开启 Jev 后在 3.6 m/s 下反射占比压低至 9%。
- 高速与真机闭环限制：在 620m 高速隧道与 10 适配器开源仓 `quackd` 中，Jev 虽保持 100% 接口无报错响应（2000 次调用 0 错），但真机端仅 SO-101 与 Microduck 接入且默认运行于 shadow 影子模式，尚未放开全自主物理控制。

## 多机协作通信层与“外部大脑”工程演进（Roboglot 开源对照）

- 硬件算力约束与外部大脑架构：在同期社区生态中，开源项目 Roboglot（与 `rokbenko/quackd` 生态同源，旨在搭建人与机器人以及机器人之间的统一通信层）从另一侧面印证了轻量路由与异构调度的刚需。作者 Rok 指出，2026 年千元美元级开源真机硬件已能完成去冰箱取可乐等原子技能，但本体板载算力受限于机身尺寸与功耗（“skull is too small”），无法独立承载长程规划与复杂推理，因此高阶认知大脑必须部署在云端或本地主机，让本体保持轻量化并只按规则逐项执行底层技能。
- 异构机群统一入口与跨机任务拆分：Roboglot 将多机器人协作拆解为两层能力——第一层提供面向终端、网页或 Claude 的统一自然语言入口，把不同形态、不同厂商的机器人接入同一控制面板，由 LLM 分别充当各机大脑并在人工预设安全边界内逐步下发动作；第二层通过“机器人护照（passports）”身份核验与能力自述机制，让从未交互过的异构设备在承接同一高层目标（如备餐送饮）时自动读取彼此能力边界并自主分工，例如轮式底盘负责巡检冰箱库存、机械臂负责抓取餐具、移动平台负责最终递送。
- Jev 离散路由的互补定位：对比来看，Jev 解决的是单机在百毫秒节拍内的低成本离散策略择优（避免每帧调用重型大模型），而 Roboglot 瞄准的是多机编排与自然语言交互接口；两者均跳过端到端像素到力矩训练，将安全护栏与底层运动控制留给成熟几何控制器或预置技能库，反映出开源具身社区在 VLA 大一统收敛之前，正优先围绕“外部推理层 + 确定性底层执行”探索可落地的工程中间态；在真实家庭与轻商业多机部署中，如何将高层自然语言任务分解、跨设备权限校验与底层 50–500 Hz 安全闭环稳定解耦，仍是决定此类通信层能否走出极客演示的核心考题。

## 交叉核查与口径边界

- 本工作台核查各 GitHub 仓库与实验记录，Jev 全部机器人案例均为仿真单次或单 seed 运行（早期无人机 3-seed 测试为 0/3），且 `jevpilot` 作者为利益相关方。
- 所谓“纯视觉”避障仍依赖确定性 numpy 规则提取障碍 JSON，此前缺失障碍高度字段时爬升率为 0%，补全后才升至 0.93；同时 Jev 输出概率与 GPT 置信度不可直接横比。
- 本工作台推断：Jev 适合作为经典控制栈之上的低成本离散策略层，但要进入非结构化灵巧操作，仍需跨越感知抽象瓶颈与多 seed 真机闭环验证。

---

## 原文摘录与一手信源存证

> 在一个 Jev 无人机项目里，真正控制飞行姿态的是 500 Hz 的传统控制器，负责导航和安全反射的模块运行在 50 Hz，视觉感知约 15 Hz，而 Jev 只以大约 2.5 Hz 的频率出现。
> — 原文摘录，文字段落 1；证据 `digest-material-ae417b072bad8d8943b067155969597ac25b25c843fe4644d784fe8b6010d06a-excerpt-1@2`

> 它甚至提供了一个很现实的 shadow mode：先让 Jev 在旁边同步判断，但不真正改变机器人动作，只记录“如果刚才交给 Jev，它会选什么”。
> — 原文摘录，文字段落 2；证据 `digest-material-ae417b072bad8d8943b067155969597ac25b25c843fe4644d784fe8b6010d06a-excerpt-2@2`

一手材料：

- jev-drone: Camera-only autonomous drone in MuJoCo with a small judgment model (TypeSafe Jev) in the loop at 2.5Hz · Roman Slack (GitHub) · [原站](https://github.com/RomanSlack/jev-drone) · [主体档案：RomanSlack](../entities/people/RomanSlack.md) · [本地原件](../../../raw/a84f16cb22e60c03d9290fd76dc984476b53eab5a4719347b710a03c9dd35770)
  材料版本 `digest-material-a84f16cb22e60c03d9290fd76dc984476b53eab5a4719347b710a03c9dd35770@1`；获取方式 `http_full_text`。
  > - arms sweeping across the lane. Moving, must be timed. — 原文提取
  > - a 3.2 m gap that slides sideways. Too tall to climb, so it must be threaded. — 原文提取
- JevPilot: A playable Three.js driving simulator with Jev-powered autopilot · Standard Agents (GitHub) · [原站](https://github.com/standardagents/jevpilot) · [主体档案：standardagents](../entities/companies/standardagents.md) · [本地原件](../../../raw/8f31222b0d53abb7d233a61aead16abd26c2a35de04b833c88c338f5ffd16d6a)
  材料版本 `digest-material-8f31222b0d53abb7d233a61aead16abd26c2a35de04b833c88c338f5ffd16d6a@1`；获取方式 `http_full_text`。
  > A demo project showing Tesla Autopilot-like behavior using Jev by TypeSafe AI. — 原文提取
  > Sign in with Standard Agents for \$0.25 of free Jev play credit. Joining the early-access list is optional. — 原文提取
- Jev vs LLM: robot arm control (MuJoCo Franka + Allegro) · Fazal Ali (GitHub) · [原站](https://github.com/FazalAAli/jev-robotics-demo) · [主体档案：FazalAAli](../entities/people/FazalAAli.md) · [本地原件](../../../raw/aa1f91b8c11c5dec46e779e23bfa366fdcf9e411416aa8b75f2b4ff48e28bdd8)
  材料版本 `digest-material-aa1f91b8c11c5dec46e779e23bfa366fdcf9e411416aa8b75f2b4ff48e28bdd8@1`；获取方式 `http_full_text`。
  > copy of the physics; Jev picks the move, decides when to grasp and release, and decides when the task is done. — 原文提取
  > That Opus run needed one retry; clean first-try Opus runs took about 55 s and \$0.19. — 原文提取
- Jev robot control: Jev vs GPT-6 Astra vs GPT-4.1 mini on xArm7 · OpenRoboto AI (GitHub) · [原站](https://github.com/openroboto-ai/jev-robot-control) · [主体档案：OpenRoboto](../entities/companies/OpenRoboto.md) / [主体档案：openroboto-ai](../entities/companies/openroboto-ai.md) · [本地原件](../../../raw/28b258280e18e8a903a3a33a42aab596585ebe363b98f4123cda420f6cc36286)
  材料版本 `digest-material-28b258280e18e8a903a3a33a42aab596585ebe363b98f4123cda420f6cc36286@1`；获取方式 `http_full_text`。
  > Jev vs GPT-6 Astra vs GPT-4.1 mini: direct Cartesian control of an xArm7 in MuJoCo. — 原文提取
  > These are one seed-0 trial per controller, not success-rate estimates. — 原文提取
- Ground Slow, Move Fast: A Dual-System Foundation Model for Generalizable Vision-Language Navigation · DualVLN Authors (Shanghai AI Lab / HKU / ZJU / THU, ICLR 2026) · [原站](https://dualvln.github.io/) · [主体档案：DualVLN Project](../entities/companies/DualVLN%20Project.md) · [本地原件](../../../raw/0ce56a4c353010a6f153ee11e02d45ff50e6038cff8d1c14989d15705c1e856f)
  材料版本 `digest-material-0ce56a4c353010a6f153ee11e02d45ff50e6038cff8d1c14989d15705c1e856f@1`；获取方式 `http_full_text`。
  > System 2: a large foundation VLM, performs slow but robust reasoning and produces explicit pixel goals. — 原文提取
  > System 1: a lightweight diffusion policy, generates smooth and safe trajectories in real time. — 原文提取
- AR-VLA: Autoregressive Action Expert for Vision-Language-Action Models · INSAIT Vision Group & KU Leuven (RSS 2026) · [原站](https://arvla.insait.ai/) · [主体档案：INSAIT Vision Group](../entities/labs/INSAIT%20Vision%20Group.md) / [主体档案：insait-institute](../entities/labs/insait-institute.md) · [本地原件](../../../raw/1335cc73bbc8a2799d54a938b35c7de4c288987d7f525accfc77d9d554cca82d)
  材料版本 `digest-material-1335cc73bbc8a2799d54a938b35c7de4c288987d7f525accfc77d9d554cca82d@1`；获取方式 `http_full_text`。
  > History-awareness is critical when perception becomes ambiguous. — 原文提取
  > autoregressive memory prevents confusion between goals. — 原文提取
- Roboglot (rokbenko/quackd): Communication layer between people and robots · Rok Benko (GitHub) · [原站](https://github.com/rokbenko/quackd) · [主体档案：rokbenko](../entities/people/rokbenko.md) · [本地原件](../../../raw/0f19e2bc7489ff3000d271574817e4877189f0d4daa78b73f76aa5404c8a46c9)
  材料版本 `digest-material-0f19e2bc7489ff3000d271574817e4877189f0d4daa78b73f76aa5404c8a46c9@1`；获取方式 `http_full_text`。
  > Talk to your robots. Let them talk to each other. — 原文提取
  > Roboglot is the communication layer between people and robots, and between robots themselves. — 原文提取
- Askable arm: Zero-shot English goals on a sim Franka with Jev · Tarun Tomar (GitHub) · [原站](https://github.com/TarunTomar122/jev-askable-arm) · [主体档案：TarunTomar122](../entities/people/TarunTomar122.md) · [本地原件](../../../raw/57228cebb09bb8a13654ae0d7b0f976bb891478e11551932e908caf279e9254d)
  材料版本 `digest-material-57228cebb09bb8a13654ae0d7b0f976bb891478e11551932e908caf279e9254d@1`；获取方式 `http_full_text`。
  > Zero-shot robot tasks with the TypeSafe Jev API. — 原文提取
  > Give a goal in plain English. Jev chains a set of hardcoded primitives. The arm does the thing. — 原文提取

归属与范围：已完成对 9 项上游一手开源仓库与学术论文主页的穿透核查（含 RomanSlack/jev-drone、standardagents/jevpilot、FazalAAli/jev-robotics-demo、openroboto-ai/jev-robot-control、rokbenko/quackd、TarunTomar122/jev-askable-arm，以及 FiS-VLA、DualVLN、AR-VLA）。核实了各项实验的调用频率、耗时与成本账本，同时补充披露了上游仓库自带的仿真特权状态、单种子试验（n=1）及无物理真机闭环等实证边界。

来源缺口：

- `not_disclosed`：所有基于 TypeSafe Jev 的机器人实验（无人机、机械臂与自动驾驶模拟器）均运行于 MuJoCo、ManiSkill 或 Three.js 仿真环境中，尚未披露任何 Jev 参与闭环控制的物理真机成功率和长期稳定性实测数据。 [线索](https://github.com/openroboto-ai/jev-robot-control)
- `pending_verification`：jev-drone 的 77.5 m 障碍通关记录与 jev-robot-control 的 xArm7 三模型对比均属于单次或单种子（seed 0）试验，缺乏多种子统计显著性评估与跨任务泛化基准。 [线索](https://github.com/RomanSlack/jev-drone)
- `unavailable`：TypeSafe AI 官方发布博文（https://typesafe.ai/blog/introducing-system-one-models-and-jev）无法直接通过网页抓取工具读取完整正文，Jev 模型底层参数规模与 RLCD 训练细节主要依据第三方学术论文引用及官方 SDK 文档交叉核实。 [线索](https://typesafe.ai/blog/introducing-system-one-models-and-jev)
- `unavailable`：一手获取失败：Fast-in-Slow: A Dual-System Foundation Model Unifying Fast Manipulation within Slow Reasoning (ValueError) [线索](https://fast-in-slow.github.io/)

[返回赛道总览](../赛道总览.md#digest-ae417b072bad8d89) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
