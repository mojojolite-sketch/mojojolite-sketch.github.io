---
title: "腾讯 Hy-Embodied-Apexio-1.0：按需认知分层架构与常驻感知行动模型"
type: blog_digest
sector: "具身智能"
source: "Tencent Robotics X · 福田实验室 · 腾讯混元团队（Hy-Embodied-Apexio-1.0 技术报告与开源仓库）"
published_at: "2026-12-03"
raw_sha256: "10a84df15ea4e551254d3d12f91a120ada2565dfba5ce8149d4a18ebae4672c5"
material_version: "digest-material-10a84df15ea4e551254d3d12f91a120ada2565dfba5ce8149d4a18ebae4672c5@1"
origin_url: "https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0"
trigger_source: "量子位"
trigger_url: "https://mp.weixin.qq.com/s/9IRi4DBDjbGExeH_OBVJZw"
trigger_title: "认知成本降低74%，长程任务成功率达95%！腾讯具身智能最新成果Apexio-1.0发布"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.957
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "Hy-Embodied-Apexio-1.0", "entity": "Tencent Robotics X", "mechanism": "On-Demand 认知层（Trigger Router + Sys2 + Sys1 32 个 register tokens 缓存目标表征）与常驻 ≥15 Hz PerAction MoT 核心异步解耦", "metric_or_tradeoff": "动作延迟 7.8–28.1 ms（RTX 5090 D v2），Sys2 输入 token 较 5 s 轮询降低 74%，1.0 版未实现原生 100 Hz 反射执行层", "source_url": "https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0/blob/main/docs/Hy-Embodied-Apexio-1.0.pdf"}, {"layer_id": "sim_verification", "pattern_id": "closed_loop_verifier", "system": "Hy-Embodied-Apexio-1.0 Prediction Expert", "entity": "Tencent Robotics X", "mechanism": "block-attention mask 强制目标隔离的 Prediction Expert 复用感知 KV cache，以 1 步流匹配预测 1.0 s 末端视觉与本体轨迹并由 Event Trigger 上报异常", "metric_or_tradeoff": "95% 待机唤醒准确率与 100% 事件召回率，预测分支仅增 2.3–7.4 ms 非阻塞开销，缺失触力觉预训练致擦拭接触易误触发", "source_url": "https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0/blob/main/docs/Hy-Embodied-Apexio-1.0.pdf"}, {"layer_id": "data_acquisition", "pattern_id": "teleop_umi_handheld", "system": "Hy-Embodied-Apexio-1.0 跨本体预训练语料", "entity": "Tencent Robotics X", "mechanism": "17 源 2,934,783 轨迹经 29 条 Data Doctor 规则清洗为 30,585 有效小时（69.1% 人类 UMI + 21.2% 真机 + 9.7% 仿真），映射至 15 Hz pose100 槽位", "metric_or_tradeoff": "√小时采样重平衡为 44.0% UMI / 35.7% 真机 / 20.3% 仿真，RoboTwin C2R 随 3k→20k 小时单调提升至 27.0%", "source_url": "https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0/blob/main/docs/Hy-Embodied-Apexio-1.0.pdf"}]
---

<a id="digest-10a84df15ea4e551"></a>
# 腾讯 Hy-Embodied-Apexio-1.0：按需认知分层架构与常驻感知行动模型

2026-12-03 · Tencent Robotics X · 福田实验室 · 腾讯混元团队（Hy-Embodied-Apexio-1.0 技术报告与开源仓库） · 有来源缺口

[本地原件归档](../../../raw/10a84df15ea4e551254d3d12f91a120ada2565dfba5ce8149d4a18ebae4672c5) · 固定材料版本 `digest-material-10a84df15ea4e551254d3d12f91a120ada2565dfba5ce8149d4a18ebae4672c5@1` · [一手原站](https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0) · [触发线索（量子位）](https://mp.weixin.qq.com/s/9IRi4DBDjbGExeH_OBVJZw)

## 观点
- 观点：腾讯联合开源的 Hy-Embodied-Apexio-1.0 将快慢认知层移出 15 Hz 控制环外，以隐空间 1 步目标隔离后果预测充当异常中断总线，在茶水间长程真机评测中实现 95% 任务成功率并将高层认知 token 成本削减 74%，但在触力觉预训练、原生 100 Hz 反射层与长距独立导航上仍留明显短板。
- 定义：Hy-Embodied-Apexio-1.0（Always-on Perceptual Embodied X-agent for Interactive Operations）是分层具身智能体架构与开源模型族，通过按需唤醒（On-Demand）解耦语义推理与低延迟运动控制。
- 背景与归属：Tencent Robotics X、福田实验室（Futian Laboratory）与腾讯混元团队（Tencent Hy Team）于 2026-12-03 联合开源，总监督张正友，负责人 Weijie Zhou 与 He Zhang；
- 真机基于智元 AgiBot G2，代码与 PerAction 权重采用 Apache-2.0，Sys1 派生自 HY-Embodied-0.5 受 Tencent HY Community License 约束。利益披露：全部数据核自官方 34 页技术报告与仓库，尚无第三方独立复现。

<!-- primary-visual-gallery:begin -->
![原站图表 · Hy-Embodied-Apexio-1.0 architecture: On-Demand Cognition (Sys2 & Sys1) above the Always…](assets/auto_web_10a84df1_fig1.webp)
![原站图表 · Task success rates on the RoboTwin 2.0 Co-train benchmark: Hy-Embodied-Apexio-1.0 agains…](assets/auto_web_10a84df1_fig2.webp)
<!-- primary-visual-gallery:end -->

## 分层三时标解耦与 PerAction MoT 架构
- 按需认知三组件：Trigger Router（1.0 版为轻量状态机）将常规单步指令直达 Cognition-Sys1，将长程任务与 Event Trigger 异常连同多视角关键帧路由至 Cognition-Sys2（真机用 GPT-6 Astra 低推理档，兼容 DeepSeek Harness 等 OpenAI 接口）。
- 环外缓存目标表征：Cognition-Sys1 默认用 4B（激活 2.2B）具身 VLM HY-Embodied-0.5，经 32 个 register tokens 融合 6 层隐藏状态生成 Gt，仅在子目标切换时在环外计算一次并全程缓存，使语义模型扩容对控制环延迟零影响（较 UMT5 35M 推升 RoboTwin C2R +20.4 pp 至 46.2%，
- Qwen3.5-0.8B 32 Register 为 42.0%）。
- PerAction 单主干三专家 MoT：6 段序列块共享自注意力，各保留独立 rank-128 adaLN、投影与 SwiGLU FFN（倍率 4/6/2）。Perception Expert 用冻结 DINOv3（ViT-B/16 或 ViT-L/16）编码 192×256 三路 RGB（288 视觉 token）输出目标盲 KV cache。
- 意图查询消除曝光偏差：Action Expert 经 64 个确定性 intent queries 与 4 步流匹配生成 H=15 步（1.0 s）动作块及 21-bin 进度估计；仅训练期用 Query Decoder 监督视觉残差、推理期丢弃，避免双向图像流去噪的曝光偏差（C2R 由 33.5% 升至 45.5%）。
- 目标隔离后果预测：Prediction Expert 掩码阻断回看目标与动作，533 窗反事实检测输出差异严格为 0.0（真实动作在 94.6% 视觉与 99.6% 运动学 MSE 优于 SE(3) 反转动作）；
- 推理分两阶段，RTX 5090 D v2（bf16）下 nano（0.47B）/ s（1.46B）/ m（3.26B）纯动作延迟 7.8 / 17.5 / 28.1 ms，含 1 步预测闭环为 9.7 / 20.6 / 34.9 ms。

## 30.6k 有效小时预训练与实验实证
- 跨本体统一槽位：17 个数据源、2,934,783 条轨迹重采样至 15 Hz 并映射至 100 维全身槽位（pose100），经 29 条 Data Doctor 规则去静止后保留 30,585 有效小时（人类 UMI 21,132 h 含 DAS Ego-Finger / RealOmni-Open 占 69.1%，
- 真机 6,486 h 含 ABC-130K / AgiBot World Beta / MolmoAct2-BimanualYAM 占 21.2%，仿真 2,968 h 含 InternData-A1 占 9.7%），按 √小时采样比例 44.0% / 35.7% / 20.3%。
- 茶水间长程连续运行（Tea-room-Dynamic）：标准 4 轮（n=20）成功率 95%（19/20），Sys2 输入 token 较 5 s 轮询降 74%（18,294 vs 71,585 /min）、调用频率降 74%（2.96 vs 11.32 次/分），待机唤醒准确率 95%、人员进出 100% 召回（中位延迟 0.1 s）；
- 30 分钟 12 轮不清空记忆 100%（3/3）全通过（固定轮询 2/3、Harness VLA 1/3）。
- 仿真与真机单技能：RoboTwin 2.0 50 项双臂任务（clean-only），m 档无 Sys2 达 87.4% C2C / 57.8% C2R（均值 72.6%，超 OpenWAM-α 69.0%、UniWAM 71.4%、GigaBrain-0.7 67.4%、π0.5 58.4%、ABot-M0 43.9%、Xiaomi-Robotics-0 40.6%、GR00T N1.7 32.2%）；
- 叠加开局生图去干扰 Sys2（gemini-nano-banana-2.1）后 C2R 跳升至 71.3%、均值 79.4%。
- AgiBot G2 真机单技能：双臂操作均值 83.3%（领先 π0.5 66.7%、LingBot-VLA 2.0 65.8%、LaWAM 54.2%），但严格公差下独立移动导航仅 42.5%（Move to home 仅 5.0%，落后 π0.5 60.0% 与 LaWAM 46.7%）。

## 横向对比
| 范式代表 | 高层-低层接口 | 唤醒机制 | 动作延迟 | 目标隔离预测 | 主要优劣势 |
| --- | --- | --- | --- | --- | --- |
| Hy-Embodied-Apexio-1.0 | Sys1 环外缓存 32 token Gt | Event Trigger 偏差自适应唤醒 | 7.8–28.1 ms | 是（支持待机 a=0） | 认知降本 74% 且延迟极低；缺触力觉、反射层与强长距导航 |
| π0.5 / GR00T N1.7 | VLM 常驻控制环内联推理 | 固定周期或技能边界轮询 | 44.0 / 67.2 ms | 无 | 语义强但延迟绑定规模，待机持续空转推理 |
| OpenWAM-α / UniWAM | 共享前缀/双向视频潜变量 | 依赖外部评估器 | 依赖 >6B 骨干 | 否（易向成功偏置） | 干净操纵精度高，但推理重且无待机预测定义 |
| Fast-WAM / System-2-as-Policy | 视频去噪或 API 直控 | 轮询或同步阻塞 | 398.6 / 3,268+ ms | 无 | 高频闭环受限，难以兼顾实时性与连续待机 |

## 交叉核查与口径边界
- 本工作台核查：Tea-room-Dynamic 基线底层用微调 π0.5 而 Apexio 用自研 PerAction，成功率混杂了执行器差异，且长程导航进入 0.3–0.5 m 容差后由脚本对齐接管；1.0 版尚未实现 100 Hz 反射执行层、学习型路由及触力觉预训练。
- 本工作台推断：触力觉缺失导致擦拭接触贡献了 63/91 次执行期误唤醒，叠加 Move to home 仅 5.0%，后续能否补齐触力觉与原生反射层决定其替代重型在环 VLA 的上限。

---

## 原文摘录与一手信源存证

> 让具身智能体（智能机器人）在开放环境中围绕外部任务与内在需求连续自主运行，需要兼顾持续感知、认知能力、响应速度与计算成本。
> — 原文摘录，文字段落 1；证据 `digest-material-10a84df15ea4e551254d3d12f91a120ada2565dfba5ce8149d4a18ebae4672c5-excerpt-1@1`

> 为此，腾讯Robotics X、福田实验室与混元团队联合发布Hy-Embodied-Apexio-1.0（简称Apexio，即Always-on Perceptual Embodied X-agent for Interactive Operations）。
> — 原文摘录，文字段落 2；证据 `digest-material-10a84df15ea4e551254d3d12f91a120ada2565dfba5ce8149d4a18ebae4672c5-excerpt-2@1`

一手材料：

- Hy-Embodied-Apexio-1.0: Always-On Perceptual Embodied X-agent for Interactive Operations (Technical Report) · Tencent Robotics X · 福田实验室 · 腾讯混元团队 · [原站](https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0/blob/main/docs/Hy-Embodied-Apexio-1.0.pdf) · [主体档案：Tencent Robotics X](../entities/companies/Tencent%20Robotics%20X.md) / [主体档案：腾讯](../entities/companies/%E8%85%BE%E8%AE%AF.md) · [本地原件](../../../raw/29132c0cdc479d693dc143051bd440999c30cd1b070428e5e1672a1b02d83844)
  材料版本 `digest-material-29132c0cdc479d693dc143051bd440999c30cd1b070428e5e1672a1b02d83844@1`；获取方式 `notebooklm_indexed_text`。
  > --- PAGE 2 --- Event Trigger Perception-Action  Always-On ≥ 15 Hz Perception Action Prediction Execution Reflex Trigger  ≥ 100 Hz Human / Agent Collaboration Locomotion, Manipulation & Dialogue Extrinsic / Intrinsic Goals Cognition ● On-Demand Cognition-Sys2 Cognition-Sys1 Low-level Control Router User Input Multimodal Observations Fig. — 原文提取
  > --- PAGE 3 --- We pre-train the Hy-Apexio family (0.47B–3.26B PerAction parameters) from scratch on up to 30.6k effective hours of cross-embodiment robot and human data, and evaluate it across continuous real-world operation, real-robot subtasks, and RoboTwin 2.0 simulation \[27\] (§5). — 原文提取
- Hy-Embodied-Apexio-1.0 官方开源仓库与中英文文档 · Tencent Robotics X · 福田实验室 · 腾讯混元团队 · [原站](https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0) · [主体档案：Tencent Robotics X](../entities/companies/Tencent%20Robotics%20X.md) · [本地原件](../../../raw/2722da001a460518d6805a09cc7ab9bebc78235aee096c0d1020ce87fe0da6a0)
  材料版本 `digest-material-2722da001a460518d6805a09cc7ab9bebc78235aee096c0d1020ce87fe0da6a0@1`；获取方式 `notebooklm_indexed_text`。
  > \<!-- TODO(release): the arXiv and project page badges once they are published. — 原文提取
  > 让具身智能体（智能机器人）在开放环境中围绕外部任务与内在需求连续自主运行，需要兼顾持续感知、认知能力、响应速度与计算成本。为此，腾讯 Robotics X、福田实验室与混元团队联合发布 Hy-Embodied-Apexio-1.0（简称 Apexio）。 — 原文提取
- Hy-Embodied-Apexio-1.0-m-hy05-RoboTwin 官方模型卡 · Tencent Robotics X · 福田实验室 · 腾讯混元团队 · [原站](https://huggingface.co/tencent/Hy-Embodied-Apexio-1.0-m-hy05-RoboTwin) · [主体档案：腾讯](../entities/companies/%E8%85%BE%E8%AE%AF.md) · [本地原件](../../../raw/4a2e55e2c4a704f86c7bc31eefb4ea1036764c22ad28b7e46d3a7fdba980bb7e)
  材料版本 `digest-material-4a2e55e2c4a704f86c7bc31eefb4ea1036764c22ad28b7e46d3a7fdba980bb7e@1`；获取方式 `notebooklm_indexed_text`。
  > \`Hy-Embodied-Apexio-1.0-m-hy05-RoboTwin\` is the PerAction core of Hy-Embodied-Apexio-1.0 \*\*post-trained on RoboTwin 2.0\*\* (aloha-agilex, 50 tasks): the \`m\` tier with HY-Embodied-0.5 as Cognition-Sys1, in bimanual joint space. — 原文提取
  > \`\`\` tencent/Hy-Embodied-Apexio-1.0-m-hy05-RoboTwin/ ├── checkpoint\_step\_20000.safetensors  # PerAction weights incl. — 原文提取

归属与范围：已穿透获取 GitHub 官方仓库中文/英文 README、34 页官方技术报告 PDF（docs/Hy-Embodied-Apexio-1.0.pdf）及 Hugging Face 官方模型卡快照；arXiv 预印本与 Tairos 独立正文尚未挂号发布，以及真机对比执行器混杂与端到端 GPT-6 Astra 推理成本口径已显式登记在 gaps。

来源缺口：

- `unavailable`：arXiv 论文编号与独立项目展示页正文尚未发布（GitHub README 仍标注 TODO(release)；Tairos 模型页 https://tairos.tencent.com/openSourceModels/hy-embodied-apexio-1.0 为前端渲染壳），当前全部核心公式与实验数据已由仓库内 34 页技术报告 PDF 与中英文 README 完整覆盖。 [线索](https://tairos.tencent.com/openSourceModels/hy-embodied-apexio-1.0)
- `not_disclosed`：Tea-room-Dynamic 连续运行试验中，基线 Fixed-period agent 与 Harness VLA 采用微调 π0.5 执行底层技能，而 Hy-Embodied-Apexio-1.0 使用自研 s 档 PerAction 核心与 2B 具身 VLM，报告未给出同底层执行器条件下的调度器纯对照实验，且真机连续运行仅在单一茶水间场景测试、未做可控异常注入。 [线索](https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0/blob/main/docs/Hy-Embodied-Apexio-1.0.pdf)
- `not_disclosed`：技术报告未披露真机端 Cognition-Sys2（GPT-6 Astra）实际 API 账单成本、自采 X-Trainer v0/v1 真机数据与自采 UMI 数据的采集本体细节及算力训练总成本。 [线索](https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0/blob/main/docs/Hy-Embodied-Apexio-1.0.pdf)

[返回赛道总览](../赛道总览.md#digest-10a84df15ea4e551) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
