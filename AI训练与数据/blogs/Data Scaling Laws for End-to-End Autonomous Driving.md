---
title: "Data Scaling Laws for End-to-End Autonomous Driving"
type: blog_digest
sector: "AI训练与数据"
source: "NVIDIA Research"
published_at: "2026-11-06"
raw_sha256: "ef6619f9c44c5405904d9ced6513f3a7732679ac96fefad6dad06197e3a26a34"
material_version: "digest-material-ef6619f9c44c5405904d9ced6513f3a7732679ac96fefad6dad06197e3a26a34@1"
origin_url: "https://research.nvidia.com/publication/2025-06_data-scaling-laws-end-end-autonomous-driving"
trigger_source: "NVIDIA"
trigger_url: "https://research.nvidia.com/publication/2025-06_data-scaling-laws-end-end-autonomous-driving"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "架构、表征与缩放定律"
topic_confidence: 0.8121
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "official_blog"
stack_claims: [{"layer_id": "evaluation_contamination", "pattern_id": "contamination_generalization_audit", "system": "H3 地理围栏切分与开环标度律审计框架", "entity": "NVIDIA Research", "mechanism": "构建驾驶会话与 H3 网格无向图并按连通分量互斥切分训练、验证与测试集（96%/2%/2%），同时按统一 ODD 分布测试 16h 至 8192h 数据的 M2/M3 幂律外推偏差。", "metric_or_tradeoff": "杜绝空间数据泄漏；但 16–2048h 拟合的 M2 外推至 8192h 仍显乐观（预测仅需 4793h），且 8192h 后再降 5% FDE 需额外 273000h 数据。", "source_url": "https://arxiv.org/abs/2504.04338"}, {"layer_id": "rl_environment_loop", "pattern_id": "interactive_sim_gym", "system": "NVIDIA DRIVE Sim 闭环物理仿真评测", "entity": "NVIDIA", "mechanism": "将纯开环模仿学习训练的 ResNet-18/50 端到端模型接入 NVIDIA DRIVE Sim，经规则控制器把 3 秒预测轨迹转为车辆控制量并在高速车道保持场景测算 MDBF。", "metric_or_tradeoff": "开环 FDE 持续下降至 8192h，但闭环 MDBF 在 256h 后即停滞于约 1 km 平台期；图像增强及扩大规划头至 1024 维均未破除该瓶颈。", "source_url": "https://arxiv.org/abs/2504.04338"}]
---

<a id="digest-ef6619f9c44c5405"></a>
# Data Scaling Laws for End-to-End Autonomous Driving

2026-11-06 · NVIDIA Research · 有来源缺口

[本地原件归档](../../../raw/ef6619f9c44c5405904d9ced6513f3a7732679ac96fefad6dad06197e3a26a34) · 固定材料版本 `digest-material-ef6619f9c44c5405904d9ced6513f3a7732679ac96fefad6dad06197e3a26a34@1` · [一手原站](https://research.nvidia.com/publication/2025-06_data-scaling-laws-end-end-autonomous-driving)

## 观点
- 观点：本工作台核查确认，该论文通过工业级 8,192 小时实测首次量化了纯模仿学习端到端自动驾驶的双重边界——一方面，开环预测精度严格遵循幂律缩放，但突破 8,192 小时后每提升 5% FDE 需额外付出约 273,000 小时数据的指数级成本，必须配合模型容量扩展（如 ResNet-50 节省 63% 数据）与高价值复杂动作（变道/转弯）的定向采集；
- 续前：另一方面，开环指标持续下降无法直接换取闭环安全里程提升（DRIVE Sim 闭环 MDBF 在 256 小时后停滞于 1 公里），单纯堆砌静态开环数据存在闭环能力上限，端到端自动驾驶的下一阶段突破取决于引入闭环交互训练、世界模型仿真纠偏与恢复轨迹生成（如 DAgger 或闭环 RL）。
- 定义：由 NVIDIA Research 联合高校研究者提出的工业级端到端模仿学习标度律实证基准（End-to-End Autonomous Driving Data Scaling Laws）。
- 续前：该方法采用极简单帧三相机 ResNet（18/50）加交叉注意力轨迹回归头直接输出未来 3 秒自车路径，通过基于 H3 空间网格连通分量的地理围栏互斥切分，在 16 小时至 8,192 小时驾驶数据集上量化开环预测误差的幂律收敛特性与闭环仿真瓶颈。
- 背景与归属：一手来源为 NVIDIA Research；口径、样本与利益相关方披露见正文核查。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1. Scaling laws across different action types (lane keeping, lane change and t…](assets/auto_pdf_ef6619f9_fig1.webp)
![原论文 p.3 · Figure 2. Randomly selected example images from the front cam- era with ground truth…](assets/auto_pdf_ef6619f9_fig2.webp)
![原论文 p.5 · Figure 3. Comparison of learning rate schedules: Relationship between the total compu…](assets/auto_pdf_ef6619f9_fig3.webp)
![原论文 p.5 · Figure 4. The scaling law estimators considered in this work, showing how specific pa…](assets/auto_pdf_ef6619f9_fig4.webp)
![原论文 p.7 · Figure 5. Relative comparison of improvements in lane keeping, lane changes and takin…](assets/auto_pdf_ef6619f9_fig5.webp)
![原论文 p.7 · Figure 6. Scaling law analysis comparing FDE, ADE and MR2m.](assets/auto_pdf_ef6619f9_fig6.webp)
<!-- primary-visual-gallery:end -->

### 背景、发布主体与立场归属

- 论文于 2025 年 4 月提交至 arXiv（2504.04338）并发表于 CVPR 2025 Workshop on Autonomous Driving（WAD，Proceedings pp. 2596–2607）。
- 续前：属于 NVIDIA Research 旗下 Autonomous Vehicles 与 Spatial Intelligence（含 Computer Vision、Robotics 等 Research Areas）的 Academic Collaborations 成果；
- 续前：共同第一作者为 Alex Naumann（NVIDIA）、Xunjiang Gu（多伦多大学，UofT）与 Tolga Dimlioglu（纽约大学，NYU），NVIDIA 团队成员含 Mariusz Bojarski、Alperen Degirmenci、Alexander Popov、Devansh Bisla。
- 续前：资深作者为 Marco Pavone（NVIDIA / 斯坦福大学）、Urs Müller 与 Boris Ivanovic（高校一作均于 NVIDIA 实习期间完成）。
- 场景与利益相关披露：NVIDIA 作为自动驾驶车载计算平台与闭环仿真工具（NVIDIA DRIVE Sim）商业供应方，本研究展示了其内部 A100 训练集群与 DRIVE Sim 验证能力；实验使用的 8,000+ 小时驾驶库为企业专有资产且未开源，外部实验室无法直接复现相同数据成本与绝对基准分。

### 关键实证与边界

- 开环预测标度律：在统一 ODD 测试集上，归一化终点位移误差（FDE）随数据规模呈幂律下降（整体拟合系数 c = -0.396），但边际收益快速递减——在 8,192 小时基线上每再降低 5% 误差需额外约 273,000 小时驾驶数据；
- 续前：将视觉骨干从 ResNet-18（11.2M）扩大至 ResNet-50（24.3M），仅需 3,000 小时即可追平 ResNet-18 在 8,192 小时上的精度（节省 63% 数据）。
- 闭环平台期与实验边界：模型接入 NVIDIA DRIVE Sim 高速车道保持场景后，失效前平均行驶距离（MDBF）仅增长至 256 小时数据档便停滞于约 1 公里平台期（图像增强与扩大轨迹头均未破除瓶颈）。实验刻意剔除历史帧输入、LiDAR 与 Radar，且未在真实道路开展实车闭环测试。

### 一、工业级数据集构建与 H3 地理防泄漏设计

公开自动驾驶数据集规模长期受限于体量较小（如 nuScenes 15 小时、WOMD 574 小时、Lyft 1,001 小时、nuPlan 1,282 小时），难以支撑类似大语言模型的跨数量级标度律检验。该研究从覆盖 10 余个国家（主要位于欧洲和北美）的内部驾驶库中筛选了超过 8,000 小时、累计里程超 400,000 公里的驾驶数据，按 2 的幂次切分出 16、32、64、128、256、512、1,024、2,048、4,096 与 8,192 小时共 10 个累积递增子集（小规模训练集完全包含于大规模训练集内）。

- 传感器与真值格式：采集前视、左前、右前 3 颗广角相机矫正图像（下采样分辨率 734×270，采样率 10 Hz）；自车未来轨迹按 5 Hz 重采样，预测未来 3 秒共 T = 15 个二维航路点。
- H3 地理围栏防泄漏（Geofencing）：为消除空间信息重叠导致的数据泄漏，团队构建了由驾驶会话（sessions）与访问的 H3 空间网格单元组成的全局无向图，通过提取连通分量将地理上完全互斥的会话集群分配至训练集（96%）、验证集（2%）与测试集（2%）。
- ODD 分布与动作自动标注：全体切片保持一致的运行设计域（ODD）分布，道路类型占比为城市道路 52%、高速公路 36%、住宅区 8%、乡村道路 4%；光照条件为白天 84%、夜晚 9%、黄昏 7%；路面状况为干燥 70%、湿滑 25%、冰雪 5%。
- 续前：研究团队利用矢量高精地图快照解析至 trajdata 格式，并扩展多地图锚点路径（DMAPs）通过图遍历与多数投票自动标注驾驶动作，最终样本分布为车道保持（Lane Keeping）91.8%、转弯（Turning）5.2%、变道（Lane Change）3.0%。

### 二、极简端到端架构与自适应算力调度

为控制实验变量并提升大规模训练迭代效率，研究采用了剔除中间显式感知监督（如目标跟踪与建图）的纯端到端模仿学习架构，并刻意省去历史轨迹输入以防止模型依赖历史惯性捷径而忽视当前视觉语义。

- 感知与多视角融合：图像输入经 ResNet 骨干网络（ResNet-18 含 1,120 万参数，ResNet-50 含 2,430 万参数）及全局平均池化层提取特征向量；在三相机配置下，采用类似交叉注意力（Cross-Attention）的顺序无关融合机制整合前、左、右视角特征。
- 动作、运动学编码与轨迹回归：预测模块（固定 720 万参数，故总参数量分别为 18.4M 与 31.5M）将离散化动作类型（左变道、右变道、转弯，全零隐式表示车道保持）、动作触发距离及转弯角度正余弦编码通过 MLP_action 映射为动作特征，同时将当前速度、加速度与加加速度（jerk）经 MLP_kin 编码为运动学特征，再通过 Cross-Attention 与图像特征融合。
- 续前：最终由 MLP_traj 回归出 15 步未来坐标。
- 线性递减算力调度（Learning Rate Scheduling）：针对不同量级训练集如何分配算力的问题，作者提出折中于「固定 Epoch」与「固定总算力」之间的适应性方案。对于 2^k 小时的数据集，训练轮数设为 m × (1 + l - k)（其中 m = 2，最大数据指数 l = 13），配合余弦退火（cosine annealing，最低学习率 0）与 Adam 优化器（无权重衰减）。
- 续前：训练采用 FP32 精度（FP16 与 BF16 出现训练不稳定），有效批大小 1,024 对应初始学习率 0.001 并随批大小线性缩放；在 8 卡 NVIDIA A100 GPU 集群上，ResNet-18 完成 8,192 小时全量训练约需 24 小时。

### 三、开环标度律拟合、分任务分化与边际数据测算

研究对比了四类复杂程度递增的标度律估计器：纯幂律 M1（y = β · x^c）、带渐近不可约误差的 M2（y - ε_∞ = β · x^c）、带位移项的 M3（y = β · (x^(-1) + γ)^c）以及双边界自适应模型 M4（y - ε_∞ = (ε_0 - y)^α · β · x^c）。通过在 16–512 小时拟合并在 1,024–2,048 小时验证，团队发现 M2 对全体动作、车道保持与变道拟合误差最低，而 M3 最贴合转弯场景，更复杂的 M4 未带来显著精度提升。

| 评估维度 / 场景分类 | 最佳估计器 | 缩放指数 c | 渐近误差 ε_∞ 或位移 γ | ResNet-50 等效数据节省 | 关键工程结论 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 总体归一化 FDE | M2 | -0.396 | ε_∞ = 0.543 | 3,000h 追平 8,192h（省 63%） | 8,192h 后每降 5% 误差需再增 27.3 万小时 |
| 总体归一化 ADE / MR_2m | M2 | -0.417 / -0.399 | 0.520 / 0.352 | 同上趋势 | 2m 阈值离散指标 MR 下降较 FDE 更陡峭 |
| 车道保持（Lane Keeping） | M2 | -0.413 | ε_∞ = 0.5457 | 2,970h 追平 8,192h（省 64%） | 数据占比 91.8%，对数据规模缩放响应最快 |
| 变道（Lane Change） | M2 | -0.348 | ε_∞ = 0.6444 | 1,815h 追平 8,192h（省 78%） | 随数据增加呈明显边际收益递减 |
| 转弯（Turning） | M3 | 0.110 | γ = 0.0004 | 2,597h 追平 8,192h（省 68%） | 8,192h 前保持稳定缩放，此后开始进入平台期 |

- 外推检验的乐观偏差：当用 16–2,048 小时观测点重新拟合估计器并预测达到 4,096 小时与 8,192 小时实测 FDE（总体 FDE 分别为 0.936 与 0.912）所需的数据量时，M2 给出的预测值仅为 2,593 小时与 4,793 小时；转弯场景（8,192 小时实测 FDE 1.731）的 M3 预测需求仅为 2,789 小时。
- 续前：这表明基于中小规模数据集拟合的幂律外推普遍偏向乐观，实际工程所需采集量往往高于理论估算。
- 超大规模下的指数级数据瓶颈：基于全部 10 个观测点外推至 8,192 小时以上，若要在现有 FDE 基础上进一步获得 1%、3% 和 5% 的精度提升，分别需要额外采集约 4,000 小时、29,000 小时和 273,000 小时驾驶数据。考虑到模型外推本身偏乐观，单纯依靠无差别数据堆砌提升端到端模型精度的边际成本极高。

### 四、模型容量扩展、多相机输入与闭环仿真鸿沟

- 模型容量与数据协同缩放：将感知骨干从 ResNet-18 升级至 ResNet-50 后，模型在所有数据档位均表现出更快的误差收敛速率，整体达到 ResNet-18 满血（8,192 小时）FDE 水平仅需约 3,000 小时数据，而在样本稀疏的变道（仅占 3.0%）与转弯（5.2%）场景中数据节省比例分别高达 78% 与 68%。
- 续前：在低于 100 小时的小数据区两者差异微小，说明大参数容量模型需要匹配千小时级以上数据才能释放表征优势。
- 多相机输入在长尾动作中的价值：在 16–1,024 小时区间对比单前视相机与三相机（前、左、右）输入时，整体 FDE 与车道保持指标几无差异（因数据集 91.8% 为直行车道保持）；但在 512 小时切片的细粒度拆分中，三相机为变道和转弯带来了 4%–5% 的精度增益，印证了环视传感输入在复杂横向博弈中的必要性。
- 闭环仿真平台期（MDBF 停滞）：研究将不同数据档位训练的模型接入高保真物理仿真器 NVIDIA DRIVE Sim，通过基于规则的控制器将预测轨迹转化为车辆控制指令，在两个低交通交互的高速公路车道保持场景中测量失效前平均行驶距离（MDBF，以驶出可行驶区域为失效）。
- 续前：实测结果显示，尽管开环 FDE/ADE 随数据增至 8,192 小时仍持续改善，但闭环 MDBF 仅随数据量增长至 256 小时档位，随后无论使用 ResNet-18 还是 ResNet-50 均停滞在约 1 公里处；即便引入针对真实到仿真（real-to-sim）视觉差异的图像增强，或将规划头隐藏维度从 256 扩大至 512 与 1,024，依然无法突破该 1 公里平台期。
- 本工作台推断：闭环 MDBF 在 256 小时即早早饱和，核心症结在于纯开环行为克隆（Behavior Cloning）下的协变量偏移（Covariate Shift）——模型在静态离线测试集上对专家轨迹的微米级/厘米级拟合提升，无法教会智能体在闭环执行偏离车道中心后的纠偏恢复（Recovery）策略。
- 续前：这也解释了 NVIDIA 在 2025 年下半年至 2026 年迅速将技术重心转向 NVIDIA Cosmos 世界模型与 Alpamayo 闭环后训练（Closed-Loop Post-Training）及 DAgger/强化学习轨迹纠偏的研发演进逻辑。

---

## 原文摘录与一手信源存证

> In this work, we evaluate the performance of a simple end-to-end driving architecture on internal driving datasets ranging in size from 16 to 8192 hours with both open-loop metrics and closed-loop simulations.
> — 原文摘录，文字段落 1；证据 `digest-material-ef6619f9c44c5405904d9ced6513f3a7732679ac96fefad6dad06197e3a26a34-excerpt-1@2`

> Specifically, we investigate how much additional training data is needed to achieve a target performance gain, eg, a 5% improvement in motion prediction accuracy.
> — 原文摘录，文字段落 2；证据 `digest-material-ef6619f9c44c5405904d9ced6513f3a7732679ac96fefad6dad06197e3a26a34-excerpt-2@1`

一手材料：

- Data Scaling Laws for End-to-End Autonomous Driving · NVIDIA · [原站](https://research.nvidia.com/publication/2025-06_data-scaling-laws-end-end-autonomous-driving) · [主体档案：NVIDIA](../entities/labs/NVIDIA.md) · [本地原件](../../../raw/ef6619f9c44c5405904d9ced6513f3a7732679ac96fefad6dad06197e3a26a34)
  材料版本 `digest-material-ef6619f9c44c5405904d9ced6513f3a7732679ac96fefad6dad06197e3a26a34@1`；获取方式 `tg_approved_full_text`。
  > In this work, we evaluate the performance of a simple end-to-end driving architecture on internal driving datasets ranging in size from 16 to 8192 hours with both open-loop metrics and closed-loop simulations. — 原文提取
  > Specifically, we investigate how much additional training data is needed to achieve a target performance gain, eg, a 5% improvement in motion prediction accuracy. — 原文提取
- \[2504.04338\] Data Scaling Laws for End-to-End Autonomous Driving · arXiv (NVIDIA / University of Toronto / New York University / Stanford University) · [原站](https://arxiv.org/abs/2504.04338) · [主体档案：NVIDIA](../entities/labs/NVIDIA.md) · [本地原件](../../../raw/1b32fecdbf18f3366c902a01658dd5a73f3376627187d0df0a2b0cc254f036e8)
  材料版本 `digest-material-1b32fecdbf18f3366c902a01658dd5a73f3376627187d0df0a2b0cc254f036e8@1`；获取方式 `http_full_text`。
  > Abstract:Autonomous vehicle (AV) stacks have traditionally relied on decomposed approaches, with separate modules handling perception, prediction, and planning. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取

归属与范围：已穿透核查 NVIDIA Research 出版物主页及对应的 IEEE/CVF CVPR 2025 Workshop on Autonomous Driving (WAD) 与 arXiv:2504.04338 一手全文（15 页、11 图、4 表），完整补齐了 10 位作者与机构归属、研究领域分类、16–8192 小时数据构建、ResNet-18/50 骨干网与 Cross-Attention 架构、M1–M4 标度律拟合参数、外推数据需求测算及 NVIDIA DRIVE Sim 闭环 MDBF 实验细节，并核实了未覆盖主体 Marco Pavone 的学术与产业履历。

来源缺口：

- `not_disclosed`：研究使用的超 8,000 小时、超 400,000 公里跨国驾驶数据集属于 NVIDIA 内部专有数据，原始传感录像、采集硬件选型细节及不同 ODD 子集的信息密度分布未公开披露。
- `unavailable`：论文明确指出由于真实车辆大规模路测工程代价过高，未开展实车闭环路测（real-vehicle testing），闭环评估仅限于 NVIDIA DRIVE Sim 仿真器中的两个少交通交互高速公路场景。
- `pending_verification`：实验仅覆盖不含历史帧与 LiDAR/雷达的单轨迹极简模仿学习模型，相关标度律参数向 UniAD、PARA-Drive 或带推理能力的视觉语言动作（VLA）模型外推的有效性尚待后续实证验证。

[返回赛道总览](../赛道总览.md#digest-ef6619f9c44c5405) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
