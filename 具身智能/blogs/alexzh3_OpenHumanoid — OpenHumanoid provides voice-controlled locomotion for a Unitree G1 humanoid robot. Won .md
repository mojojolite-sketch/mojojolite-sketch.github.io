---
title: "alexzh3/OpenHumanoid — OpenHumanoid provides voice-controlled locomotion for a Unitree G1 humanoid robot. Won 2nd place at ETH Robotics Club hackathon."
type: blog_digest
sector: "具身智能"
source: "GitHub · alexzh3/OpenHumanoid (Alex Zheng)"
published_at: "2026-03-24"
raw_sha256: "8f7f868c7b33d0a8574774219fb9304ee3ac1716af155bee15dbe242169e9cb3"
material_version: "digest-material-8f7f868c7b33d0a8574774219fb9304ee3ac1716af155bee15dbe242169e9cb3@1"
origin_url: "https://github.com/alexzh3/OpenHumanoid"
trigger_source: "Alex Zheng (@AIex_3) · GitHub"
trigger_url: "https://github.com/alexzh3/OpenHumanoid"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.8532
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "OpenHumanoid", "entity": "Alex Zheng", "mechanism": "通过 localhost:8765 HTTP 桥接层把 OpenAI Realtime API 或 OpenClaw 语音指令映射为 [vx, vy, vyaw] 速度指令，下发至 NVlabs GR00T-WholeBodyControl decoupled_wbc 底层步态控制器。", "metric_or_tradeoff": "Fast 模式标称延迟约 500ms，Full 模式约 2–5s；缺少实测 p95/p99 延迟、复杂地形恢复率及 3D SLAM/VLA 闭环集成。", "source_url": "https://github.com/alexzh3/OpenHumanoid"}, {"layer_id": "dexterity_tactile", "pattern_id": "humanoid_whole_body", "system": "OpenHumanoid on Unitree G1", "entity": "Alex Zheng", "mechanism": "在 Unitree G1 真机上以 L2+B 阻尼状态启动，经 CycloneDDS UDP 组播与运行在宿主机网络模式的 GR00T decoupled_wbc 容器通信，实现慢中快三档步速与启停控制。", "metric_or_tradeoff": "步速分档 slow 0.2、medium 0.4、fast 0.6 m/s；仅支持平地速度指令演示，尚未接入抗扰闭环。", "source_url": "https://github.com/alexzh3/OpenHumanoid"}]
---

<a id="digest-8f7f868c7b33d0a8"></a>
# alexzh3/OpenHumanoid — OpenHumanoid provides voice-controlled locomotion for a Unitree G1 humanoid robot. Won 2nd place at ETH Robotics Club hackathon.

2026-03-24 · GitHub · alexzh3/OpenHumanoid (Alex Zheng) · 有来源缺口

[本地原件归档](../../../raw/8f7f868c7b33d0a8574774219fb9304ee3ac1716af155bee15dbe242169e9cb3) · 固定材料版本 `digest-material-8f7f868c7b33d0a8574774219fb9304ee3ac1716af155bee15dbe242169e9cb3@1` · [一手原站](https://github.com/alexzh3/OpenHumanoid)

## 观点
- 观点：==OpenHumanoid 借开源 GR00T 容器与双模语音跑通 G1 行走，但 3D SLAM 与 VLA 未闭合==。
- 定义：拆解 Unitree G1 语音双足原型 OpenHumanoid 双链路与容器化 WBC。
- 背景与归属：MIT 仓 alexzh3/OpenHumanoid（ETH HACK2026 第 2 名），本工作台核查。

<!-- primary-visual-gallery:begin -->
![原站图表 · Current status: what's built and what's planned](assets/auto_web_8f7f868c_fig1.webp)
![原站图表 · Full framework vision](assets/auto_web_8f7f868c_fig2.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照
- 传统开发门槛：既往双足人形语音行走演示须自研底层步态器与复杂中间件，难以短周期迭代。
- 黑客松切入点：Alex Zheng 等六人在 ETH Robotics Club HACK2026 Hackathon（限时编程马拉松）中复用 NVIDIA 开源 GR00T-WholeBodyControl（WholeBodyControl，解耦全身步态栈），搭建 OpenHumanoid（附 AI 可读说明 CONTEXT.md）。
- 硬件与网络基线：真机面向 Unitree G1（L2+B 阻尼态启动），经有线 Ethernet（以太网，低抖动局域网直连）接宿主机网卡 NIC（Network Interface Card，网络接口控制器，enp0s31f6 须配 192.168.123.222/24）。
- 通信与仿真桩：放行 CycloneDDS 的 DDS（Data Distribution Service，机器人实时发布订阅协议）UDP 组播；无硬件可切 MuJoCo 仿真或 `mock_bridge.py` 开发桩。

## 双模语音桥接与 WBC 控制闭环
- 容器与控制端点：底层 WBC（Whole-Body Control，人形全身协调运动控制器）运行于 `--network host` 模式 Docker 容器（`decoupled_wbc-bash-root`），经 `localhost:8765` HTTP API 暴露 `/move`、`/stop`、`/activate`、`/deactivate` 与 `/key`（按键 9 切保持/放松）。
- 状态查询与速度写入：桥接层以 GET（HTTP 只读查询方法）接口 `/status` 返回连接与速度状态，将未量化浮点 `[vx, vy, vyaw]` 写入 `policy.cmd`（0.2/0.4/0.6 m/s）。
- 双模语音链路：
  - Fast 模式（`VOICE_MODE=realtime`）：直连 OpenAI Realtime API（低延迟双向语音流接口），标称延迟约 500ms，支持定时、定距与串联转向急停。
  - Full 模式（`VOICE_MODE=openclaw`）：接入多渠道智能体框架 OpenClaw（支持语音、文本与 WhatsApp，带人格 Theo）及其本地 Gateway（网关服务，监听 127.0.0.1:18789 负责消息路由），标称延迟约 2–5s。
- 平权因果链：标准化 G1 加容器化开源 GR00T-WholeBodyControl 与云端语音桥接 → 单周末即可跑通语音双足行走 → ==基础平地离散速度运控快速商品化，技术壁垒后移至导航与操作闭环==（失效边界：无感知反馈时，开环定距指令遇障碍或斜坡易碰撞失稳）。

## 交叉核查与口径边界
- 延迟与路线图核查：本工作台核查仓库 README 与规划文档 README_future（记录拟扩展 Features 列表的路线图）确认，~500ms 与 ~2–5s 均为标称区间，缺失 p95/p99 实测与户外地形恢复率。
- 工程代差判断：仅 Task 1（OpenClaw + WBC）完成，Task 2（FAST-LIO + Open3D 3D SLAM）仅搭骨架未入控，Task 3（VLA 操作）尚在规划；本工作台推断，单纯离散速度演示已难建护城河，分水岭在感知-导航-操作闭环与户外可靠性。

---

## 原文摘录与一手信源存证

> alexzh3/OpenHumanoid — OpenHumanoid provides voice-controlled locomotion for a Unitree G1 humanoid robot. Won 2nd place at ETH Robotics Club hackathon.
> — 原文摘录，文字段落 1；证据 `digest-material-8f7f868c7b33d0a8574774219fb9304ee3ac1716af155bee15dbe242169e9cb3-excerpt-1@1`

一手材料：

- alexzh3/OpenHumanoid — OpenHumanoid provides voice-controlled locomotion for a Unitree G1 humanoid robot. Won 2nd place at ETH Robotics Club hackathon. · Alex Zheng (@AIex\_3) · GitHub · [原站](https://github.com/alexzh3/OpenHumanoid) · [主体档案：宇树科技 (Unitree Robotics)](../entities/companies/%E5%AE%87%E6%A0%91%E7%A7%91%E6%8A%80%20%28Unitree%20Robotics%29.md) / [主体档案：Alex Zheng (@AIex\_3)](../entities/people/Alex%20Zheng%20%28%40AIex_3%29.md) · [本地原件](../../../raw/78300bed77582f4a74738bec66d65856686863ff8e59201a3a5ea8077b0175b4)
  材料版本 `digest-material-78300bed77582f4a74738bec66d65856686863ff8e59201a3a5ea8077b0175b4@1`；获取方式 `github_readme_full_text`。
  > Open-source agentic AI framework for voice-controlled humanoid robots. Currently running \*\*voice-driven locomotion\*\* on the \*\*Unitree G1\*\* via \*\*OpenClaw\*\* and \*\*GR00T Whole-Body Control\*\*. — 原文提取
  > Built during \*\*HACK2026 Hackathon\*\*, organized by the ETH Robotics Club and won the 2nd place. — 原文提取

归属与范围：MIT 开源项目 alexzh3/OpenHumanoid（ETH Robotics Club HACK2026 黑客松亚军）基于 Unitree G1，通过共享 HTTP 桥接端口 8765 将语音/Agent 指令直接写入 NVlabs/GR00T-WholeBodyControl（decoupled\_wbc Docker）速度接口：Fast 模式（OpenAI Realtime API）标称约 500ms 延迟，Full 模式（OpenClaw Gateway，端口 18789）标称 2–5s 延迟；Roadmap 显示 Task 1（OpenClaw + WBC）已完成，Task 2（FAST-LIO + Open3D 3D SLAM/LiDAR）仅搭建骨架未接闭环，Task 3（VLA 操作集成）尚在规划中。

来源缺口：

- `not_disclosed`：OpenHumanoid 仓库 README 仅给出 Fast (~500ms) 与 Full (~2-5s) 两种模式的标称延迟，未公开实测 p95/p99 端到端延迟分布、户外非平坦地形抗扰恢复率及真机连续运行成功率；Roadmap 中 Task 2（FAST-LIO + Open3D 导航）尚未接入控制闭环，Task 3（VLA 操作）尚处于规划阶段。 [线索](https://github.com/alexzh3/OpenHumanoid)

[返回赛道总览](../赛道总览.md#digest-8f7f868c7b33d0a8) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
