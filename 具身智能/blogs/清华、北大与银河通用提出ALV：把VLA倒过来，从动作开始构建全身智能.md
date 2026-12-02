---
title: "清华、北大与银河通用提出ALV：把VLA倒过来，从动作开始构建全身智能"
type: blog_digest
sector: "具身智能"
source: "Tsinghua University · Peking University · Galbot (arXiv:2611.37854)"
published_at: "2026-12-01"
raw_sha256: "e265cf8aa968a2a1ca2997d8f82b7863ec444b4de3f7d15b7ab74dd82d98b8a8"
material_version: "digest-material-e265cf8aa968a2a1ca2997d8f82b7863ec444b4de3f7d15b7ab74dd82d98b8a8@1"
origin_url: "https://arxiv.org/abs/2611.37854v1"
trigger_source: "SourceMind"
trigger_url: "https://mp.weixin.qq.com/s/kuPzuoctuGFo19P4i87lRg"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.9579
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "ALV (Action-Language-Vision)", "entity": "Galbot (银河通用)", "mechanism": "先用跟踪器过滤的可执行轨迹训练 4 流 RVQ 词表（304 维 / 638 bits），再以冻结 Qwen3-VL 前 16 层配 32 层 DiT 生成动作，最后迁移至头腕视觉 VLA。", "metric_or_tradeoff": "Noitom 执行 MPJPE 12.08 mm（因果版 12.78 mm vs 参考 12.01 mm），100 N 推力跌倒率 0.0%；Vision 代码未开源。", "source_url": "https://arxiv.org/html/2611.37854v1"}, {"layer_id": "dexterity_tactile", "pattern_id": "humanoid_whole_body", "system": "ALV-L-S 滚动重规划与有界前瞻解码器", "entity": "Galbot (银河通用)", "mechanism": "每 0.56 s 重规划 3.2 s 窗口并锁定 0.96 s 已提交前缀（d=7 + l=3 <= 12），配切换链与自回放后训练实现运动中改指令。", "metric_or_tradeoff": "SwitchBench 周期/中断规则成功率 40.0%/48.8%（参考上限 88.6%）；周期首次生效耗时 1.22 s（中断 0.80 s）。", "source_url": "https://github.com/GalaxyGeneralRobotics/ALV"}]
---

<a id="digest-e265cf8aa968a2a1"></a>
# 清华、北大与银河通用提出ALV：把VLA倒过来，从动作开始构建全身智能

2026-12-01 · Tsinghua University · Peking University · Galbot (arXiv:2611.37854) · 有来源缺口

[本地原件归档](../../../raw/e265cf8aa968a2a1ca2997d8f82b7863ec444b4de3f7d15b7ab74dd82d98b8a8) · 固定材料版本 `digest-material-e265cf8aa968a2a1ca2997d8f82b7863ec444b4de3f7d15b7ab74dd82d98b8a8@1` · [一手原站](https://arxiv.org/abs/2611.37854v1) · [触发线索（SourceMind）](https://mp.weixin.qq.com/s/kuPzuoctuGFo19P4i87lRg)

## 深度拆解与复核

- ==核心定义==：ALV（Advancing Whole-Body Intelligence in Reverse, from Action to Language to Vision，arXiv:2611.37854）是一套针对双足人形机器人的三阶段逆序训练框架，通过「先在仿真跟踪器上筛选可稳定执行的四流 RVQ 动作词表（Action）→ 再用流匹配 DiT 学习指令生成与滚动切换（Language）→ 最后将运动主干迁移至视觉条件动作预测（Vision）」，以物理可执行性作为人形 VLA 的底层先验，缓解全身遥操作示范稀缺与动态平衡易失稳的瓶颈。
- 核心实证与边界：论文一手全文（[arXiv:2611.37854v1](https://arxiv.org/html/2611.37854v1)）与 [ALV 项目主页](https://galaxygeneralrobotics.github.io/alv/) 显示，Action 阶段在 2,530 小时自采动捕跟踪轨迹上训练后，Noitom 编解码执行 round-trip MPJPE 达 12.08 mm（因果版 ALV RVQ-L3 为 12.78 mm，接近直接跟踪参考动作的 12.01 mm）；Language 阶段（1,175 小时图文动作）在 5 倍时长、100 N 随机推力下 3 种跟踪器开环成功率达 98.8%（跌倒率 0.0%），部署设置下跨 Humanoid-GPT（98.4%–100%）、SONIC（98.9%–99.8%）与 ScaleBFM（99.4%–99.7%）保持稳定，1 倍标称时长各设置均为 99.1%–100%；Vision 阶段在 HumanoidArena 使总体成功率从随机初始化的 62.4% 升至 79.0%（+16.7 个百分点），物理 [Unitree G1](../entities/companies/宇树科技%20%28Unitree%20Robotics%29.md)（11.1 小时遥操作）4 项家务分别取得 4/5、4/5、5/5、2/5（GR00T N1.7 动作头对照为 3/5、2/5、4/5、1/5）。实证边界同样明确：1）多步顺序指令（Order）仅 37.5%，SwitchBench 周期/中断规则成功率 40.0%/48.8% 仍远低于参考上限 88.6%；2）SIMPLE 核心五任务 L0–L2 均值 63.3% 落后 Holo-M（92.0%）与 Ψ0（91.3%）；3）真机仅单任务微调各 5 次且未测物理切换延迟；4）[GitHub 仓库](https://github.com/GalaxyGeneralRobotics/ALV) 未释放 Vision 阶段代码与训练数据。
- 背景与归属：论文于 2026-11-27 提交 arXiv（v2 日期 2026-11-30），由曹卓（Zhuo Cao）、张应胜（Yingsheng Zhang）、齐泽坤（Zekun Qi）共同一作，[王鹤 (He Wang)](../entities/people/王鹤%20%28He%20Wang%29.md) 与 [弋力 (Li Yi)](../entities/people/弋力%20%28Li%20Yi%29.md) 为共同通讯作者，署名机构为清华大学（Tsinghua University）、北京大学（Peking University）与 [Galbot (银河通用)](../entities/companies/Galbot%20%28银河通用%29.md)。
- 口径与利益：触发线索为微信公众号 `SourceMind` 2026-12-01 编译稿；主信源与指标口径均已穿透核对至 arXiv 一手论文、项目页与 GitHub。需注意机构重叠：银河通用为论文共同署名研发方且通讯作者王鹤为公司创始人兼 CTO，论文第一阶段依赖该团队此前发表的 Humanoid-GPT 跟踪器（CVPR 2026），而真机对照对象为仅用同批 11.1 小时示范微调动作头的 GR00T N1.7（未在真机对比 Holo-M 或 WB-WAM）。

### 1. 逆序三阶段工程链路与数据算力拆解
1. 数据金字塔与逆序动机：团队估计社区公开的纯动作数据约 5,000 小时、带语言描述动作约 2,500 小时、同时带第一人称视觉的全身动作仅约 550 小时，数量按阶段逐级衰减；ALV 由此采用「2,530 小时动作 → 1,175 小时语言动作 → 11.1 小时视觉遥操作」的逆序配比，使每一阶段对接供给最充裕的数据层。
2. Action 阶段（建立可执行动作词表）：团队将 2,530 小时自采人体动捕数据经 GMR 重定向至 Unitree G1 并按 50 Hz 重采样，先由冻结的 Humanoid-GPT 在 MuJoCo 中执行一遍，仅保留满足稳定性与跟踪容差 `d_track(T(m), m) <= epsilon` 的实测执行轨迹 `T(m)`，由此把「运动学看似合理但真机必摔」的样本在源头剔除。分词器采用四流残差向量量化（RVQ），将根部（64 维）、下肢（96 维）、上肢（128 维）与足部接触（16 维）拆分为 304 维潜向量，每 80 ms 行用 65 个离散码（638 bits）编码。
3. Language 阶段（流匹配控制与在线重规划）：基于 1,175 小时带文本描述动作（自采分段并用 LoRA 微调 Qwen2.5-7B 标注，加上 OMG 与 MotionMillion 子集），冻结 Qwen3-VL-2B-Instruct 前 16 层语言层并配 4 层文本细化器，驱动 32 层、宽度 1,536 的 DiT 做流匹配预测（推理 32 步 Euler，离线 CFG=3，流式 CFG=1.5），同时读取 4 帧 71 维相对根部本体状态。流式版 ALV-L-S 保持参数不变，在 8 卡上追加 30,000 步约 3.2 小时后训练（完整片段 0.35 / 续接窗口 0.40 / 切换链 0.25），配合每 P=7 行（0.56 s）更新 W=40 行（3.2 s）窗口并保留 C=12 行（0.96 s）已提交前缀，满足 `d + l = 7 + 3 = 10 <= 12`，其中因果解码器经蒸馏将前瞻从 7 行（560 ms）压至 3 行（240 ms）。
4. Vision 阶段（运动先验迁移至视觉操作）：保留 Qwen3-VL 视觉-语言编码器读取头部与腕部图像，动作 DiT 与文本细化器继承 Language 阶段权重，新增状态/动作投影适配目标机器人原生接口（真机 G1 为 48 维状态 / 51 维动作；HumanoidArena 为 64 维状态 / 40 维动作，均预测 20 步动作块）。HumanoidArena 先冻结继承权重训练 1,000 步新投影与图像通路再联合微调（每任务 4 卡约 1.7–5.3 小时）；SIMPLE 按每任务独立策略微调 15,000 步（全局 batch size 256）。

### 2. 本工作台核查：一级一手对照与未披露边界
- ✅ 核查一（Action 保真度、平滑度与未见外推衰减，Table 1 & Table S5/S6）：在 TK-test（1,696 条，15.5 小时）同码率 638 bits/行对比中，ALV 4 流 RVQ 关节角 MAE 为 2.53×10^-3 rad、关键点误差 1.44 mm、根部漂移 0.052 m、接触 F1 0.9993、死码率 0%，优于 Product VQ（3.93×10^-3 rad）、FSQ（15.79×10^-3 rad）与共享码本（3.18×10^-3 rad）；去接触流使接触 F1 降至 0.9962。Noitom round-trip 执行 MPJPE 为 12.08 mm（因果版 L3 为 12.78 mm），显著低于 MotionBricks（22.29 mm，前瞻 2,133 ms）与 SONIC tokens（43.70 mm，前瞻 1,000 ms），且后二者评测时拿到了真值根轨迹而 ALV 仅用初始锚点。原始空间对照（Table S6）证实直接预测原始运动会导致 jerk 高出 53–87 倍、足部滑动高出 11–21 倍。边界在于泛化至未见动态/交互动作集 LAFAN1-G1（1,024 条）与 OmniRetarget（327 条）时，ALV 执行 MPJPE 升至 71.55 mm 与 37.38 mm（因果版进一步退化至 75.37 mm 与 40.61 mm，GT 参考分别为 72.84 mm 与 33.08 mm）。
- ✅ 核查二（语言精细控制、抗推力鲁棒性与 SwitchBench 天花板，Table 2–4 & S7–S9）：Noitom 测试集 ALV 的 R@3 为 90.4（FID 0.088），优于 Kimodo-G1（82.2 / 0.311）与 ARDY-G1（70.3 / 0.284）；1,024 条封闭规则指令主分数 63.4%（Laterality 68.0%、Locomotion 75.0%），但多步顺序 Order 仅 37.5%。在 5 倍时长（最长 32 s）+ 100 N 随机推力下，ALV 跨 Humanoid-GPT（98.4%–100%）、SONIC（98.9%–99.8%）与 ScaleBFM（99.4%–99.7%）三种跟踪器保持高完成率，1 倍标称时长均为 99.1%–100%，5 倍开环总体成功率 98.8% 且最大跌倒率 0.0%（对比 Kimodo-G1 63.2%、OMG-500M 9.2%、TextOp 5.8%、ARDY-G1 2.2%）；推力加码至 300 N（Table S7）仍保持 >= 95.6%。SwitchBench（253 回合、752 次切换）中，ALV-L-S 将周期/中断规则成功率推高至 40.0%/48.8%（ALV-L 为 26.6%/35.8%，周期对照组 ARDY-G1 为 25.1%、TextOp 为 23.9%），4 秒转向率由 60.8% 升至 82.7%，自然动作边界无提示方向切换成功率从 53.2% 升至 62.1%（相同状态维持率超 96%），但距离参考动作上限 88.6% 仍有近一倍落差，且周期切换首次影响参考帧平均耗时 1.22 s（中断 0.80 s，慢于 ARDY-G1 的 0.56 s 与 TextOp 的 0.60 s）；此外 Appendix C.5 明确注明物理 G1 实际起始延迟未测量。
- ⚠️ 核查三（Vision 基准分化与真机小样本细节，Table 5–6 & S11）：HumanoidArena（7 项任务各 60 回合，使用 SONIC 跟踪器与每任务 100 条示范）上，ALV 初始化以 79.0% 总体成功率（HOI 70.5%、HSI 85.4%）显著超越同配方随机初始化的 62.4%（分项对照为 Football 33.3% 升至 60.0%、DoubleDesk 46.7% 升至 68.3%、Pick & place box 45.0% 升至 83.3%、OpenDoor 88.3% 升至 90.0%、SitSofa 83.3% 升至 93.3%、Boxing 71.7% 升至 83.3%、VisNavi 68.3% 升至 75.0%），且平均跌倒率 3.8%（随机初始化 5.5%）为已报告榜单最低，仅略低于 WB-WAM 的 81.9%（HOI 73.9%、HSI 87.9%，跌倒率未披露）。但在 SIMPLE（9 任务 × 4 难度共 360 回合）上，ALV 全四级总完成 239/360（66.4% vs 随机初始化 165/360 = 45.8%），L0–L2 附加四任务均值 80.8% 居前，核心五任务均值 63.3% 却明显低于同场对比的 Holo-M（92.0%）、λ0（91.3%）、Ψ0 逐任务检查点（91.3%，总完成 245/360）与 WholeBodyMem（90.0%），其中 Bend pick 仅 26.7%（8/40）、Handover 为 56.7%（低于随机初始化的 60.0%）。真机四项家务（Table S11）显示每任务仅 5 次试验（合并 20 次试验中 15 次成功），中位推理耗时 69–85 ms、骨盆高度全程保持 > 0.74 m，但「打开衣柜取衣」两段式长程柔性物体任务成功率仅 2/5（40%），说明运动先验能稳住下盘却尚未解决复杂双手视觉操作瓶颈。
- ❌ 核查四（代码与资产开源留白）：核查 `GalaxyGeneralRobotics/ALV` 仓库目录（`alv/tokenizer/`、`alv/la/`、`configs/`）与 README 确认，官方明确标出 Vision 阶段（含头腕视觉融合训练、HumanoidArena/SIMPLE 适配与真机 48 维/51 维控制代码）未随本仓库释放；自采 2,530 小时人体动捕与 11.1 小时真机数据亦未开放下载，外部研究者目前仅可复现 Action 与 Language 两阶段管线。

### 3. 跨主体与同业对照
- 对照一（动作先验路线：ALV vs NVIDIA [SONIC](../entities/labs/NVIDIA%20GEAR%20Lab.md) / GR00T N1.7 / WB-WAM）：NVIDIA GEAR Lab 的 SONIC（Science Robotics 2026）与 GR00T N1.7 主打「通用潜空间运动跟踪器 + 上层 VLA 吐出潜指令」，其公开模型已跑通跨硬件统一跟踪，而 ALV 在同等码率与无真值根轨迹输入下将 round-trip MPJPE 从 SONIC tokens 的 43.70 mm 压至 12.08 mm（前瞻从 1,000 ms 压至 240 ms），且通过替换 Humanoid-GPT / SONIC / ScaleBFM 验证了自身生成运动可与不同底层跟踪器解耦；但在 HumanoidArena 榜单上，ALV（79.0%）仍略逊于异构身体-手部预训练路线 WB-WAM（81.9%）。
- 对照二（纯动捕数据底座：[Noitom Robotics](../entities/companies/Noitom%20Robotics.md) ModalityNet / HiPHI vs ALV 执行过滤）：Noitom HiPHI（arXiv:2608.16222）通过硬件端多模态混合动捕仓保证开源 617.5 小时原始运动学清洁度（98.1% 非穿模），ALV 则在算法入口端通过仿真跟踪器 `T(m)` 闭环过滤把「人类动捕与机器人动力学错配」留在数据准入门槛之外；两条路线互补性强，且 ALV 语言阶段核心基准即使用 Noitom 评测集。
- 对照三（开源生态与真机平台：Unitree G1 成为事实测试标准）：本工作台此前入库的 SuperMimic、HoloMotion-1、OpenHumanoid、Weave 与本次 ALV 均锁死 Unitree G1 底座；但与大多数仅公开单一动作模块的工作不同，ALV 完整对比了 3 种跟踪器（Humanoid-GPT、SONIC、ScaleBFM）与 2 个主流仿真基准（HumanoidArena、SIMPLE），只是真机仍停留在单任务 5 次试验阶段，距离产业级多任务泛化与未见环境高可靠性尚有明显工程距离。

### 观点与可反驳条件
- ==观点==：ALV 的核心价值不在刷高某一项单任务视觉操作上限，而在于用严谨的控制对照证明「先由仿真跟踪器过滤出物理可执行动作流（4 流 RVQ），再冻结或迁移该流匹配运动主干去对接视觉」能以 11.1 小时真机数据与较小微调成本显著压低双足人形跌倒率（HumanoidArena 3.8% 最低、100 N 推力 0.0% 跌倒）并提升全身动力学平滑度（jerk 降低 53–87 倍）；但受限于多步顺序理解薄弱（Order 37.5%）、SwitchBench 切换上限仅 48.8%、SIMPLE 核心抓放落后专精视觉策略（63.3% vs 90%+）及 Vision 代码与自采数据未开源，ALV 当前定位是高鲁棒人形「小脑与运动语法底座」，尚无法替代大规模真机双手灵巧视觉预训练。
- ==推翻条件==：
  1. 开源与跨平台复现推翻条件：若在 2027-06-30 前，Galbot / 清华 / 北大团队补全开源 Vision 阶段代码、完整权重与训练配方，且第三方实验室在非 Unitree G1 的另一款全尺寸双足人形本体（如 Unitree H1 或 Galbot 双足构型）上复现出 SIMPLE 核心五任务 L0–L2 成功率 >= 85.0% 且物理真机切换起始延迟实测 <= 0.60 s，则本工作台关于「ALV 视觉操作上限受限及开源闭环不完整」的判断将被推翻。
  2. 多任务与复杂指令泛化推翻条件：若在 2027-06-30 前，ALV 后续版本在保持 >= 98% 抗推力稳定性的前提下，将多步顺序指令（Order）准确率从 37.5% 提升至 >= 75.0%，并在单策略多任务（非单任务微调）条件下于真实家庭场景实现连续 >= 20 次未见物体抓取与衣柜/抽屉多阶段操作总体成功率 >= 80%，则「ALV 仅适合作为底层运动先验、难以承担复杂长程视觉决策」的边界判断将被推翻。

---

## 原文摘录与一手信源存证

> 清华大学、北京大学与银河通用提出的 ALV，把人形机器人的学习顺序倒了过来：先学会稳定地运动，再根据文字指令做动作，最后结合相机完成眼前的任务。动作、语言、视觉，正好对应 ALV 的三个阶段。
> — 原文摘录，文字段落 1；证据 `digest-material-e265cf8aa968a2a1ca2997d8f82b7863ec444b4de3f7d15b7ab74dd82d98b8a8-excerpt-1@1`

> 为什么重要：要采集一段人形机器人能用的示范，既要让双臂、双腿和躯干配合起来，也要保证平衡和接触稳定。这样的数据很难大量获得。ALV 先利用更丰富的人体动作学会运动，再用稀缺的视觉示范教机器人做具体任务，让已有的全身运动能力成为后续 VLA 学习的基础。
> — 原文摘录，文字段落 2；证据 `digest-material-e265cf8aa968a2a1ca2997d8f82b7863ec444b4de3f7d15b7ab74dd82d98b8a8-excerpt-2@1`

一手材料：

- ALV: Advancing Whole-Body Intelligence in Reverse, from Action to Language to Vision (arXiv:2611.37854) · Tsinghua University · Peking University · Galbot · [原站](https://arxiv.org/html/2611.37854v1) · [主体档案：Galbot (银河通用)](../entities/companies/Galbot%20%28%E9%93%B6%E6%B2%B3%E9%80%9A%E7%94%A8%29.md) / [主体档案：Tsinghua University](../entities/labs/Tsinghua%20University.md) / [主体档案：Peking University](../entities/labs/Peking%20University.md) · [本地原件](../../../raw/26824771b76648e4fd9d976d7b6f3602e004be7929f1ba2ed0fb37f9c89b7462)
  材料版本 `digest-material-26824771b76648e4fd9d976d7b6f3602e004be7929f1ba2ed0fb37f9c89b7462@2`；获取方式 `http_full_text`。
  > Vision-language-action and world-action models have advanced robotic manipulation by learning from large-scale demonstrations. — 原文提取
  > ALV progressively learns Action, Language, and Vision: how to move, what to do, and where to act. — 原文提取
- ALV Project Page: Advancing Whole-Body Intelligence in Reverse · Tsinghua University · Peking University · Galbot · [原站](https://galaxygeneralrobotics.github.io/alv/) · [主体档案：Galbot (银河通用)](../entities/companies/Galbot%20%28%E9%93%B6%E6%B2%B3%E9%80%9A%E7%94%A8%29.md) · [本地原件](../../../raw/b1724b666f328b314ea48fc38a25927bac2d4c3ca3fe3a7f713dc06d39a8c460)
  材料版本 `digest-material-b1724b666f328b314ea48fc38a25927bac2d4c3ca3fe3a7f713dc06d39a8c460@2`；获取方式 `http_full_text`。
  > A flow-matching diffusion transformer learns to generate motion in this space from 1,175 h of captioned motion, acquiring a broad repertoire of whole-body behaviors without visual demonstrations. — 原文提取
- GalaxyGeneralRobotics/ALV Official GitHub Repository · Tsinghua University · Peking University · Galbot · [原站](https://github.com/GalaxyGeneralRobotics/ALV) · [主体档案：Galbot (银河通用)](../entities/companies/Galbot%20%28%E9%93%B6%E6%B2%B3%E9%80%9A%E7%94%A8%29.md) · [本地原件](../../../raw/9f0f5f60d9199281d49ebc5bcf0f734f2b88a8185b1a714af77a7274b15f340b)
  材料版本 `digest-material-9f0f5f60d9199281d49ebc5bcf0f734f2b88a8185b1a714af77a7274b15f340b@3`；获取方式 `http_full_text`。
  > realized trajectories: an action space grounded in what the robot can actually perform. — 原文提取
  > and post-trained on scarce teleoperated demonstrations, so visual grounding builds on an established motion prior. — 原文提取

归属与范围：已穿透核验 arXiv:2611.37854v1（含正文及 Appendix A–C / Table S1–S11 全文）、官方项目页及 GitHub 仓库 GalaxyGeneralRobotics/ALV。核实全部实验数值（12.08 mm / 12.78 mm MPJPE、Noitom R@3 90.4、SwitchBench 40.0%/48.8%、HumanoidArena 79.0%、SIMPLE 239/360、物理 G1 四任务 4/5、4/5、5/5、2/5），同时确认 GitHub 暂未释放 Vision 阶段代码与私有数据集，物理 G1 切换延迟未量化，SIMPLE 核心五任务 L0–L2 仍落后 Holo-M / λ0 / Ψ0 等同业方法。

来源缺口：

- `not_disclosed`：GitHub 官方仓库 GalaxyGeneralRobotics/ALV 明确声明仅开源 Action 分词器与 Language 阶段（ALV-L / ALV-L-S）代码，Vision 阶段后训练代码（HumanoidArena / SIMPLE / 真机家务 VLA 管线）未包含在本次开源发布中，且自采 2,530 小时人体动捕数据与 11.1 小时物理 G1 遥操作数据未公开下载。 [线索](https://github.com/GalaxyGeneralRobotics/ALV)
- `not_disclosed`：SwitchBench 在线指令切换耗时（周期 1.22 秒、中断 0.80 秒）仅在仿真 Humanoid-GPT 时钟下测得，论文 Appendix C.5 明确披露物理 Unitree G1 真机的指令切换起始响应延迟（onset latency）未在该基准中实测；同时真机四项家务（Table S11）仅做单任务微调各 5 次测试，未报告跨任务统一策略、未见物体泛化或多随机种子方差。 [线索](https://arxiv.org/html/2611.37854v1)
- `unverified_claim`：实体关系入库跳过 (王鹤 (He Wang) --founded--\> Galbot (银河通用))：谓词 'founded' 不允许 from 实体类型 'company'（仅允许 \['person'\]）
- `unverified_claim`：实体关系入库跳过 (王鹤 (He Wang) --affiliated\_with--\> Peking University)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）
- `unverified_claim`：实体关系入库跳过 (弋力 (Li Yi) --affiliated\_with--\> Tsinghua University)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）

[返回赛道总览](../赛道总览.md#digest-e265cf8aa968a2a1) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
