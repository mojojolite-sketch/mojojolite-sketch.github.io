# Yihang Luo

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：南洋理工大学 S-Lab 博士生/研究员。
- 关联账号与官方入口：
  - arXiv Author Index（Yihang Luo）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Luo%2C+Yihang) · 登记对象 `digest-publisher-c5a6989353a0a579c22fc3ee` — 南洋理工大学 S-Lab 博士生/研究员。

<!-- curated-profile:begin -->
## 背景与核心定位
- 机构归属：南洋理工大学（NTU）计算机与数据科学学院 [MMLab@NTU（S-Lab）](../labs/MMLab%40NTU%EF%BC%88S-Lab%EF%BC%89.md) 研究成员（导师团队含 Xingang Pan、Chen Change Loy）。
- 代表成果：2026 年 10–11 月作为第一作者联合 S-Lab、帝国理工、牛津及 [大晓机器人（ACE Robotics）](../companies/%E5%A4%A7%E6%99%93%E6%9C%BA%E5%99%A8%E4%BA%BA%EF%BC%88ACE%20Robotics%EF%BC%89.md) 推出可定制世界模型 Mundo（arXiv:2611.37932），主导构建智能体三维代理重建、MuJoCo 代码物理仿真与 MiniMax H3 代理帧渲染全链路并维护官方开源仓库（github.com/Luo-Yihang/Mundo，Apache-2.0）。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [MMLab@NTU（S-Lab）](../labs/MMLab%40NTU%EF%BC%88S-Lab%EF%BC%89.md) · 任职 / 隶属 · First Author (Mundo)（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Mundo: Towards Customizable World Models](../../blogs/Mundo_%20Towards%20Customizable%20World%20Models.md)

2026-11-27 · 来源：arXiv:2611.37932 · NTU S-Lab & ACE Robotics (Mundo) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Mundo_%20Towards%20Customizable%20World%20Models.md) · [微信原件](../../../../raw/91b8b066603e16d9d8756f968757465bcbc0e072a25a6b81ebe269ee144f7bc5) · 固定版本 `digest-material-91b8b066603e16d9d8756f968757465bcbc0e072a25a6b81ebe269ee144f7bc5@1`

> Abstract:World models simulate how environments evolve under actions and physical conditions.

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.

关联一手材料：

- Luo-Yihang/Mundo Official GitHub Repository（Yihang Luo）· [原站](https://github.com/Luo-Yihang/Mundo) · [本地原件](../../../../raw/348914a3ac062d477cdca28710d49a4d907aae6de8a1eaa2e62318d49d0189c3) · 版本 `digest-material-348914a3ac062d477cdca28710d49a4d907aae6de8a1eaa2e62318d49d0189c3@1`
  > Mundo turns context views of a scene into an editable, executable proxy world, and renders what happens in it as video. — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：论文 Appendix G 显式披露四项工程边界：当前仅将物体建模为刚体（无法精确模拟布料、流体等柔性形变体）；质量、摩擦系数与恢复系数等物理参数无法从静态上下文视角观测，由 VLM 代理预设（未从真实观测反演）；物理交互评测仅含 20 个自定义场景（由 SAM 2 跟踪与 Qwen3-VL-32B 打分，未给出真实机械臂/人形机器人闭环操控成功率定量对照）；无长时记忆，长程遮挡后易出现外观漂移。 [线索](https://arxiv.org/html/2611.37932v1)（关联：[《Mundo: Towards Customizable World Models》](../../blogs/Mundo_%20Towards%20Customizable%20World%20Models.md)）
- `not_disclosed`：算力与延迟门槛制约实时闭环：论文未公开单个场景 64 次工具调用下的 GPT-6 Astra / Codex API Token 成本；且正文披露单场景代理重建耗时「数十分钟」，8 张 NVIDIA A100 上渲染 124 帧（640x480）约需 2 分钟，尚未测试实时蒸馏版本（如 StreamRender-H3）。 [线索](https://arxiv.org/html/2611.37932v1)（关联：[《Mundo: Towards Customizable World Models》](../../blogs/Mundo_%20Towards%20Customizable%20World%20Models.md)）

- [《Mundo: Towards Customizable World Models》](../../blogs/Mundo_%20Towards%20Customizable%20World%20Models.md)：已抓取 arXiv:2611.37932v1 HTML 全文（92,833 字符）及官方开源仓库 github.com/Luo-Yihang/Mundo（426 Stars，Apache-2.0，2026-11-30 释出推理代码与权重）。Mundo 通过 Pi3X 深度估计与 Boxer / SAM 3 候选框提取，由 GPT-6 Astra 视觉语言代理经 Render-and-Compare 数值拟合（容差 \<=0.5 像素）生成可执行 JSON 场景程序，经 MuJoCo 计算刚体动力学并光栅化为语义类别代理帧，最终以 56 张 A100 训练 3K 步的 MiniMax H3 Ref2VA rank-128 LoRA 渲染 640x480 视频。在 CA-1M（10 场景）三维框 F1@25 达 51.3±0.6（超越 Boxer 41.0）、ScanNet++/T&T 相机控制 PSNR 达 15.91/15.41、20 个物理交互场景轨迹 IoU 达 0.83；但 Appendix G 明确披露当前仅支持刚体、物理参数由代理假设、无长时记忆且重建与渲染需数十分钟级与 8 卡 A100 约 2 分钟/124 帧，尚不具备实时闭环控制与柔性/精细灵巧操作保真度。
