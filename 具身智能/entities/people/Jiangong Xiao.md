# Jiangong Xiao

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：论文第一贡献者，聚焦 4D 手部与头部自我感知运动估计。
- 关联账号与官方入口：
  - arXiv（Jiangong Xiao）：[作者索引](https://arxiv.org/search/cs?searchtype=author&query=Xiao%2C+J) · 登记对象 `digest-publisher-553e3c3660188dd8364db3f2` — 论文第一贡献者，聚焦 4D 手部与头部自我感知运动估计。

<!-- curated-profile:begin -->
## 背景与核心定位
- 学术身份与机构归属：Jiangong Xiao 隶属西北工业大学（NPU）及中国电信人工智能研究院（TeleAI），并与上海觅蜂具身智能科技有限公司（Maniformer，官网 [maniformer.ai](https://www.maniformer.ai/en/mego)）及西安交通大学研究团队保持科研合作（具体职级与学位状态公开资料未披露）。
- 研究主业与代表作：专注计算机视觉、光学图像处理与第一视角 4D 运动重建；作为论文第一作者/核心贡献者发布 [MEgoVista (arXiv:2609.16684)](https://arxiv.org/abs/2609.16684)，依托标定三目鱼眼头戴终端 MEgo View 与 MEgoDeploy GPU 管线，实现真实米制尺度下的双手姿态（PA-MPJPE-p 4.29 mm）与头部 6-DoF 轨迹重建。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → China Telecom TeleAI · 任职 / 隶属 · Researcher（rule_verified/verified）
- → Northwestern Polytechnical University · 任职 / 隶属 · Researcher（rule_verified/verified）
- → [Maniformer (觅蜂科技)](../companies/Maniformer%20%28%E8%A7%85%E8%9C%82%E7%A7%91%E6%8A%80%29.md) · 任职 / 隶属 · MEgoVista author（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [高精度还原指尖细节 觅蜂科技提出4D数据重建框架MEgoVista](../../blogs/%E9%AB%98%E7%B2%BE%E5%BA%A6%E8%BF%98%E5%8E%9F%E6%8C%87%E5%B0%96%E7%BB%86%E8%8A%82%20%E8%A7%85%E8%9C%82%E7%A7%91%E6%8A%80%E6%8F%90%E5%87%BA4D%E6%95%B0%E6%8D%AE%E9%87%8D%E5%BB%BA%E6%A1%86%E6%9E%B6MEgoVista.md)

2026-10-12 · 来源：觅蜂科技 (Maniformer) · arXiv:2609.16684 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E9%AB%98%E7%B2%BE%E5%BA%A6%E8%BF%98%E5%8E%9F%E6%8C%87%E5%B0%96%E7%BB%86%E8%8A%82%20%E8%A7%85%E8%9C%82%E7%A7%91%E6%8A%80%E6%8F%90%E5%87%BA4D%E6%95%B0%E6%8D%AE%E9%87%8D%E5%BB%BA%E6%A1%86%E6%9E%B6MEgoVista.md) · [微信原件](../../../../raw/9266aa5607776fc89cfb230a55e2e5d790efda66396e5f8dae704056fa35702e) · 固定版本 `digest-material-9266aa5607776fc89cfb230a55e2e5d790efda66396e5f8dae704056fa35702e@1`

> 第一视角（Ego）视频让数据采集从专业场地走进真实生活和工作，成为具身智能预训练的重要数据来源。但拍下操作，并不意味着就能获得具身模型预训练所需的4D数据，系统还需要准确辨认佩戴者的双手、还原手指的弯曲姿态，并测量手在空间中的移动距离。

> ”，用以将Ego视频更精准地转化为4D数据。论文实验结果显示，MEgoVista在Ego视频上具备较高的重建精度，可将无需预先布置场景的第一视角录制数据，有效转化为具有真实尺度的双手动作和头部运动轨迹。

关联一手材料：

- \[2609.16684\] MEgoVista: Multi-view Ego-aware Motion Estimation for Metric 4D Hands and Head in the Wild（MEgoVista authors）· [原站](https://arxiv.org/abs/2609.16684) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1fIYN8LpxR94H60t9Xtb0kcngcbS2z1mr/view?usp=drivesdk) · 版本 `digest-material-41d9198cfd5853a326d21dc71c7dc29adafc5117a8135e33899f13c1dd98c9dc@3`
  > Learning manipulation from human video requires high-fidelity hand-motion re- construction in metric units. — PDF p.1


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `pending_verification`：arXiv:2609.16684v3 全文版权归属 Maniformer 且仅测试头戴 3 颗鱼眼相机在室内 Chingmu 动捕房 30–104 秒片段中的精度，未披露官网 MEgo View 配套双腕广角相机的联合重建误差、室外无回环长距离漂移以及 MEgoDeploy 开源或对外 API 定价计划；另中文报道所称联合西北工业大学与西安交通大学，arXiv PDF 正文中未明文标注两校单位全称（仅列学术顾问 Weihuang Chen、Hongbin Sun、Jinli Suo）。（关联：[《高精度还原指尖细节 觅蜂科技提出4D数据重建框架MEgoVista》](../../blogs/%E9%AB%98%E7%B2%BE%E5%BA%A6%E8%BF%98%E5%8E%9F%E6%8C%87%E5%B0%96%E7%BB%86%E8%8A%82%20%E8%A7%85%E8%9C%82%E7%A7%91%E6%8A%80%E6%8F%90%E5%87%BA4D%E6%95%B0%E6%8D%AE%E9%87%8D%E5%BB%BA%E6%A1%86%E6%9E%B6MEgoVista.md)）
- `not_disclosed`：论文 3.1 节与 3.3 节标明 MEgo View 集成 500 Hz IMU，而 Maniformer 官网产品规格页标称为 1000 Hz 车规级 9 轴 IMU，且官网未披露 MEgo View / MEgo Gripper 的终端硬件售价及 MEgoDeploy 单小时云端推理电费/折旧成本。（关联：[《高精度还原指尖细节 觅蜂科技提出4D数据重建框架MEgoVista》](../../blogs/%E9%AB%98%E7%B2%BE%E5%BA%A6%E8%BF%98%E5%8E%9F%E6%8C%87%E5%B0%96%E7%BB%86%E8%8A%82%20%E8%A7%85%E8%9C%82%E7%A7%91%E6%8A%80%E6%8F%90%E5%87%BA4D%E6%95%B0%E6%8D%AE%E9%87%8D%E5%BB%BA%E6%A1%86%E6%9E%B6MEgoVista.md)）
- `unverified_claim`：实体关系入库跳过 (Maniformer (觅蜂科技) --produces--\> MEgoVista)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《高精度还原指尖细节 觅蜂科技提出4D数据重建框架MEgoVista》](../../blogs/%E9%AB%98%E7%B2%BE%E5%BA%A6%E8%BF%98%E5%8E%9F%E6%8C%87%E5%B0%96%E7%BB%86%E8%8A%82%20%E8%A7%85%E8%9C%82%E7%A7%91%E6%8A%80%E6%8F%90%E5%87%BA4D%E6%95%B0%E6%8D%AE%E9%87%8D%E5%BB%BA%E6%A1%86%E6%9E%B6MEgoVista.md)）
- `unverified_claim`：实体关系入库跳过 (Maniformer (觅蜂科技) --produces--\> MEgo View)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《高精度还原指尖细节 觅蜂科技提出4D数据重建框架MEgoVista》](../../blogs/%E9%AB%98%E7%B2%BE%E5%BA%A6%E8%BF%98%E5%8E%9F%E6%8C%87%E5%B0%96%E7%BB%86%E8%8A%82%20%E8%A7%85%E8%9C%82%E7%A7%91%E6%8A%80%E6%8F%90%E5%87%BA4D%E6%95%B0%E6%8D%AE%E9%87%8D%E5%BB%BA%E6%A1%86%E6%9E%B6MEgoVista.md)）
- `unverified_claim`：实体关系入库跳过 (Maniformer (觅蜂科技) --produces--\> MEgoDeploy)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《高精度还原指尖细节 觅蜂科技提出4D数据重建框架MEgoVista》](../../blogs/%E9%AB%98%E7%B2%BE%E5%BA%A6%E8%BF%98%E5%8E%9F%E6%8C%87%E5%B0%96%E7%BB%86%E8%8A%82%20%E8%A7%85%E8%9C%82%E7%A7%91%E6%8A%80%E6%8F%90%E5%87%BA4D%E6%95%B0%E6%8D%AE%E9%87%8D%E5%BB%BA%E6%A1%86%E6%9E%B6MEgoVista.md)）

- [《高精度还原指尖细节 觅蜂科技提出4D数据重建框架MEgoVista》](../../blogs/%E9%AB%98%E7%B2%BE%E5%BA%A6%E8%BF%98%E5%8E%9F%E6%8C%87%E5%B0%96%E7%BB%86%E8%8A%82%20%E8%A7%85%E8%9C%82%E7%A7%91%E6%8A%80%E6%8F%90%E5%87%BA4D%E6%95%B0%E6%8D%AE%E9%87%8D%E5%BB%BA%E6%A1%86%E6%9E%B6MEgoVista.md)：完成一手信源核验与补充：复用 arXiv:2609.16684v3 (2026-10-22) 完整论文并抓取 Maniformer 官网 MEgo 系列硬件规格页(https://www.maniformer.ai/en/mego)文本快照；核实 26 台青瞳 Chingmu 动捕下的 PA-MPJPE-p (4.29 mm)、未对齐腕部距离误差 CT-p (14.30 mm)、头部轨迹 ATE RMSE (0.65–2.83 mm) 及 MEgoDeploy 14.05x 加速指标；揭示论文 500 Hz IMU 与官网 1000 Hz IMU 标注差异及非对齐 CT-p 物理误差，保留学术合作单位官网交叉核验缺口。
