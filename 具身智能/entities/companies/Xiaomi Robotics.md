# Xiaomi Robotics

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：—
- 关联账号与官方入口：
  - GitHub（Xiaomi Robotics）：[账号主页](https://github.com/XiaomiRobotics) · 登记对象 `digest-publisher-9e86e68cab552e8490b253a9`

<!-- curated-profile:begin -->
## 背景与核心定位
- 账号穿透与组织架构：GitHub 组织 `XiaomiRobotics`（[GitHub 主页](https://github.com/XiaomiRobotics)）对应小米集团（HKEX: 1810，2010 年由雷军等创立，总部位于北京）旗下的小米机器人实验室与机器人事业部。小米于 2021 年组建机器人实验室，2023 年 3 月成立机器人事业部，由许多任总经理、向迪昀任副总经理统筹产业化落地。
- 核心硬件与模型产出：硬件先后推出仿生四足 CyberDog（2021）与全尺寸人形 CyberOne（2022），并投入小米北京亦庄汽车工厂执行 8 小时中控台侧盖板分拣作业（[X 公告](https://x.com/XiaomiTech_/status/2117542298238222588)）；模型端开源 4.7B 实时 VLA [Xiaomi-Robotics-0](https://arxiv.org/abs/2602.12684)（RTX 4090 延迟 80 ms）及经 10 万小时 UMI 预训练的 [Xiaomi-Robotics-1](https://arxiv.org/abs/2607.15330)。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← [Xiaomi Robotics Team](../people/Xiaomi%20Robotics%20Team.md) · 任职 / 隶属 · Research & Engineering Team（rule_verified/verified）
- ← 向迪昀 · 任职 / 隶属 · VP, Robotics BU（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [小米人形机器人 8 小时产线实测与 Robotics-0/1 技术栈：开源 MoT 架构进展，与工厂节拍披露缺口](../../blogs/%E5%B0%8F%E7%B1%B3%E6%96%B0%E4%B8%80%E4%BB%A3%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E8%BF%9B%E5%8E%82%E6%89%93%E8%9E%BA%E4%B8%9D%EF%BC%8C%E5%B7%B2%E5%AE%9E%E7%8E%B0%E6%B1%BD%E8%BD%A6%E5%B7%A5%E5%8E%828%E5%B0%8F%E6%97%B6%E6%95%B4%E7%8F%AD%E4%BD%9C%E4%B8%9A.md)

2026-11-04 · 来源：Xiaomi Tech (@XiaomiTech\_) · Xiaomi Robotics (arXiv:2602.12684 / 2607.15330) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E5%B0%8F%E7%B1%B3%E6%96%B0%E4%B8%80%E4%BB%A3%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E8%BF%9B%E5%8E%82%E6%89%93%E8%9E%BA%E4%B8%9D%EF%BC%8C%E5%B7%B2%E5%AE%9E%E7%8E%B0%E6%B1%BD%E8%BD%A6%E5%B7%A5%E5%8E%828%E5%B0%8F%E6%97%B6%E6%95%B4%E7%8F%AD%E4%BD%9C%E4%B8%9A.md) · [微信原件](../../../../raw/be661d568cafd0557b330fe0b012f15406c442f3c41e23d79243b0499903e328) · 固定版本 `digest-material-be661d568cafd0557b330fe0b012f15406c442f3c41e23d79243b0499903e328@1`

> 近日，2026世界互联网大会在浙江乌镇开幕。依托小米机器人具身模型斩获关键技术奖项，小米同步对外公布两项机器人重磅新进展：新一代小米人形机器人落地汽车工厂，完成8小时长时连续作业，初步验证产线级作业能力；小米具身基座模型在小米青年公寓开启试运营，顺利跑通跨房间、长时序复杂任务链。

> 架构上，小米机器人VLA大模型Xiaomi-Robotics-0采用大小脑混合架构，在消费级显卡上就能做到80毫秒推理延迟，兼顾推理速度与部署门槛。另一款小米具身基座模型Xiaomi-Robotics-1，依托10万小时真实操作轨迹完成预训练，面对陌生环境、全新任务依旧能够稳定发挥，呈现明显的规模定律收益。早在2026年7月，该模型就拿下RoboCasa 365、RoboDojo两大权威榜单综合排名第一。

关联一手材料：

- Xiaomi-Robotics-0: An Open-Sourced Vision-Language-Action Model with Real-Time Execution（Xiaomi Robotics）· [原站](https://arxiv.org/abs/2602.12684) · [本地原件](../../../../raw/7e8b1623637405df8b379126f7adfcaea472872210e99144a77f869019239c59) · 版本 `digest-material-7e8b1623637405df8b379126f7adfcaea472872210e99144a77f869019239c59@1`
  > , an advanced vision-language-action (VLA) model optimized for high performance and fast and smooth real-time execution. — 原文提取
- Xiaomi-Robotics-1: Scaling Vision-Language-Action Models with over 100K Hours of Real-World Trajectories（Xiaomi Robotics）· [原站](https://arxiv.org/abs/2607.15330) · [本地原件](../../../../raw/0862d4689280e14668e215bb74daa62ef02baa9fe709b7307f843dc0333dfdc2) · 版本 `digest-material-0862d4689280e14668e215bb74daa62ef02baa9fe709b7307f843dc0333dfdc2@1`
  > , a foundational vision-language-action (VLA) model capable of (1) following diverse language instructions to perform a wide range of mobile manipulation tasks in unseen environments out-of-the-box, and (2) efficiently adapting to novel downstream tasks with minimal fine-tuning data. — 原文提取
- XiaomiRobotics/Xiaomi-Robotics-1 Official Repository（Xiaomi Robotics (GitHub)）· [原站](https://github.com/XiaomiRobotics/Xiaomi-Robotics-1) · [本地原件](../../../../raw/1a02673b6c64b4e00226104ff551486d39f61a34f8c61c283ed950b6264dfbfa) · 版本 `digest-material-1a02673b6c64b4e00226104ff551486d39f61a34f8c61c283ed950b6264dfbfa@1`
  > Xiaomi-Robotics-1 is a robot foundation model trained on over 100K hours of real-world manipulation trajectories. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：robotics.xiaomi.com官网模型页直接HTTPS访问仍存在证书域名不匹配，本轮遵循安全规范未禁用证书校验，继续保留该域名直连缺口（已通过arXiv正式论文与XiaomiRobotics GitHub官方仓库补齐模型全量细节）。（关联：[《小米人形机器人 8 小时产线实测与 Robotics-0/1 技术栈：开源 MoT 架构进展，与工厂节拍披露缺口》](../../blogs/%E5%B0%8F%E7%B1%B3%E6%96%B0%E4%B8%80%E4%BB%A3%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E8%BF%9B%E5%8E%82%E6%89%93%E8%9E%BA%E4%B8%9D%EF%BC%8C%E5%B7%B2%E5%AE%9E%E7%8E%B0%E6%B1%BD%E8%BD%A6%E5%B7%A5%E5%8E%828%E5%B0%8F%E6%97%B6%E6%95%B4%E7%8F%AD%E4%BD%9C%E4%B8%9A.md)）
- `pending_verification`：微信报道中关于小米青年公寓试运营“连续超30分钟、横跨3个房间、包含50余项动作”长程任务链及向迪昀在2026世界互联网大会发言的具体现场实录尚未取得官方独立全文；同时X平台展示视频为359秒剪辑版，汽车工厂8小时整班作业的真实节拍（JPH）、中途换电停机时长及人工干预次数未公布连续日志。（关联：[《小米人形机器人 8 小时产线实测与 Robotics-0/1 技术栈：开源 MoT 架构进展，与工厂节拍披露缺口》](../../blogs/%E5%B0%8F%E7%B1%B3%E6%96%B0%E4%B8%80%E4%BB%A3%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E8%BF%9B%E5%8E%82%E6%89%93%E8%9E%BA%E4%B8%9D%EF%BC%8C%E5%B7%B2%E5%AE%9E%E7%8E%B0%E6%B1%BD%E8%BD%A6%E5%B7%A5%E5%8E%828%E5%B0%8F%E6%97%B6%E6%95%B4%E7%8F%AD%E4%BD%9C%E4%B8%9A.md)）

- [《小米人形机器人 8 小时产线实测与 Robotics-0/1 技术栈：开源 MoT 架构进展，与工厂节拍披露缺口》](../../blogs/%E5%B0%8F%E7%B1%B3%E6%96%B0%E4%B8%80%E4%BB%A3%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E8%BF%9B%E5%8E%82%E6%89%93%E8%9E%BA%E4%B8%9D%EF%BC%8C%E5%B7%B2%E5%AE%9E%E7%8E%B0%E6%B1%BD%E8%BD%A6%E5%B7%A5%E5%8E%828%E5%B0%8F%E6%97%B6%E6%95%B4%E7%8F%AD%E4%BD%9C%E4%B8%9A.md)：保留Xiaomi Tech官方X完整帖文与视频元数据；本轮成功穿透抓取并保存Xiaomi-Robotics-0（arXiv:2602.12684v2）与Xiaomi-Robotics-1（arXiv:2607.15330v2）论文HTML全文及官方GitHub README快照，核实消费级RTX 4090上80毫秒推理延迟、10万小时UMI预训练、7,200小时移动双臂真机数据、RoboCasa365 57.4%与RoboDojo 20.07分/13.93%成功率；纠偏“进厂打螺丝”标题误读（实为中控台侧盖分拣）并标出RoboDojo榜首时效衰减；robotics.xiaomi.com官网SSL证书不匹配及青年公寓30分钟/50余项动作细节仍保留缺口。
