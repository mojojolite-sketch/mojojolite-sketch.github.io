# Jaehyeong Jo

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：—
- 关联账号与官方入口：—

<!-- curated-profile:begin -->
## 背景与核心定位
- 机构与身份：Jaehyeong Jo 为韩国科学技术院（KAIST）人工智能方向研究者（GitHub 账号 `harryjo97`），在 Sung Ju Hwang 与 Kimin Lee 联合指导下主攻扩散模型、表示对齐与世界动作模型（WAM）。
- 代表产出：作为共同第一作者发布《Future Representation Distillation for Imagination-free World Action Models》（[arXiv:2611.04527v2](https://arxiv.org/abs/2611.04527v2)）并开源 [DreamFree](https://github.com/harryjo97/dreamfree) 全套训练评测代码与 LIBERO / RoboCasa / DROID 模型权重。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → KAIST · 任职 / 隶属 · Co-First Author（rule_verified/verified）
- → [Sung Ju Hwang](../people/Sung%20Ju%20Hwang.md) · 师承（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Future Representation Distillation for Imagination-free World Action Models](../../blogs/Future%20Representation%20Distillation%20for%20Imagination-free%20World%20Action%20Models.md)

2026-11-03 · 来源：KAIST (Jaehyeong Jo, Seonghyeon Ye 等) · arXiv:2611.04527v2 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Future%20Representation%20Distillation%20for%20Imagination-free%20World%20Action%20Models.md) · [微信原件](../../../../raw/400ba208b55732b4bc6e5f5406aca75f6b48ae96930b6c5762746fb57e3d915c) · 固定版本 `digest-material-400ba208b55732b4bc6e5f5406aca75f6b48ae96930b6c5762746fb57e3d915c@1`

> Abstract:World Action Models (WAMs) use the predictive knowledge of pretrained video diffusion models for robot control through future video prediction. However, iterative video denoising is costly, and inaccurate visual predictions can compromise action prediction. Our key idea is to make this predictive knowledge available through visual representations computed from the current observation, enabling action prediction without generating future videos. We introduce DreamFree, a WAM that repurposes a pretrained video diffusion model as a predictive visual encoder through representation distillation.


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：真机 DROID 评测仅覆盖预训练分布内的 10 项任务各 5 次试验（总计 50 局，且采用初始场景叠加图像对齐方差，未在 DROID 上开展额外无动作视频扩充训练，亦未公布连续多小时 MTBF）；双臂 YAM（100 小时 ABC-130k 子集）仅提供定性部署展示，未公布量化成功率分母。 [线索](https://arxiv.org/pdf/2611.04527v2)（关联：[《Future Representation Distillation for Imagination-free World Action Models》](../../blogs/Future%20Representation%20Distillation%20for%20Imagination-free%20World%20Action%20Models.md)）
- `not_disclosed`：跨本体与任务后适应实验（Q5）目前仅在仿真（RoboCasa-Kitchen 与 RoboTwin ALOHA-AgileX，每任务 20 局）验证，未在真机异构本体上做定量消融；且当基础策略缺乏对应原子运动技能（如开柜门）时，仅靠无动作视频微调视觉编码器仍告失败。 [线索](https://arxiv.org/pdf/2611.04527v2)（关联：[《Future Representation Distillation for Imagination-free World Action Models》](../../blogs/Future%20Representation%20Distillation%20for%20Imagination-free%20World%20Action%20Models.md)）

- [《Future Representation Distillation for Imagination-free World Action Models》](../../blogs/Future%20Representation%20Distillation%20for%20Imagination-free%20World%20Action%20Models.md)：已抓取并精读 arXiv:2611.04527v2 完整 23 页 PDF、DreamFree 项目主页与 GitHub 仓库（harryjo97/dreamfree）：完整提炼两阶段 Future Representation Distillation 数学与架构（Wan2.2-5B/A14B + 1B Action DiT + Perceiver 64-query Readout）、LIBERO (98.6%) / RoboCasa (5B 58.5% -\> 14B 71.7% -\> +video 74.4% vs Fast-WAM 44.4%/44.7%) / DROID 真机 (64% SR / 83% 进度 / 91 ms / 11 Hz vs DreamZero 56%/71.8%/1632 ms 与 π0.5 16%/33.5%)、无动作跨本体迁移 (0%-\>21.7%, 6.7%-\>30%) 及 KAIST 与 NVIDIA GEAR Lab (Seonghyeon Ye/Sihyun Yu) 协作谱系。
