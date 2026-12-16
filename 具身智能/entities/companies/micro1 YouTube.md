# micro1 YouTube

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：micro1 官方视频与评测演示发布频道。
- 关联账号与官方入口：
  - YouTube（micro1 YouTube）：[账号主页](https://www.youtube.com/@micro1_ai) · 登记对象 `digest-publisher-38336d54b0d527f851d3787e` — micro1 官方视频与评测演示发布频道。

<!-- curated-profile:begin -->
## 背景与核心定位
- 渠道穿透与母体背景：该条目为 AI 训练数据实验室与评测基础设施公司 micro1 的官方 YouTube 视频频道（[YouTube 主页](https://www.youtube.com/@micro1_ai) · [官网](https://www.micro1.ai/)），用于发布物理 AI 评测演示与研究视频。母公司 micro1 约于 2021—2022 年由创始人兼 CEO Ali Ansari（先后就读于 UC Berkeley 与斯坦福大学）创立，总部位于美国加州旧金山湾区（帕洛阿尔托/旧金山），早期曾运营 AI 招聘平台 Zara，后转型深耕前沿模型专家数据与强化学习环境，并在加州马里布建有硬件安全评测室。
- 具身产出与融资：在具身领域基于 NVIDIA Isaac Sim 发布 [Dual-Arm Sim](https://www.micro1.ai/benchmark/dual-arm-sim) 双臂手术室仿真基准；公开报道显示公司年化营收（ARR）已达数亿美元，近期完成超 \$100M 融资、投后估值 \$4B。
<!-- curated-profile:end -->

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [micro1 Dual-Arm Sim 评测：10 款前沿模型双臂操作 800 次仅 11 次完全成功](../../blogs/micro1%20%E5%8F%8C%E8%87%82%E4%BB%BF%E7%9C%9F%E8%AF%84%E6%B5%8B%EF%BC%9A800%20%E6%AC%A1%E8%AF%95%E9%AA%8C%E4%BB%85%E5%AE%8C%E6%88%90%2011%20%E6%AC%A1%EF%BC%8C213%20%E6%AC%A1%E2%80%9C%E5%AE%8C%E6%88%90%E2%80%9D%E5%85%A8%E6%98%AF%E8%AF%AF%E6%8A%A5.md)

2026-10-31 · 来源：micro1 · Dual-Arm Sim · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/micro1%20%E5%8F%8C%E8%87%82%E4%BB%BF%E7%9C%9F%E8%AF%84%E6%B5%8B%EF%BC%9A800%20%E6%AC%A1%E8%AF%95%E9%AA%8C%E4%BB%85%E5%AE%8C%E6%88%90%2011%20%E6%AC%A1%EF%BC%8C213%20%E6%AC%A1%E2%80%9C%E5%AE%8C%E6%88%90%E2%80%9D%E5%85%A8%E6%98%AF%E8%AF%AF%E6%8A%A5.md) · [微信原件](../../../../raw/bad06ea09cfe865918bef82ae78fa4b5efe3581a90fe57cc24cd792d854cc30b) · 固定版本 `digest-material-bad06ea09cfe865918bef82ae78fa4b5efe3581a90fe57cc24cd792d854cc30b@1`

> micro1 发布的 Dual-Arm Sim，让十个通用前沿模型在同一套双臂机器人仿真环境中完成手术室物品操作。800 次试验只有 11 次完成任务，模型在 213 次试验中报告“已完成”，但这些报告全部与实际结果不符。

> 这项评测关注敏感环境中的细致操作，从认出目标到抓取、搬运，再到准确放置和确认结果。环境由物理仿真构建，成绩反映特定任务与控制接口下的表现，不能直接等同于真实手术能力。

关联一手材料：

- Dual-Arm Sim Benchmark（micro1）· [原站](https://www.micro1.ai/benchmark/dual-arm-sim) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1sdzpiK9UN5oeIMbE3j_DS9JGGlz0KOqj/view?usp=drivesdk) · 版本 `digest-material-2ef4719e3f1d1c3f222da8222042281bfe982c1299a4f1e8777247b1f9641c0d@4`
  > Picking up a vial is easy. Picking up the right vial, without touching its neighbour, carrying it without letting go and placing it exactly where it belongs is not. Knowing for certain that it worked is harder still. — 原文提取


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `pending_verification`：Dual-Arm Sim 本轮公开结果仅覆盖 10 款通过供应商 API 接入的通用大模型（仿真思考时暂停、单步 120 次决策、执行 40% 位移缩放），面向机器人高频控制的 VLA 模型评测（计划 240 步适配器）仍标注为即将加入，尚未披露实测成绩。（关联：[《micro1 Dual-Arm Sim 评测：10 款前沿模型双臂操作 800 次仅 11 次完全成功》](../../blogs/micro1%20%E5%8F%8C%E8%87%82%E4%BB%BF%E7%9C%9F%E8%AF%84%E6%B5%8B%EF%BC%9A800%20%E6%AC%A1%E8%AF%95%E9%AA%8C%E4%BB%85%E5%AE%8C%E6%88%90%2011%20%E6%AC%A1%EF%BC%8C213%20%E6%AC%A1%E2%80%9C%E5%AE%8C%E6%88%90%E2%80%9D%E5%85%A8%E6%98%AF%E8%AF%AF%E6%8A%A5.md)）
- `not_disclosed`：micro1 未开源手术室 Isaac Sim 场景资产与完整评测判定脚本，亦未披露 800 次试验中除 Gemini 4 Argon（\$119）、Claude Fable 5.1（\$839）与 GPT-6.1 Sol（\$103）外其余 7 款模型的具体 API 调用总费用及真机迁移对照数据。（关联：[《micro1 Dual-Arm Sim 评测：10 款前沿模型双臂操作 800 次仅 11 次完全成功》](../../blogs/micro1%20%E5%8F%8C%E8%87%82%E4%BB%BF%E7%9C%9F%E8%AF%84%E6%B5%8B%EF%BC%9A800%20%E6%AC%A1%E8%AF%95%E9%AA%8C%E4%BB%85%E5%AE%8C%E6%88%90%2011%20%E6%AC%A1%EF%BC%8C213%20%E6%AC%A1%E2%80%9C%E5%AE%8C%E6%88%90%E2%80%9D%E5%85%A8%E6%98%AF%E8%AF%AF%E6%8A%A5.md)）

- [《micro1 Dual-Arm Sim 评测：10 款前沿模型双臂操作 800 次仅 11 次完全成功》](../../blogs/micro1%20%E5%8F%8C%E8%87%82%E4%BB%BF%E7%9C%9F%E8%AF%84%E6%B5%8B%EF%BC%9A800%20%E6%AC%A1%E8%AF%95%E9%AA%8C%E4%BB%85%E5%AE%8C%E6%88%90%2011%20%E6%AC%A1%EF%BC%8C213%20%E6%AC%A1%E2%80%9C%E5%AE%8C%E6%88%90%E2%80%9D%E5%85%A8%E6%98%AF%E8%AF%AF%E6%8A%A5.md)：完成一手信源核验与分诊：复用 micro1 官方 Dual-Arm Sim Benchmark 完整长文与定量试验数据，核实 800 次试验中仅 11 次完成、213 次完成声明 100% 误报（含 94 次未接触物体）、793 次初始位置估计中位误差 33 cm 及 200 次双臂样本转移零成功等全部分析维度；识别本轮仅评测低频 API 通用模型（VLA 适配尚在规划）的实验边界。
