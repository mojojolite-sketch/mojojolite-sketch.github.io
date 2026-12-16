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
- 观点：本工作台推断，Mundo 在技术路线上的核心贡献是验证了「用可读 JSON 场景程序 + 语义代理帧作为窄接口，把 VLM 空间推理、MuJoCo 显式物理与视频扩散外观渲染解耦」的可行性（且证明上游 Agent 从 GPT-5.6 Sol 升级到 GPT-6 Astra 能直接带动下游渲染 PSNR 从 14.70 dB 升至 16.65 dB）；
- 续前：但将其直接等同于可支撑酒店洗衣或工业灵巧装配的在线世界模型存在显著越界——在解决「刚体假设外延至柔性体/可形变物体」、「物理参数从视频反演（替代 VLM 猜值）」以及「分钟级渲染延迟蒸馏至交互级帧率」之前，Mundo 的真实工程定位是高保真离线 Real-to-Sim 合成数据引擎与跨构型（人形/四足/机械臂）预演沙盒。
- 定义：Mundo 是由南洋理工大学 [MMLab@NTU（S-Lab）](../entities/labs/MMLab%40NTU%EF%BC%88S-Lab%EF%BC%89.md) 与。
- 续前：[大晓机器人（ACE Robotics）](../entities/companies/%E5%A4%A7%E6%99%93%E6%9C%BA%E5%99%A8%E4%BA%BA%EF%BC%88ACE%20Robotics%EF%BC%89.md) 等机构联合推出的可定制世界模型（arXiv:2611.37932，Apache-2.0 开源）。
- 续前：通过「可执行 JSON 场景程序 + 语义类别代理帧」两层显式接口，将隐式视频世界模型拆解为「VLM 智能体重建 3D 代理 → MuJoCo 计算刚体物理状态 → 微调视频扩散模型结合参考视角渲染外观」，实现物理参数可控且保持场景外观一致的视频与仿真生成。
- 背景与归属：论文共 15 位作者，第一作者 [Yihang Luo](../entities/people/Yihang%20Luo.md) 领衔 NTU S-Lab 团队（含 [Xingang Pan](../entities/people/Xingang%20Pan.md)、[Chen Change Loy](../entities/people/Chen%20Change%20Loy.md)）。
- 续前：联合帝国理工（Shangchen Zhou）、牛津大学（Yushi Lan）及大晓机器人 7 位研究员（含董事长王晓刚（Xiaogang Wang））。
- 续前：项目于 2026-10-23 发布项目页与 Hugging Face 技术博客，2026-11-30 在 GitHub（Luo-Yihang/Mundo，426 Stars）开源推理代码与权重（依赖 [MiniMax](../entities/companies/MiniMax.md) H3 Ref2VA、Pi3X、SAM 3、Boxer 及 Codex CLI / Claude Code）。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1. MUNDO is a customizable world model that turns context views of a scene int…](assets/auto_pdf_91b8b066_fig1.webp)
![原论文 p.3 · Figure 2. MUNDO reconstructs a place as a proxy world, simulates it, and renders the…](assets/auto_pdf_91b8b066_fig2.webp)
![原论文 p.5 · Figure 3. Qualitative comparison of camera-controlled video generation. Each row show…](assets/auto_pdf_91b8b066_fig3.webp)
![原论文 p.7 · Figure 4. Qualitative comparison of physics-grounded video generation. The first colu…](assets/auto_pdf_91b8b066_fig4.webp)
![原论文 p.8 · Figure 5. Qualitative ablations of rendering. The proxy video anchors the rendered vi…](assets/auto_pdf_91b8b066_fig5.webp)
![原论文 p.8 · Figure 6. Rendering quality improves with reconstruction quality. Each point renders…](assets/auto_pdf_91b8b066_fig6.webp)
<!-- primary-visual-gallery:end -->

### 背景归属与利益披露

- 场景与利益披露：大晓机器人正处于商用闭环验证与融资推广窗口。

且在其酒店洗衣宣传方案（关联《[大晓机器人酒店洗衣双脑协同方案](../blogs/%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A5%E7%AE%A1%E9%85%92%E5%BA%97%E6%B4%97%E8%A1%A3%EF%BC%81%E5%8F%8C%E8%84%91%E5%8D%8F%E5%90%8C%2BRSI%EF%BC%8C%E9%A1%B6%E7%BA%A7Astra%E9%A9%BE%E9%A9%B6%E5%91%98%E6%9D%A5%E4%BA%86.md)》）中以 Mundo 作稀疏照片冷启动底座；本工作台对照论文正文 5 张定量表及 Appendix G 原文局限性，严格区分已验证的离线刚体渲染指标与真实机器人部署能力。

### 关键实证与边界

- 关键实证结果（覆盖 5/5 论文定量主表与消融表）：3D 代理重建在 CA-1M（10/10 场景）达 F1@25 51.3±0.6（超越 Boxer 41.0），改用 Pi3X 纯 RGB 估计深度仍达 49.8±0.1；
- 续前：相机控制视频生成在 ScanNet++（10 场景 9 视角）达 PSNR 15.91 / FID 63.3、在 Tanks & Temples（10 场景 8 视角）达 PSNR 15.41 / FID 54.0；物理交互视频在 20/20 自定义场景达轨迹 IoU 0.83（位移误差 12.7 像素，高于 Wan2.2-Fun A14B 的 0.78 与 Code Video Model 的 0.57）。
- 实验条件与物理边界（Appendix G）：（1）20 个交互场景均由 SAM 2 跟踪与 Qwen3-VL-32B 评判（0/20 场景接入实体机器人真机闭环成功率定量对比）；（2）仅支持刚体仿真，无法建模布料、流体等柔性形变体；（3）质量、摩擦系数与恢复系数由 VLM 代理预设（未从观测视频反演）；（4）无长时记忆机制，且单场景重建需数十分钟、8 张 A100 渲染 124 帧（640x480）约需 2 分钟。

### 一、两层显式接口与三段式系统流水线

传统视频世界模型把空间布局、物理参数与纹理外观耦合在隐空间潜变量中，无法直接改重力或摩擦系数，且长镜头易发生物体形变；传统 Real-to-Sim 虽有物理引擎但需高精材质资产才不失真。Mundo 在推理期组合四个专用组件：

- 代理式三维重建（Agentic Proxy World Reconstruction）：默认采用 GPT-6 Astra 配合 Codex Harness（代码仓亦支持 Claude Code）。
- 续前：流程分三步：（a）Proposals：先由代理列出语义类别并标定地面像素，调用 3D 检测器 Boxer 生成初始框，再用 Pi3X（或真值）获取相机与稠密深度；（b）Composition：代理结合全局俯视图（BEV）与多视角，决定保留、合并重复框或剔除误检框，对 Boxer 漏检物体用 SAM 3 掩码反投影 3D 点补齐边界框，并拟合地面、墙面与天花板平面；
- 续前：（c）Render-and-Compare 精修：将代理叠加渲染至输入视角，代理调用工具调用软 L1 最小二乘求解器按可见边缘拟合位姿/尺寸/偏航角（拟合仅在其余验证视角误差增幅不超过 0.5 像素时接受），并由独立上下文的 Reviewer 代理审查全部视角覆盖图（单轮上限 30 次工具调用/300 秒，总上限 64 次调用）。
- 代码驱动物理仿真（Code-Driven Physical Simulation）：场景保存为可读 JSON 场景程序（记录类别、定向框、质量、摩擦、恢复系数与时间轴事件如初速度、外力或重力事件，例如 0.3s 切至月球重力、2.0s 切回 -9.81 m/s^2）。
- 续前：仅相机漫游时保持静止框即可；发生物理接触的物体则升级为基元组合、SAM 3D 资产或机器人 URDF（如 Unitree G1 / 四足 / 机械臂），编译为 MuJoCo 刚体模型计算物理轨迹。
- 代理帧条件视频渲染（Proxy-Conditioned Video Rendering）：将 MuJoCo 状态按 16 种固定类别调色板（Table 6，不渲染光照与实例区分，如 ground `#707070`、wall `#A9B6C6`、human `#F39442`）光栅化为平涂代理视频。
- 续前：渲染器冻结 MiniMax H3 Ref2VA 主干，在全部 Transformer 块的注意力与 MLP 层训练 rank-128 LoRA（56 张 NVIDIA A100 4 路张量并行、4 步梯度累积、有效 batch 56、AdamW lr=5e-5、流匹配目标训练 3,000 步）。
- 续前：训练集含约 40K 组「真视频 + 代理视频 + 最多 12 个上下文视角 + Qwen3-VL-8B 文本描述」，混合 ARKitScenes、ADT、Argoverse、HOT3D、DexYCB、Objectron、GTA V 与 ProcTHOR 八大来源（124 帧、640x480）。
- 续前：推理阶段 32 步去噪无 CFG，8 张 A100 上生成 124 帧约需 2 分钟；长镜头采用重叠 34 帧、每次推进 90 帧的滑动窗口拼接（演示最长 1,114 帧街道与 574 帧跨室内外长镜头）。

### 二、定量基准、消融实验与关键瓶颈（本工作台核查）

本工作台核对论文 Tables 1–5 及 Table 7 全部实验数据：

| 评测任务与数据集 | 关键对比基线 | Mundo 实测结果 | 本工作台口径解读 |
| --- | --- | --- | --- |
| 3D 代理重建 CA-1M（10 场景，GT 深度） | Boxer F1@25 41.0 / F1@50 21.2；CuTR 32.3 / 19.1；SpatialLM 7.1 / 2.9 | F1@25 51.3±0.6 / F1@50 27.1±0.7；改用 Pi3X 估计深度为 49.8±0.1 / 23.9±0.6 | 增益主要来自 Composition 去重补漏（+6.4 F1，43.6→50.0），代理精修再提 1.3；用 GPT-5.6 Sol 会跌回 43.5，Claude Opus 5.5 达 50.5 |
| 3D 代理重建 ADT（6 序列） | Boxer F1@25 35.5 / F1@50 19.7 | F1@25 39.3±0.6 / F1@50 20.9±0.8 | 领先幅度收窄至 +3.8 / +1.2，显示复杂长序列下代理纠偏边际下降 |
| 相机控制视频 ScanNet++（10 场景，9 视角，512x384） | SEVA PSNR 15.15 / FID 72.8；FrameCrafter 14.35 / 82.4；Code Video Model 9.74 / 108.4 | PSNR 15.91 / SSIM 0.622 / LPIPS 0.404 / FID 63.3 | 同样喂给冻结 MiniMax H3 的 Code Video Model 完全漂移，说明 LoRA 对齐像素级代理帧的微调是决定条件生效的关键 |
| 相机控制视频 Tanks & Temples（10 场景，8 视角） | FrameCrafter PSNR 14.91 / FID 57.8；Gen3C 14.51 / 89.4；SEVA 13.94 / 58.3 | PSNR 15.41 / SSIM 0.384 / LPIPS 0.451 / FID 54.0 | 消融（Table 5）证实去掉代理视频 PSNR 暴跌至 11.64（FID 恶化至 101.1）；1 视角→3 视角→8 视角 PSNR 线性升至 13.06，进而13.89，进而15.41 |
| 物理交互视频（20 场景，512x384） | Wan2.2-Fun A14B（sim. depth）IoU 0.78 / Err 19.3 px / Phys 0.66；Code Video Model 0.57 / 31.0 px；PhysGen3D 0.32 / 82.9 px；MiniMax H3 0.29 / 93.9 px | Trajectory IoU 0.83 / Err 12.7 px；Qwen3-VL-32B 评分 Phys 0.75 / Photo 0.91 / Sem 0.81 | 文本直接生视频（H3/Wan2.2）在物理轨迹上完全失效（IoU<0.3）；但即便由同源 MuJoCo 驱动，除 Mundo 外基线仍普遍出现重影或物体多余部件幻觉 |

对照 Appendix G 与《[大晓机器人酒店洗衣双脑协同方案](../blogs/%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A5%E7%AE%A1%E9%85%92%E5%BA%97%E6%B4%97%E8%A1%A3%EF%BC%81%E5%8F%8C%E8%84%91%E5%8D%8F%E5%90%8C%2BRSI%EF%BC%8C%E9%A1%B6%E7%BA%A7Astra%E9%A9%BE%E9%A9%B6%E5%91%98%E6%9D%A5%E4%BA%86.md)》可知，当前版本存在三道硬约束：（1）物理建模止步于刚体（Appendix G 明确承认布料与流体尚难建模，无法直接支撑柔性衣物展开/折叠高保真仿真）；（2）小物体重建易留浮点且渲染器在灵巧手精细操作时易幻觉；（3）上游 GPT-6 Astra 重建耗时数十分钟且 8 卡 A100 渲染耗时 2 分钟，仅适合离线仿真资产合成、多具身策略对比与 4D 稠密轨迹数据生成（Fig. 15/17），无法直接用于在线真机高频闭环规划。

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
