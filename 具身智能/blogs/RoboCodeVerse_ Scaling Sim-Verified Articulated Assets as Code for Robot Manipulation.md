---
title: "RoboCodeVerse: Scaling Sim-Verified Articulated Assets as Code for Robot Manipulation"
type: blog_digest
sector: "具身智能"
source: "arXiv:2612.10470 · RoboCodeVerse"
published_at: "2026-12-07"
raw_sha256: "4f543ac50801f8f7bcbcca75a19c9d78d6859356a672752800002e123a139992"
material_version: "digest-material-4f543ac50801f8f7bcbcca75a19c9d78d6859356a672752800002e123a139992@1"
origin_url: "https://arxiv.org/abs/2612.10470v1"
trigger_source: "Yunhao Ge"
trigger_url: "https://arxiv.org/abs/2612.10470v1"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "仿真与评测基准"
secondary_topics: ["模型与策略架构", "数据采集与数据基建"]
topic_confidence: 0.4119
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "data_acquisition", "pattern_id": "sim_synthetic_rl", "system": "RoboCodeVerse", "entity": "Ziyao Zeng / Yunhao Ge et al.", "mechanism": "Planner LLM 将单句产品描述展开为部件、关节与物理声明，Coding LLM 输出 Blender 几何与 URDF 运动树，MuJoCo 闭环返修并产出 19,849 个可交互关节资产", "metric_or_tradeoff": "10 至 10,000 资产使点云策略 RoboCasa 成功率从 20.5% 升至 58.1%（PartNet-Mobility 从 3.1% 升至 50.6%）；Gemini 4 Argon 单资产成本 9.49 美元", "source_url": "https://arxiv.org/html/2612.10470v1"}, {"layer_id": "sim_verification", "pattern_id": "closed_loop_verifier", "system": "RoboCodeVerse 独立物理验证器与结构守卫", "entity": "Ziyao Zeng / Yale / USC", "mechanism": "5 项 MuJoCo 测试（加载、静息碰撞、全限位驱动、重力稳态、Franka Hand 等多末端夹爪抓拉）加结构守卫防删改零件，并经 Isaac Sim 回放与缺陷注入反测", "metric_or_tradeoff": "闭环仿真使资产验证通过率从 7.5% 升至 51.0%，MuJoCo 通过任务在 Isaac Sim 复现率 95.1%；静检与视觉裁判漏检 40.9% 物理失败", "source_url": "https://arxiv.org/html/2612.10470v1"}, {"layer_id": "policy_architecture", "pattern_id": "vla_autoregressive", "system": "RoboCodeVerse + MimicGen + π0.5", "entity": "Ziyao Zeng / Yunhao Ge et al.", "mechanism": "利用程序化资产已知的关节名与任务区域自动转写为 RoboCasa fixture，经 MimicGen 适配人类示教微调 π0.5（LoRA）", "metric_or_tradeoff": "每任务生成资产从 10 扩至 100 时，56 个未见 RoboCasa 测试夹具成功率从 15.8% 升至 45.4%（未微调 0.3%），但仅单次训练运行", "source_url": "https://arxiv.org/html/2612.10470v1"}]
---

<a id="digest-4f543ac50801f8f7"></a>
# RoboCodeVerse: Scaling Sim-Verified Articulated Assets as Code for Robot Manipulation

2026-12-07 · arXiv:2612.10470 · RoboCodeVerse · 有来源缺口

[本地原件归档](../../../raw/4f543ac50801f8f7bcbcca75a19c9d78d6859356a672752800002e123a139992) · 固定材料版本 `digest-material-4f543ac50801f8f7bcbcca75a19c9d78d6859356a672752800002e123a139992@1` · [一手原站](https://arxiv.org/abs/2612.10470v1)

## 观点
- 观点：耶鲁大学与南加州大学等机构提出 RoboCodeVerse，用规划与编码大模型将单句描述编译为 Blender 几何与 URDF 运动树，并在每轮接入 MuJoCo 五重物理测试返修，将资产独立验证通过率由 7.5% 推升至 51.0% 并带动点云策略与 π0.5 真机零样本迁移大幅跃升，但增益高度集中于前 300 个资产且真机仅验证单台微波炉。
- 定义：RoboCodeVerse（arXiv:2612.10470v1）是面向机器人操作任务的仿真验证闭环 3D 关节资产编码生成框架，专攻传统 3D 资产“外观逼真但关节卡死不可操作”的可操作性鸿沟（operability gap）。
- 背景与归属：Yale Ziyao Zeng、USC Xinlei Yu 与 Yunhao Ge 等联合 DeepMind、NVIDIA 与 Meta 发布（https://arxiv.org/abs/2612.10470v1），依赖 Gemini API，19,849 资产按 Apache 2.0 开源。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1. RoboCodeVerse generates sim-verified articulated assets as code, and policy…](assets/auto_pdf_4f543ac5_fig1.webp)
![原论文 p.4 · Figure 2. RoboCodeVerse writes articulated assets as code and revises them with feedb…](assets/auto_pdf_4f543ac5_fig2.webp)
![原论文 p.7 · Figure 3. Static checks miss 40.9% of the failures identified by physics simulation.…](assets/auto_pdf_4f543ac5_fig3.webp)
![原论文 p.7 · Figure 4. Success keeps improving with more generated assets on both held-out tests.…](assets/auto_pdf_4f543ac5_fig4.webp)
![原论文 p.8 · Figure 5. The policy can manipulate held-out fixtures, and simulator feedback can rep…](assets/auto_pdf_4f543ac5_fig5.webp)
![原论文 p.9 · Figure 6. Scaling generated assets improves VLA (π0.5). Success rate on 56 held-out R…](assets/auto_pdf_4f543ac5_fig6.webp)
![原论文 p.9 · Figure 7. Policies trained on our generated assets achieve better zero-shot sim-to-re…](assets/auto_pdf_4f543ac5_fig7.webp)
<!-- primary-visual-gallery:end -->

## 程序化 3D 编码与五重 MuJoCo 门控闭环
- 两段式编译流水线：Planner LLM 接收单句描述与尺寸运动约束（如冰箱门开 130°、抽屉拉 0.35 m 且门须开 ≥95° 避让），输出含包围盒、对称性、关节类型（revolute/prismatic/continuous/fixed）、轴向限位及质量、弹簧、阻尼、干摩擦与安装方式的方案。
- Coding LLM 输出 Blender 脚本（model.py）与 URDF（robot.urdf），导出凸包碰撞 MuJoCo 模型，在最多 6 轮（上限 180 分钟）内据结构化报错迭代修复。
- 五重 MuJoCo 门控与结构守卫：测试依次涵盖加载位姿（Load）、静息零互穿（Rest contacts，捕获如转盘与炉门 17.0 mm 穿透）、全关节扫描（Joint sweep，捕获如炉门受抽屉 5.7 mm 阻挡停在 19% 行程）、重力稳定与夹爪操作验证，防止模型靠删除部件或弱化约束作弊。
- 闭环增益实证：在 200 条厨房产品对照实验中，移除 MuJoCo 验证与结构守卫后，资产独立验证通过率从 51.0% 暴跌至 7.5%（-43.5pp，95% CI [36.5, 51.0]），可操作率由 56.5% 降至 26.0%，结构合理率由 81.0% 降至 23.5%；静态几何检查加视觉裁判（Gemini 4 Argon）合计漏检 40.9% 被 MuJoCo 捕获的物理失败。

## 资产规模缩放、VLA 微调与真机盲测边界
- 点云策略缩放（FlowBot3D DGCNN，固定 156,300 梯度步）：训练资产从 10 增至 10,000 个，399 项留出任务成功率由 15.3% 升至 55.8%（+40.5pp）。
- 其中 RoboCasa 279 项厨房任务从 20.5% 升至 58.1%（超越 RoboCasa 原生非测试夹具 48.1%），PartNet-Mobility 120 项跨品类任务从 3.1% 升至 50.6%。300 资产等量对齐下厨房测试达 51.6%，高于 Articraft（41.7%）与 PartNet-Mobility（34.6%）。
- VLA（π0.5）微调与真机零样本迁移：经 MimicGen 合成示教 LoRA 微调 π0.5（RoboCasa365 8 任务、56 留出夹具），每任务资产 10→30→100 令成功率从 0.3% 升至 15.8%、26.5% 与 45.4%（原生同分布参考 63.4%）。
- 真实 Franka 臂加 RealSense D435 微波炉开门盲测（各 10 次、无真机数据）中，3,000 资产模型 9/10 成功，300 资产 6/10，优于 Articraft 厨房（5/10）与全品类及 PartNet-Mobility（均 0/10）。
- 本工作台推断，用仿真物理门控取代纯视觉裁判为具身数据工厂补齐了自动化质检环，但 300 资产后缩放曲线趋平说明单靠扩大几何多样性仍难突破复杂多关节与真实接触摩擦天花板。
- 夹爪验证与反作弊门控细节：在物理交互验证环节，Gripper 测试要求机械爪在 4 种末端执行器中至少 2 种上达成 >=80% 有效行程且 Franka 接触力 <100 N；同时引入 Structure Guard 拦截模型通过“拆掉烤箱玻璃门”或“凭空增加安全横杆”等偷懒改结构方式作弊。
- 跨引擎迁移与缺陷拦截实证：在 528 项操作任务上迁移至 Isaac Sim 后跨引擎通过率达 95.1%，在 16-DoF LEAP Hand 灵巧手测试上通过率达 62%；针对人工注入的物理与几何缺陷，五重门控拦截率达到 100.0%，显著高于单一视觉或规则基线的 20.0%、56.7% 与 31.7%。
- 模型 API 成本经济账拆解：按每生成一个通过全部验证的可用资产计，Gemini 4 Argon 单资产成本为 \$9.49（通过率 56.8%，耗时 176 分钟，164 次调用，单次运行 \$5.32）。
- 补充细项：Gemini 3.8 Flash 单资产成本升至 \$15.05（通过率 35.2%，耗时 158 分钟，253 次调用，消耗 27.2M 对比 8.2M tokens）；若取消仿真门控闭环，成本飙升至 \$76.61（通过率仅 7.5%，成本放大 7.3 倍）。
- 开源数据资产复用价值：Apache 2.0 许可下释放的 19,849 个经 MuJoCo 门控验证的可交互资产，显著降低了具身策略团队自建高物理保真仿真环境的冷启动门槛。

## 交叉核查与口径边界
- 本工作台核查确认，仿真评测剔除了 oracle 自身无法完成的案例，仅保留单关节开启任务；点云策略主要增益集中在 300 资产以内，10,000 资产四倍步数长训与 π0.5 微调均仅跑 1 个随机种子。
- 闭环验证使用无机械臂自由浮动夹爪，不检验整臂可达性与场景碰撞；摩擦、弹簧与锁扣参数由 Planner 指定而未与实物校准，真机盲测仅覆盖 1 台微波炉（5 组×10 次）。

---

## 原文摘录与一手信源存证

> Abstract:Robots can learn manipulation in simulation, but articulated assets suitable for robotic interaction remain scarce. We present RoboCodeVerse, which generates simulation-ready articulated assets through 3D coding.
> — 原文摘录，文字段落 1；证据 `digest-material-4f543ac50801f8f7bcbcca75a19c9d78d6859356a672752800002e123a139992-excerpt-1@1`

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.
> — 原文摘录，文字段落 2；证据 `digest-material-4f543ac50801f8f7bcbcca75a19c9d78d6859356a672752800002e123a139992-excerpt-2@1`

> Both individuals and organizations that work with arXivLabs have embraced and accepted our values of openness, community, excellence, and user data privacy.
> — 原文摘录，文字段落 3；证据 `digest-material-4f543ac50801f8f7bcbcca75a19c9d78d6859356a672752800002e123a139992-excerpt-3@1`

一手材料：

- RoboCodeVerse: Scaling Sim-Verified Articulated Assets as Code for Robot Manipulation · Yunhao Ge · [原站](https://arxiv.org/abs/2612.10470v1) · [主体档案：Xiatao Sun](../entities/people/Xiatao%20Sun.md) / [主体档案：Xinlei Yu](../entities/people/Xinlei%20Yu.md) / [主体档案：Yipeng Gao](../entities/people/Yipeng%20Gao.md) · [本地原件](../../../raw/4f543ac50801f8f7bcbcca75a19c9d78d6859356a672752800002e123a139992)
  材料版本 `digest-material-4f543ac50801f8f7bcbcca75a19c9d78d6859356a672752800002e123a139992@1`；获取方式 `tg_approved_full_text`。
  > Abstract:Robots can learn manipulation in simulation, but articulated assets suitable for robotic interaction remain scarce. We present RoboCodeVerse, which generates simulation-ready articulated assets through 3D coding. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- RoboCodeVerse: Scaling Sim-Verified Articulated Assets as Code for Robot Manipulation (Full Paper HTML) · Yale University · USC · Google DeepMind · NVIDIA · Meta Reality Labs · [原站](https://arxiv.org/html/2612.10470v1) · [主体档案：Xiatao Sun](../entities/people/Xiatao%20Sun.md) / [主体档案：Xinlei Yu](../entities/people/Xinlei%20Yu.md) / [主体档案：Yipeng Gao](../entities/people/Yipeng%20Gao.md) · [本地原件](../../../raw/49957e24c0da5f490553358244cb05cfc40faaf4a4e44f63748bef13364d230b)
  材料版本 `digest-material-49957e24c0da5f490553358244cb05cfc40faaf4a4e44f63748bef13364d230b@1`；获取方式 `http_full_text`。
  > provides quantitative feedback for iterative refinement. — 原文提取
  > joints, it also provides supervision for robot learning. — 原文提取

归属与范围：已抓回并核验 arXiv:2612.10470v1 完整 HTML 全文、项目主页（adonis-galaxy.github.io/RoboCodeVerse）与 GitHub 仓库（Adonis-galaxy/RoboCodeVerse）。RoboCodeVerse 通过 Planner LLM + Coding LLM（Blender/URDF）+ MuJoCo 五重测试 + 结构守卫闭环将资产验证通过率从 7.5% 提至 51.0%（Gemini 4 Argon 单件成本 \$9.49），开源 19,849 个资产，使点云策略在 399 留出任务成功率从 15.3% 升至 55.8%、π0.5 经 MimicGen 微调从 15.8% 升至 45.4%、Franka 真机微波炉盲测达 9/10；并显式标注 300 资产后增速放缓、无臂夹爪、声明式摩擦及单微波炉验证边界。

来源缺口：

- `not_disclosed`：RoboCodeVerse 仿真评测限定于给定目标部件单点 prompt 开启单一转动或移动关节，且剔除解析 oracle 执行器无法完成的任务；10,000\* 长训与 π0.5 微调各仅 1 个随机种子；无臂自由浮动夹爪不检验机械臂—场景碰撞；关节摩擦/弹簧/锁扣由规划器声明而非实物测量；真机盲测仅覆盖 1 台家用微波炉。 [线索](https://arxiv.org/html/2612.10470v1)

[返回赛道总览](../赛道总览.md#digest-4f543ac50801f8f7) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
