# Emmi AI

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：—
- 关联账号与官方入口：—

<!-- curated-profile:begin -->
## 背景与核心定位
- 主体定位：Emmi AI 为专注通用物理 AI 与高保真工业 CFD 神经代理模型的科技公司，提出基于锚定分支通用物理 Transformer 架构的 AB-UPT（Anchored-Branched Universal Physics Transformer，arXiv:2502.09692），并开源维护 noether 框架与 AhmedML 等标准划分脚本。
- 赛道对标：AB-UPT 在 AhmedML、DrivAerML、WindsorML 与 HiLiftAeroML 上长期作为核心 SOTA 基线，被 BeyondMath Physics Factory 与 NVIDIA Research CANTO 先后作为直接对照模型。
<!-- curated-profile:end -->

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [NVIDIA CANTO：原生 NURBS 几何 Transformer 神经算子与可微 CAD 逆向气动优化](../../blogs/NVIDIA%E6%96%B0%E6%A8%A1%E5%9E%8B%E6%9E%B6%E6%9E%84CANTO%EF%BC%9A%E8%B7%B3%E8%BF%87%E6%A0%BC%E5%BC%8F%E8%BD%AC%E6%8D%A2%EF%BC%8C%E7%9B%B4%E6%8E%A5%E5%9F%BA%E4%BA%8E%E5%8F%AF%E7%BC%96%E8%BE%91CAD%E9%A2%84%E6%B5%8B%E4%BB%BF%E7%9C%9F%E7%BB%93%E6%9E%9C.md)

2026-12-09 · 来源：NVIDIA Research AI-Aided Engineering (arXiv:2609.36806) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/NVIDIA%E6%96%B0%E6%A8%A1%E5%9E%8B%E6%9E%B6%E6%9E%84CANTO%EF%BC%9A%E8%B7%B3%E8%BF%87%E6%A0%BC%E5%BC%8F%E8%BD%AC%E6%8D%A2%EF%BC%8C%E7%9B%B4%E6%8E%A5%E5%9F%BA%E4%BA%8E%E5%8F%AF%E7%BC%96%E8%BE%91CAD%E9%A2%84%E6%B5%8B%E4%BB%BF%E7%9C%9F%E7%BB%93%E6%9E%9C.md) · [微信原件](../../../../raw/fa89134c15065c4220d6285fe02c35dd2a6b4df3c9c849392eae87e166a2a87b) · 固定版本 `digest-material-fa89134c15065c4220d6285fe02c35dd2a6b4df3c9c849392eae87e166a2a87b@1`

> 当前基于AI代理模型在求解时，已经可以将数天的计算压缩到很短，但在几何模型输入AI模型前，还是免不了将模型转为网格、点云、体素等格式的预处理工作，耗费不少的时间，还可能对仿真结果造成影响。

> 为加速这一过程，NVIDIA公布了他们近期的研究成果：CANTO架构的模型，直接读取可编辑的CAD文件，跳过格式转换过程，预测仿真结果。


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：arXiv:2609.36806 与 NVIDIA Research CANTO 项目页尚未开源模型推理代码、预训练权重及 NURBS boundary-first untrimming 脚本，外部暂无法直接复现 Table 1 与 Table 11 耗时。 [线索](https://arxiv.org/abs/2609.36806)（关联：[《NVIDIA CANTO：原生 NURBS 几何 Transformer 神经算子与可微 CAD 逆向气动优化》](../../blogs/NVIDIA%E6%96%B0%E6%A8%A1%E5%9E%8B%E6%9E%B6%E6%9E%84CANTO%EF%BC%9A%E8%B7%B3%E8%BF%87%E6%A0%BC%E5%BC%8F%E8%BD%AC%E6%8D%A2%EF%BC%8C%E7%9B%B4%E6%8E%A5%E5%9F%BA%E4%BA%8E%E5%8F%AF%E7%BC%96%E8%BE%91CAD%E9%A2%84%E6%B5%8B%E4%BB%BF%E7%9C%9F%E7%BB%93%E6%9E%9C.md)）
- `pending_verification`：CANTO 仅在汽车与飞机外气动定常 CFD 基准完成评测，尚未在三维结构力学、流固耦合及无参数树旧工业装配体上验证去裁剪与梯度逆向设计的工程可用性。 [线索](https://research.nvidia.com/labs/aie/canto/)（关联：[《NVIDIA CANTO：原生 NURBS 几何 Transformer 神经算子与可微 CAD 逆向气动优化》](../../blogs/NVIDIA%E6%96%B0%E6%A8%A1%E5%9E%8B%E6%9E%B6%E6%9E%84CANTO%EF%BC%9A%E8%B7%B3%E8%BF%87%E6%A0%BC%E5%BC%8F%E8%BD%AC%E6%8D%A2%EF%BC%8C%E7%9B%B4%E6%8E%A5%E5%9F%BA%E4%BA%8E%E5%8F%AF%E7%BC%96%E8%BE%91CAD%E9%A2%84%E6%B5%8B%E4%BB%BF%E7%9C%9F%E7%BB%93%E6%9E%9C.md)）

- [《NVIDIA CANTO：原生 NURBS 几何 Transformer 神经算子与可微 CAD 逆向气动优化》](../../blogs/NVIDIA%E6%96%B0%E6%A8%A1%E5%9E%8B%E6%9E%B6%E6%9E%84CANTO%EF%BC%9A%E8%B7%B3%E8%BF%87%E6%A0%BC%E5%BC%8F%E8%BD%AC%E6%8D%A2%EF%BC%8C%E7%9B%B4%E6%8E%A5%E5%9F%BA%E4%BA%8E%E5%8F%AF%E7%BC%96%E8%BE%91CAD%E9%A2%84%E6%B5%8B%E4%BB%BF%E7%9C%9F%E7%BB%93%E6%9E%9C.md)：已穿透 NVIDIA Research CANTO 官方项目页与 arXiv:2609.36806 全文（HTML 25 页 15 表），核对四数据集相对 L2 误差表、推理显存分块与 NURBS 去裁剪端到端管线耗时权衡，显式标注与同批 PhysicsX/Siemens 导读及库内 BeyondMath/OpenAI 导读的交叉引用；微信触发稿退居 trigger\_source。
