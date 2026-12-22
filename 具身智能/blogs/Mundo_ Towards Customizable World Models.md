---
title: "Mundo: Towards Customizable World Models"
type: blog_digest
sector: "具身智能"
source: "arXiv:2611.37932 · NTU S-Lab & ACE Robotics (Mundo)"
published_at: "2026-11-27"
raw_sha256: "91b8b066603e16d9d8756f968757465bcbc0e072a25a6b81ebe269ee144f7bc5"
material_version: "digest-material-91b8b066603e16d9d8756f968757465bcbc0e072a25a6b81ebe269ee144f7bc5@1"
origin_url: "https://arxiv.org/abs/2611.37932"
trigger_source: "arXiv (NTU S-Lab / ACE Robotics)"
trigger_url: "https://arxiv.org/abs/2611.37932"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.8878
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "world_action_model", "system": "Mundo 可定制代理世界模型", "entity": "大晓机器人（ACE Robotics）", "mechanism": "以显式 JSON 场景程序分离物理布局与视觉外观：GPT-6 Astra 驱动 Boxer/SAM 3 经 Render-and-Compare 拟合 3D 代理，MuJoCo 执行刚体交互生成语义类别代理帧，MiniMax H3 Ref2VA LoRA 渲染 640x480 视频。", "metric_or_tradeoff": "20 物理交互场景轨迹 IoU 0.83、CA-1M F1@25 51.3；当前仅支持刚体且场景重建耗时数十分钟、8 卡 A100 渲染 124 帧约 2 分钟，尚未达到实时控制。", "source_url": "https://arxiv.org/html/2611.37932v1"}]
---

<a id="digest-91b8b066603e16d9"></a>
# Mundo: Towards Customizable World Models

2026-11-27 · arXiv:2611.37932 · NTU S-Lab & ACE Robotics (Mundo) · 有来源缺口

[本地原件归档](../../../raw/91b8b066603e16d9d8756f968757465bcbc0e072a25a6b81ebe269ee144f7bc5) · 固定材料版本 `digest-material-91b8b066603e16d9d8756f968757465bcbc0e072a25a6b81ebe269ee144f7bc5@1` · [一手原站](https://arxiv.org/abs/2611.37932)

## 观点

- 观点：==Mundo 验证了以 JSON 场景程序加语义代理帧作为窄接口，将 VLM 空间推理、MuJoCo 显式物理与视频扩散渲染解耦的可行性（==上游升级至 GPT-6 Astra 使 PSNR 由 14.70 升至 16.65 dB）；在突破刚体假设与分钟级延迟前，实为离线 Real-to-Sim 合成引擎。
- 定义：MMLab@NTU（S-Lab）与大晓机器人（ACE Robotics）联合开源的可定制世界模型（arXiv:2611.37932，Apache-2.0）。
- 背景与归属：Yihang Luo 等 15 位作者（含王晓刚），2026-11-30 于 GitHub（426 Stars）开源；大晓机器人正处商用融资窗口。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1. MUNDO is a customizable world model that turns context views of a scene int…](assets/auto_pdf_91b8b066_fig1.webp)
![原论文 p.3 · Figure 2. MUNDO reconstructs a place as a proxy world, simulates it, and renders the…](assets/auto_pdf_91b8b066_fig2.webp)
![原论文 p.5 · Figure 3. Qualitative comparison of camera-controlled video generation. Each row show…](assets/auto_pdf_91b8b066_fig3.webp)
![原论文 p.7 · Figure 4. Qualitative comparison of physics-grounded video generation. The first colu…](assets/auto_pdf_91b8b066_fig4.webp)
![原论文 p.8 · Figure 5. Qualitative ablations of rendering. The proxy video anchors the rendered vi…](assets/auto_pdf_91b8b066_fig5.webp)
![原论文 p.8 · Figure 6. Rendering quality improves with reconstruction quality. Each point renders…](assets/auto_pdf_91b8b066_fig6.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照

构建可交互的具身智能与空间视频世界模型，长期困于两条技术路线的各自短板。第一类是端到端隐式视频世界模型，这类模型把三维空间布局、物理运动规律与表面纹理外观全部耦合在神经网络的隐空间潜变量中。一旦进入推理阶段，开发者无法直接修改重力加速度或摩擦系数等显式物理参数，且在长镜头推演中极易出现物体漂移、结构坍塌或违背常识的几何形变。第二类是传统的 Real-to-Sim（实景到仿真重建，指把真实世界拍摄画面还原为可在物理引擎里运行的虚拟三维场景）流水线，虽然引入了显式物理引擎以保证运动合规，却高度依赖人工建模或高精材质扫描资产，否则渲染出的画面与真实世界存在显著域差。

Mundo 提出的解题机制在于引入两层显式窄接口，将原本高度耦合的黑盒视频生成拆分为三个可独立升级的专用模块，并借由上游基础模型能力迭代直接拉升下游生成质量。从核心工程基线对照看，这套解耦架构已跑通定量验证：在 3D 代理重建基准 CA-1M（10/10 场景）上，Mundo 取得 F1@25 51.3±0.6，明显超越原生 3D 检测器 Boxer 的 41.0；即便脱离真值深度、改用 Pi3X 纯 RGB 估计深度，仍维持 49.8±0.1。在相机控制视频生成任务上，ScanNet++（10 场景 9 视角）达到 PSNR 15.91 / FID 63.3，Tanks & Temples（10 场景 8 视角）达到 PSNR 15.41 / FID 54.0。在 20/20 自定义物理交互视频场景中，其轨迹交并比（IoU）达 0.83、位移误差 12.7 像素，领先 Wan2.2-Fun A14B 的 0.78 与 Code Video Model 的 0.57。同时，当上游空间推理代理从 GPT-5.6 Sol 升级为 GPT-6 Astra 时，下游外观渲染的 PSNR 直接从 14.70 dB 跃升至 16.65 dB，印证了模块化接口带来的跨代升级红利。

## 两层显式接口与三段式系统流水线

为了在不牺牲视觉真实感的前提下实现物理可编辑性，Mundo 在推理期将四个专用组件编排为三段式流水线，中间严格通过「可执行 JSON 场景程序」与「语义类别代理帧」两层显式接口传递信息。

第一段是代理式三维重建（Agentic Proxy World Reconstruction）。系统默认采用 GPT-6 Astra 配合 Codex Harness（代码仓同步支持 Claude Code）作为编排核心，按三步完成场景几何抽象：步骤（a）Proposals（候选生成），代理先列出画面中的语义类别并标定地面像素，调用 3D 检测器 Boxer（一种从图像预测三维定向边界框的检测模型）生成初始物体框，再由 Pi3X（用于从普通彩色图像估计相机位姿与稠密深度的视觉几何模型）或真值传感器获取相机与深度信息；步骤（b）Composition（场景组合与纠偏），代理结合全局俯视图（BEV，Bird's Eye View，将多视角三维点云投影至顶视平面的全局布局图）与多视角图像，自主决定保留、合并重复框或剔除误检框，对 Boxer 漏检的物体调用 SAM 3（Segment Anything Model 3，新一代通用图像分割掩码模型）提取掩码并反投影 3D 点补齐边界框，同时拟合地面、墙面与天花板平面；步骤（c）Render-and-Compare 精修，将代理几何叠加渲染回输入视角，代理调用软 L1 最小二乘求解器按可见边缘微调物体位姿、尺寸与偏航角（拟合结果仅在其余验证视角误差增幅不超过 0.5 像素时接受），并由独立上下文的 Reviewer 代理审查全部视角覆盖图（单轮上限 30 次工具调用或 300 秒，总上限 64 次调用）。

第二段是代码驱动物理仿真（Code-Driven Physical Simulation）。重建结果被固化为人类可读的 JSON 场景程序，完整记录每个物体的类别、定向框、质量、摩擦系数、恢复系数，以及按时间轴编排的动力学事件（如初速度、外力或重力切换事件，例如在 0.3s 切至月球重力、2.0s 切回 -9.81 m/s^2）。若仅执行相机漫游，系统保持静止边界框即可；一旦涉及物理接触与碰撞，对应物体会升级为基元组合、SAM 3D 资产或机器人 URDF（Unified Robot Description Format，描述机器人连杆、关节与碰撞体的标准模型文件，支持 Unitree G1 人形机器人、四足机器人与机械臂），随后编译为 MuJoCo（Multi-Joint dynamics with Contact，机器人领域广泛使用的显式多关节刚体物理仿真引擎）刚体模型以计算精确物理轨迹。

第三段是代理帧条件视频渲染（Proxy-Conditioned Video Rendering）。系统将 MuJoCo 逐帧输出的物理状态，按 Table 6 定义的 16 种固定类别调色板（不渲染光照与实例区分，如 ground 为 `#707070`、wall 为 `#A9B6C6`、human 为 `#F39442`）光栅化为平涂语义代理视频。渲染器冻结 MiniMax H3 Ref2VA（支持参考视角输入的视频生成主干模型）基础权重，在全部 Transformer 块的注意力与 MLP 层训练 rank-128 LoRA（低秩适配微调层，冻结主干参数、仅训练少量旁路矩阵以注入新条件控制能力）。该训练动用 56 张 NVIDIA A100 执行 4 路张量并行、4 步梯度累积（有效 batch 56、AdamW lr=5e-5），采用流匹配（Flow Matching）目标训练 3,000 步；训练集包含约 40K 组「真视频 + 代理视频 + 最多 12 个上下文视角 + Qwen3-VL-8B 文本描述」，混合 ARKitScenes、ADT、Argoverse、HOT3D、DexYCB、Objectron、GTA V 与 ProcTHOR 八大来源（124 帧、640x480）。推理阶段采用 32 步去噪且无 CFG（Classifier-Free Guidance，无分类器引导），在 8 张 A100 上生成 124 帧约需 2 分钟；长镜头通过重叠 34 帧、每次推进 90 帧的滑动窗口拼接，官方演示最长覆盖 1,114 帧街道与 574 帧跨室内外长镜头。

## 定量基准与消融实验实测

论文在三维重建、相机控制视频与物理交互视频三大维度上给出了五组核心基准对照，清晰拆解了各模块的实际增益来源与敏感度：

| 评测任务与数据集 | 关键对比基线 | Mundo 实测结果 | 本工作台口径解读 |
| --- | --- | --- | --- |
| 3D 代理重建 CA-1M（10 场景，GT 深度） | Boxer F1@25 41.0 / F1@50 21.2；CuTR 32.3 / 19.1；SpatialLM 7.1 / 2.9 | F1@25 51.3±0.6 / F1@50 27.1±0.7；改用 Pi3X 估计深度为 49.8±0.1 / 23.9±0.6 | 增益主要来自 Composition 去重补漏（+6.4 F1，43.6 升至 50.0），代理精修再提 1.3；用 GPT-5.6 Sol 跌回 43.5，Claude Opus 5.5 达 50.5 |
| 3D 代理重建 ADT（6 序列） | Boxer F1@25 35.5 / F1@50 19.7 | F1@25 39.3±0.6 / F1@50 20.9±0.8 | 领先幅度收窄至 +3.8 / +1.2，显示复杂长序列下代理纠偏边际下降 |
| 相机控制视频 ScanNet++（10 场景，9 视角，512x384） | SEVA PSNR 15.15 / FID 72.8；FrameCrafter 14.35 / 82.4；Code Video Model 9.74 / 108.4 | PSNR 15.91 / SSIM 0.622 / LPIPS 0.404 / FID 63.3 | 同样喂给冻结 MiniMax H3 的 Code Video Model 完全漂移，说明 LoRA 对齐像素级代理帧的微调是决定条件生效的关键 |
| 相机控制视频 Tanks & Temples（10 场景，8 视角） | FrameCrafter PSNR 14.91 / FID 57.8；Gen3C 14.51 / 89.4；SEVA 13.94 / 58.3 | PSNR 15.41 / SSIM 0.384 / LPIPS 0.451 / FID 54.0 | 消融（Table 5）证实去掉代理视频 PSNR 暴跌至 11.64（FID 恶化至 101.1）；1 视角、3 视角、8 视角 PSNR 线性升至 13.06、13.89、15.41 |
| 物理交互视频（20 场景，512x384） | Wan2.2-Fun A14B（sim. depth）IoU 0.78 / Err 19.3 px / Phys 0.66；Code Video Model 0.57 / 31.0 px；PhysGen3D 0.32 / 82.9 px；MiniMax H3 0.29 / 93.9 px | Trajectory IoU 0.83 / Err 12.7 px；Qwen3-VL-32B 评分 Phys 0.75 / Photo 0.91 / Sem 0.81 | 文本直接生视频（H3/Wan2.2）在物理轨迹上完全失效（IoU<0.3）；但即便由同源 MuJoCo 驱动，除 Mundo 外基线仍普遍出现重影或物体多余部件幻觉 |

消融实验揭示了三项关键机制结论。首先，三维重建环节的提升主要由 Composition 阶段的跨视角去重与 SAM 3 补漏贡献（带来 +6.4 F1），后端代理精修贡献相对有限（+1.3），且对基座大模型能力高度敏感：换用 GPT-5.6 Sol 时得分跌回 43.5，改用 Claude Opus 5.5 则达到 50.5。其次，代理帧条件与 LoRA 像素级对齐缺一不可：Table 5 消融显示移除代理视频后 Tanks & Temples 的 PSNR 从 15.41 跌至 11.64、FID 从 54.0 恶化至 101.1；而输入上下文视角数从 1 视角、3 视角增至 8 视角，PSNR 依次线性爬升至 13.06、13.89、15.41。最后，在物理交互场景中，纯文本直接驱动视频模型（MiniMax H3 或 Wan2.2）在物理轨迹一致性上几乎失效（IoU 低于 0.3），显式物理引擎与语义代理帧联合约束显著压低了重影与部件幻觉。

## 工程边界与可复现条件

尽管开源代码与权重降低了学术复现门槛，对照论文 Appendix G 披露的物理边界与系统开销，将 Mundo 直接等同于可支撑酒店洗衣或工业灵巧装配的在线世界模型存在明显越界。具体制约体现在四个维度：第一，评测闭环缺失，20 个物理交互场景全部采用 SAM 2 视频跟踪与 Qwen3-VL-32B 视觉语言模型打分评判，0/20 场景接入了实体机器人真机闭环成功率定量对比；第二，物理建模局限于刚体假设，MuJoCo 管线当前无法仿真布料折叠、柔性衣物形变或流体交互，而这恰恰是酒店洗衣等商用宣传场景的核心物理难点；第三，物理参数缺乏视觉反演，质量、摩擦系数与恢复系数由 VLM 代理先验预设，尚未从观测视频中自动反演标定；第四，系统无长时记忆机制，且推理耗时高昂——单场景重建需要数十分钟，8 张 A100 渲染 124 帧（640x480）约需 2 分钟，距离交互级实时帧率仍有数量级差距。此外，开源仓的完整运行高度依赖外部组件栈（MiniMax H3 Ref2VA、Pi3X、SAM 3、Boxer 及 Codex CLI / Claude Code），部署链路较长。

## 交叉核查与口径边界

本工作台核查确认，Mundo 论文（arXiv:2611.37932）由 NTU S-Lab（含 Xingang Pan、Chen Change Loy）、帝国理工（Shangchen Zhou）、牛津大学（Yushi Lan）及大晓机器人 7 位研究员（含 Xiaogang Wang）联合署名，代码与权重已按 Apache-2.0 协议在 GitHub（Luo-Yihang/Mundo，426 Stars）发布；文中 5 项定量基准与 Appendix G 局限均严格取自论文实测口径，且 20 场景物理交互评测未包含真机执行数据。本工作台推断，结合大晓机器人所处的商用融资窗口，现阶段宜将 Mundo 定位为离线 Real-to-Sim 合成数据引擎与跨构型预演沙盒，在柔性体仿真、物理参数反演与延迟蒸馏落地前对其在线泛化宜保持审慎。

---

## 原文摘录与一手信源存证

> Abstract:World models simulate how environments evolve under actions and physical conditions.
> — 原文摘录，文字段落 1；证据 `digest-material-91b8b066603e16d9d8756f968757465bcbc0e072a25a6b81ebe269ee144f7bc5-excerpt-1@1`

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.
> — 原文摘录，文字段落 2；证据 `digest-material-91b8b066603e16d9d8756f968757465bcbc0e072a25a6b81ebe269ee144f7bc5-excerpt-2@1`

> Both individuals and organizations that work with arXivLabs have embraced and accepted our values of openness, community, excellence, and user data privacy.
> — 原文摘录，文字段落 3；证据 `digest-material-91b8b066603e16d9d8756f968757465bcbc0e072a25a6b81ebe269ee144f7bc5-excerpt-3@1`

一手材料：

- Mundo: Towards Customizable World Models (Full Paper HTML) · MMLab@NTU（S-Lab） & 大晓机器人（ACE Robotics） · [原站](https://arxiv.org/html/2611.37932v1) · [主体档案：大晓机器人（ACE Robotics）](../entities/companies/%E5%A4%A7%E6%99%93%E6%9C%BA%E5%99%A8%E4%BA%BA%EF%BC%88ACE%20Robotics%EF%BC%89.md) / [主体档案：MMLab@NTU（S-Lab）](../entities/labs/MMLab%40NTU%EF%BC%88S-Lab%EF%BC%89.md) · [本地原件](../../../raw/d3c98fb700a9089c468af3a01d22d7a33af44e7abb6998afd3ac28b163bd30aa)
  材料版本 `digest-material-d3c98fb700a9089c468af3a01d22d7a33af44e7abb6998afd3ac28b163bd30aa@1`；获取方式 `http_full_text`。
  > World models simulate how environments evolve under actions and physical conditions. — 原文提取
  > Existing video models capture rich appearance and motion priors, but implicit scene states limit direct control over the objects and physical properties that determine an interaction. — 原文提取
- Luo-Yihang/Mundo Official GitHub Repository · Yihang Luo · [原站](https://github.com/Luo-Yihang/Mundo) · [主体档案：Yihang Luo](../entities/people/Yihang%20Luo.md) · [本地原件](../../../raw/348914a3ac062d477cdca28710d49a4d907aae6de8a1eaa2e62318d49d0189c3)
  材料版本 `digest-material-348914a3ac062d477cdca28710d49a4d907aae6de8a1eaa2e62318d49d0189c3@1`；获取方式 `http_full_text`。
  > Mundo turns context views of a scene into an editable, executable proxy world, and renders what happens in it as video. — 原文提取
  > \[2026/11/30\] Our inference code and weights are released! — 原文提取

归属与范围：已抓取 arXiv:2611.37932v1 HTML 全文（92,833 字符）及官方开源仓库 github.com/Luo-Yihang/Mundo（426 Stars，Apache-2.0，2026-11-30 释出推理代码与权重）。Mundo 通过 Pi3X 深度估计与 Boxer / SAM 3 候选框提取，由 GPT-6 Astra 视觉语言代理经 Render-and-Compare 数值拟合（容差 \<=0.5 像素）生成可执行 JSON 场景程序，经 MuJoCo 计算刚体动力学并光栅化为语义类别代理帧，最终以 56 张 A100 训练 3K 步的 MiniMax H3 Ref2VA rank-128 LoRA 渲染 640x480 视频。在 CA-1M（10 场景）三维框 F1@25 达 51.3±0.6（超越 Boxer 41.0）、ScanNet++/T&T 相机控制 PSNR 达 15.91/15.41、20 个物理交互场景轨迹 IoU 达 0.83；但 Appendix G 明确披露当前仅支持刚体、物理参数由代理假设、无长时记忆且重建与渲染需数十分钟级与 8 卡 A100 约 2 分钟/124 帧，尚不具备实时闭环控制与柔性/精细灵巧操作保真度。

来源缺口：

- `not_disclosed`：论文 Appendix G 显式披露四项工程边界：当前仅将物体建模为刚体（无法精确模拟布料、流体等柔性形变体）；质量、摩擦系数与恢复系数等物理参数无法从静态上下文视角观测，由 VLM 代理预设（未从真实观测反演）；物理交互评测仅含 20 个自定义场景（由 SAM 2 跟踪与 Qwen3-VL-32B 打分，未给出真实机械臂/人形机器人闭环操控成功率定量对照）；无长时记忆，长程遮挡后易出现外观漂移。 [线索](https://arxiv.org/html/2611.37932v1)
- `not_disclosed`：算力与延迟门槛制约实时闭环：论文未公开单个场景 64 次工具调用下的 GPT-6 Astra / Codex API Token 成本；且正文披露单场景代理重建耗时「数十分钟」，8 张 NVIDIA A100 上渲染 124 帧（640x480）约需 2 分钟，尚未测试实时蒸馏版本（如 StreamRender-H3）。 [线索](https://arxiv.org/html/2611.37932v1)

[返回赛道总览](../赛道总览.md#digest-91b8b066603e16d9) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
