# 项目模型选型：私有化部署与公有 API

> 研究快照：2026-08-28（Asia/Shanghai）  
> 证据边界：模型规格、价格、许可和数据条款只引用厂商官方模型卡、文档、定价页与协议；“推荐”是基于这些事实形成的工程短名单，**不是榜单冠军结论**。所有短名单必须通过本项目 POC 才能转为采购结论。

## 一句话结论

不要选一个模型承担所有请求。对多数中文企业项目，稳妥形态是：

1. **私有化基线**：以 Qwen 3 的 14B～32B / 30B-A3B 档为第一批 POC；单卡、小型图文任务并行测 Gemma 3 或 Mistral 小型开放权重；重 Agent/代码再加入 GLM Flash/Air。只有吞吐足够高、数据确实不能出域且团队具备多机推理能力，才把 DeepSeek V3、Kimi K2、MiniMax-M2 或大型 GLM 纳入自建集群。
2. **公有 API 基线**：设置“便宜主力 + 强模型升级 + 第二供应商灾备”。国内业务优先在同一合规地域测试 Qwen/GLM/Kimi/MiniMax/DeepSeek；国际及复杂 Agent/代码任务测试 OpenAI GPT-5.6 Terra/Sol、Claude Sonnet/Opus、Gemini 付费 API。xAI 可作为有实时信息或其工具生态需求时的候选，不应只因某次榜单名次成为默认模型。
3. **最后决策依据**：自己的脱敏真实任务成功率、p95 首 token/总时延、每个成功任务的总成本、结构化输出/工具调用成功率、数据条款与故障切换，而不是平均榜单分。

## 1. 先按约束选路线，而不是先看“最强模型”

| 项目条件 | 首选路线 | 第一批候选 | 为什么 | 必须 POC 的风险 |
|---|---|---|---|---|
| 数据绝不能出内网/专网 | 私有化 | Qwen 3 14B/32B/30B-A3B；资源更小用 4B/8B | Qwen 3 尺寸完整、中文/多语言、工具能力，并采用 Apache 2.0 | 业务术语、表格/OCR、幻觉率、国产算力适配 |
| 中文政企知识问答、表单/公文 | 私有或境内云 API | Qwen 为基线；GLM、Kimi、DeepSeek、MiniMax 做 A/B | 中文能力与国内地域、合同、支持团队同样重要 | 专有名词召回、引用正确率、敏感词策略、长文稳定性 |
| Coding Agent / 多工具长任务 | 公有强模型优先；高利用率再私有 | GPT-5.6 Sol/Terra、Claude Sonnet/Opus；私有测 GLM Flash/Air、Qwen3 MoE、Kimi/DeepSeek/MiniMax | Agent 成败取决于工具协议、长程恢复和脚手架，不只是单轮代码分 | Repo 级任务成功率、命令误操作、重试成本、并发下稳定性 |
| 百万级上下文 | 先公有 API | GPT-5.6、Claude 5、Gemini；境内测 Kimi/Qwen 当前长上下文型号 | 自托管超长上下文的 KV Cache 与并发成本很高 | “能接收”不等于“能准确利用”；测试长文定位、干扰、成本 |
| 图片/文档理解 | 公有多模态或中型私有 VLM | Gemini/GPT/Claude；私有测 Gemma 3、Mistral 小型多模态、Qwen-VL/GLM-V 当前型号 | 文档解析链与视觉编码器会影响总效果 | OCR 小字、表格、版面、多页一致性、图像 token 成本 |
| 低延迟、高 QPS 分类/抽取 | 小模型私有或便宜 API | Qwen 3 4B/8B、Gemma 3 4B、Mistral 3B/8B；API 用各家低价档 | 小模型更易单卡复制，吞吐和故障域更可控 | 约束输出、长尾类别、批处理效率、量化回归 |
| 医疗、法律、金融等高风险 | 数据域决定部署；模型只做辅助 | 私有基线 + 经合同确认的云强模型 | 许可证和“不训练”承诺不等于业务合规或正确性 | 专家 rubric、拒答/升级、审计日志、人工复核、责任边界 |

## 2. 私有化部署：小、中、大三档

### 2.1 先算清显存：权重只是下限

权重的理论下限约为：

`权重显存(GB) ≈ 参数量(B) × 每参数位数 / 8`

实际服务还要增加 KV Cache、激活、量化 scale、CUDA graph、框架工作区和并发余量。下面“生产建议显存”是工程估算，不是厂商保证；通常应是权重下限的约 1.5～2.5 倍，长上下文/高并发会更高。

| 稠密模型规模 | BF16 权重下限 | INT8/FP8 权重下限 | 4-bit 权重下限 | 低并发生产建议 | 典型定位 |
|---:|---:|---:|---:|---:|---|
| 4B | 8 GB | 4 GB | 2 GB | 8～16 GB | 分类、抽取、改写、轻 RAG |
| 8B | 16 GB | 8 GB | 4 GB | 16～24 GB | 中文助手、轻量工具调用 |
| 14B | 28 GB | 14 GB | 7 GB | 24～48 GB | 中等复杂度知识问答与生成 |
| 32B | 64 GB | 32 GB | 16 GB | 48～80 GB | 私有化主力候选、代码/推理 |
| 70B | 140 GB | 70 GB | 35 GB | 80～160 GB | 更高质量，通常需要 2 卡或高显存卡 |

**MoE 特别提醒**：激活参数主要影响每 token 计算量，**总参数决定权重占用**。Qwen 235B-A22B、GLM 355B-A32B、MiniMax 230B-A10B、Kimi 1T-A32B、DeepSeek 671B-A37B 都不能按 A22B/A32B/A10B/A37B 的小模型显存采购。

### 2.2 小档：单卡 16～24 GB 或边缘工作站

首批 POC：

- **Qwen 3 4B/8B**：中文项目默认基线。Qwen 官方列出 0.6B、1.7B、4B、8B、14B、32B、30B-A3B 和 235B-A22B，并说明开放权重均为 Apache 2.0；支持 100+ 语言、思考/非思考和工具使用。[Qwen3 官方仓库](https://github.com/QwenLM/Qwen3)
- **Gemma 3 4B**：图文输入、128K 上下文、140+ 语言，适合本地文档/图片理解；但采用 Gemma Terms，不要把网页代码的 Apache 许可误当成模型权重许可。[Gemma 3 模型卡](https://ai.google.dev/gemma/docs/core/model_card_3) [Gemma 使用条款](https://ai.google.dev/gemma/terms)
- **Mistral 3B/8B 系列开放权重**：偏低延迟和多语言/多模态。Mistral 的许可证随具体 checkpoint 变化，必须逐模型核对；不能笼统写成“全部 Apache 2.0”。[Mistral 模型目录](https://docs.mistral.ai/models/)

量化建议：先用 BF16/FP16 建质量基线，再测 AWQ/GPTQ/FP8/4-bit；若 4-bit 让业务正确率、JSON 合法率或工具参数明显下降，就退回 8-bit/FP8。不要只测聊天观感。

### 2.3 中档：单卡 48～80 GB，或 2×24/48 GB

首批 POC：

- **Qwen 3 14B/32B 或 30B-A3B**：通常是中文私有化最有性价比的起点；30B-A3B 的计算较轻，但权重仍按约 30B 总参数装载。
- **Gemma 3 12B/27B**：对图文、文档、多语言有价值，中文业务须单测。官方模型卡给出 4B/12B/27B 为 128K 上下文。
- **Mistral Small 3.1 24B**：官方称可在单 RTX 4090 或 32GB 内存 Mac 上运行，具备图像理解、函数调用与 128K 上下文，Apache 2.0；其托管 API 型号已退休，但开放权重仍是明确的本地部署参考，新项目还应比较 Mistral 当前开放型号。[官方发布](https://mistral.ai/news/mistral-small-3-1/) [生命周期页](https://docs.mistral.ai/models/mistral-small-3-1-25-03)
- **GLM-4.7-Flash 30B-A3B**：GLM 官方仓库给出 BF16 1×H100 可运行，完整 128K 上下文需 2×H100；适合重 Agent/代码候选。[GLM 官方仓库](https://github.com/zai-org/GLM-4.5)

这档通常比“买超大 MoE 再低并发跑”更可控：可横向复制，升级/回滚简单，也更容易做双模型路由。

### 2.4 大档：2～8×80 GB；超大档是多机项目

| 家族/型号 | 官方规模事实 | 官方或可审计部署事实 | 适用判断 |
|---|---|---|---|
| GLM-4.5-Air | 106B 总/12B 激活 | 官方：FP8 2×H100 可运行；完整 128K 为 4×H100 | 中文 Agent/代码的大档短名单 |
| GLM-4.5/4.7 | 355B 总/32B 激活 | 官方：FP8 8×H100；完整 128K 为 16×H100 | 只有稳定高利用率与多卡运维能力才自建 |
| Qwen3 235B-A22B | 235B 总/22B 激活 | FP8 权重理论下限约 235GB；4-bit 约 118GB，实际更高（估算） | 先 API/托管 POC，再决定 4×80GB 以上集群 |
| Llama 4 Scout | 109B 总/17B 激活，10M 上下文 | Meta 称 BF16 权重可在单 H100 上动态 int4 量化运行 | 国际多模态生态；中文与许可需重点 POC/法审 |
| DeepSeek V3/V3.1 | 671B 总/37B 激活，128K | 官方仓库示例为 2 节点×8 GPU；支持 SGLang/vLLM/LMDeploy/TRT-LLM 等 | 超大多机；不要因 API 便宜就推断私有化便宜 |
| MiniMax-M2 | 230B 总/10B 激活 | 官方推荐 SGLang/vLLM/MLX；未给统一最低卡数 | Agent/代码候选，权重仍约 230B 总量 |
| Kimi K2 | 1T 总/32B 激活，128K | 官方推荐 vLLM/SGLang/KTransformers/TRT-LLM | 约 TB 级 FP8 权重的多机工程；优先托管/API |

Llama 4 采用自定义 Community License：700M 月活以上需另行取得许可，分发有 “Built with Llama” 等义务，且其使用政策对欧盟主体的多模态权利有额外限制；不是 Apache/MIT。[Llama 4 模型卡](https://github.com/meta-llama/llama-models/blob/main/models/llama4/MODEL_CARD.md) [Llama 4 许可](https://github.com/meta-llama/llama-models/blob/main/models/llama4/LICENSE) [使用政策](https://github.com/meta-llama/llama-models/blob/main/models/llama4/USE_POLICY.md)

### 2.5 推理框架建议

| 场景 | 默认建议 | 什么时候换 |
|---|---|---|
| 通用 NVIDIA 生产服务 | **vLLM** | 特定 MoE/推理 parser、前后缀解耦和极致吞吐时测 SGLang |
| DeepSeek/GLM/Kimi/MiniMax 等大型 MoE、Agent 推理 | **SGLang 与 vLLM 双测** | NVIDIA 深度优化且版本固定时测 TensorRT-LLM；厂商已有 LMDeploy 优化时也测 |
| 单机桌面/Apple Silicon/CPU | llama.cpp、MLX/MLX-LM、Ollama/LM Studio 作开发体验 | 生产高并发不要直接沿用桌面吞吐结论 |
| 华为昇腾 | 以模型官方适配的 MindIE/xLLM 版本为准 | 必须锁定算子、量化格式、上下文与并发配置复测 |
| 微调 | Llama-Factory / Swift / Axolotl / Unsloth 按模型支持选择 | 先做 RAG/提示/工具修复；只有稳定、可复用误差再 LoRA/SFT |

框架名字不是验收证据。必须记录：模型 commit、量化方式、框架版本、GPU/NPU 型号、TP/PP、KV cache dtype、最大上下文、并发数、prefix cache、采样参数和 chat template。

### 2.6 私有模型许可证清单

| 家族 | 官方许可结论 | 采购/法务动作 |
|---|---|---|
| Qwen 3 | 开放权重 Apache 2.0 | 保留 NOTICE/许可证；确认所下载 checkpoint 即该系列 |
| DeepSeek V3.1 | 仓库与权重 MIT；旧 V3 页面存在专用模型许可版本 | 以实际下载版本的 LICENSE 固化到制品库，不沿用旧系列结论 |
| GLM-4.5 系列 | 官方 README 声明模型 MIT、可商业与二次开发 | 把 checkpoint 许可证与代码许可证分别归档 |
| MiniMax-M2 | Modified MIT；达到 100M MAU 或 3000 万美元年经常性收入时需在界面显著展示 “MiniMax M2” | 法务核对品牌展示触发条件 |
| Kimi K2 | Modified MIT | 归档具体 LICENSE，核对派生与分发条款 |
| Llama 4 | 自定义 Community License + Use Policy | 审核 700M MAU、署名、模型命名、EU 多模态和可接受使用限制 |
| Gemma 3 | Gemma Terms | 单独法审；不要写成 OSI 开源许可 |
| Mistral | 逐 checkpoint 可能是 Apache 2.0、Modified MIT 或 MNPL 等 | 只按实际模型页/权重仓库判定，MNPL 不用于生产商用 |

## 3. 公有 API：如何选，而不是“哪家永远第一”

### 3.1 先做六项门槛审查

1. **数据条款**：输入/输出是否默认用于训练；日志保留多久；是否能 ZDR；文件、缓存、搜索、工具调用是否有例外。
2. **地域与跨境**：推理在哪个地域；能否指定区域；备份/日志/人工支持是否跨境；合同主体和 DPA 是否匹配项目。
3. **能力契合**：中文、结构化输出、函数调用、代码、图文/视频、长上下文、搜索与引用分别测，不用综合分代替。
4. **真实成本**：输出 token、推理 token、缓存写/读、长上下文溢价、工具/搜索/文件存储、失败重试全部计入“每个成功任务成本”。
5. **容量**：RPM/TPM、并发、批处理、峰值扩容、SLA、429 退避与配额升级；免费层速率不能代表生产。
6. **可替换性**：固定内部模型接口，业务代码不写死 provider；保留版本别名、回归集、双供应商降级和成本熔断。

### 3.2 截至快照日的官方条款重点

| 提供方 | 官方事实（2026-08-28 快照） | 工程结论 |
|---|---|---|
| OpenAI API | 官方默认不使用 API 商业数据训练；一般滥用监控日志最长 30 天，符合条件可申请 ZDR。GPT-5.6 官方分 Sol/Terra/Luna：标准处理且输入不超过 270K 时，Sol $4/$20、Terra $2/$12、Luna $0.20/$1.20（每百万输入/输出 token），均支持 1.05M 上下文；长上下文、缓存、工具与快速处理另计，费率与限额以模型页为准。[模型页](https://developers.openai.com/api/docs/models) [企业隐私](https://openai.com/enterprise-privacy/) [数据控制](https://platform.openai.com/docs/models/default-usage-policies-by-endpoint) | Terra 作平衡基线、Luna 走高量简单任务、Sol 只升级困难请求；含敏感数据前确认端点是否 ZDR 兼容 |
| Anthropic Claude API | 官方价格页显示 Sonnet 5 为 $2/$10、Opus 5 为 $5/$25 每 MTok；API 输入输出默认 30 天删除，ZDR 需协议且只覆盖约定产品。Claude 也可经 Bedrock/Google Cloud/Microsoft Foundry，区域路由和价格不同。[价格](https://platform.claude.com/docs/en/about-claude/pricing) [保留期](https://privacy.anthropic.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data) [ZDR 范围](https://privacy.anthropic.com/en/articles/8956058-i-have-a-zero-data-retention-agreement-with-anthropic-what-products-does-it-apply-to) | Sonnet 作为 Coding/Agent 平衡候选，Opus/Fable 只为难题升级；同一模型在不同云的区域、版本、SLA分别验收 |
| Google Gemini API | 付费服务不使用 prompt/response 改进产品；免费服务会用于改进且可能人工审阅。官方条款对可用地域、EEA/瑞士/英国付费使用有明确限制，并有 ZDR 专页。[条款](https://ai.google.dev/gemini-api/terms) [ZDR](https://ai.google.dev/gemini-api/docs/zdr) [价格](https://ai.google.dev/gemini-api/docs/pricing) [限额](https://ai.google.dev/gemini-api/docs/rate-limits) | 企业 POC 必须绑定付费 Cloud Project，不把免费 AI Studio 当敏感数据环境；适合长上下文/图文候选 |
| 阿里云百炼/Qwen | 官方说明按量 API 与 Token Plan 团队版不会用于模型训练、传输加密；个人 Token Plan/Coding Plan 条款不同。北京、弗吉尼亚、新加坡、法兰克福、东京地域的模型、价格、端点/API Key 不同。[产品说明](https://help.aliyun.com/zh/model-studio/what-is-model-studio) [价格](https://help.aliyun.com/zh/model-studio/model-pricing) | 国内中文项目最便于形成“境内地域 + 合同 + Qwen”的基线；不要混用个人/Coding Plan 的数据承诺 |
| DeepSeek API | 官方价格页：chat 为 $0.27 未命中输入/$1.10 输出，reasoner 为 $0.55/$2.19，均 64K（缓存命中另价）。2026 隐私政策覆盖 API，说明会收集输入用于服务改进/训练并允许选择退出，个人数据在中国处理和存储。[价格](https://api-docs.deepseek.com/quick_start/pricing-details-usd) [隐私政策](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html) [开放平台条款](https://cdn.deepseek.com/policies/en-US/deepseek-open-platform-terms-of-service.html) | 成本敏感、境内可接受场景可测；涉及商业秘密/敏感个人信息时先完成合同与退出机制核验，不能只看低价 |
| Kimi | 官方平台提供 OpenAI 兼容接口；当前模型与价格直接看平台实时页，型号迭代快。[API 概述](https://platform.kimi.com/docs/api/overview) [平台价格](https://platform.kimi.com/) | 长文/Agent/代码候选；固定版本并建立退役回归，不把聊天产品体验等同 API SLA |
| MiniMax | 官方按量页列出文本、缓存、语音/图像/视频等多种计费，M2.7 当前为 ¥2.1/¥8.4 每百万输入/输出 token，高速档另价。[按量计费](https://platform.minimaxi.com/docs/guides/pricing-paygo) | 高性价比 Agent 与多媒体候选；把高速档吞吐、输出长度和工具调用一并算成本 |
| Mistral | 官方模型目录同时含开放权重和 Premier API，价格、许可、生命周期与区域推理分开标识。[模型目录](https://docs.mistral.ai/models/) [模型选择/价格](https://docs.mistral.ai/inference/model-selection-guide) | 欧洲/多语言/私有部署可纳入；逐型号检查是否 retired 和许可证 |
| xAI | 官方价格页按短/长上下文、缓存、Batch 与工具调用分别计费；官方限额按 RPS/TPM 与累计消费 tier 变化，且可用性受地域/账户影响。[价格](https://docs.x.ai/developers/pricing) [限额](https://docs.x.ai/developers/rate-limits) [法律入口](https://x.ai/legal) | 有 Grok/实时工具特定需求时测试；企业数据使用、保留与地域必须以签署的 Enterprise 条款确认 |

> 价格是快照，不是承诺。网站展示币种、长上下文阈值、缓存、Batch、区域和专属吞吐都可能改变最终单价；上线前把官方价格页快照和合同价格一并归档。

### 3.3 推荐的公有 API 组合

#### 国内中文企业应用

- **主力**：在选定境内地域用 Qwen 当前平衡档跑 70%～90% 普通问答、抽取、RAG 与简单工具调用。
- **强模型升级**：GLM/Kimi/MiniMax/DeepSeek 中以本项目 POC 胜者承担难题、代码、长文或 Agent；不要四家全部常驻。
- **灾备**：至少一家不同云厂商，内部统一 OpenAI/Anthropic 兼容层，但必须处理工具 schema、思考内容和 token 计数差异。
- **敏感请求**：路由到内网模型；脱敏后的低风险请求才外发。

#### 国际产品与复杂 Agent/Coding

- **平衡主力**：GPT-5.6 Terra 与 Claude Sonnet 5 二选一作主力、另一家作 A/B 与灾备。
- **困难请求升级**：GPT-5.6 Sol 或 Claude Opus 5；只有 POC 显示成功率提升足以覆盖时延/费用才升级。
- **高量简单请求**：GPT-5.6 Luna 或经 POC 的低价国产/国际小模型。
- **超长图文**：Gemini 付费 API 与 GPT/Claude 做同任务比较；重点看 200K+ 成本、定位准确率和区域条款。

#### 为什么不推荐“所有请求都用最强档”

模型越贵不等于每个任务越省：更强模型可能用更少重试，也可能因推理/输出更长使总成本上升。正确指标是：

`每成功任务成本 = (全部输入 + 缓存 + 推理/输出 + 工具 + 重试费用) / 达标任务数`

## 4. 哪些结论来自榜单，哪些必须 POC

| 可以从公开榜单得到 | 不能从榜单直接得到，必须项目 POC |
|---|---|
| 模型在特定版本、提示、脚手架下的相对强项 | 本项目术语、权限、数据库 schema 和代码库上的正确率 |
| 是否值得进入候选池 | 是否能稳定产出符合接口约束的 JSON/SQL/工具参数 |
| 代码、工具、长上下文、视觉等大方向信号 | p50/p95 TTFT、总时延、并发、429、供应商故障恢复 |
| 已公开的成本/性能测试方法 | 实际输入输出比例、缓存命中、失败重试后的每成功任务成本 |
| 开放模型在某硬件配置下的官方参考 | 自己的 GPU/NPU、框架版本、量化、上下文、batch 下的吞吐与质量 |
| 安全/事实基准的已知薄弱面 | 行业责任、审批、人工复核、日志和监管是否满足上线条件 |

榜单用于**筛选 3～5 个候选**，POC 用于淘汰；许可证、数据协议和预算是上线门槛，三者不能相互替代。

## 5. 两周可完成的项目 POC

### 5.1 测试集

- 200～500 条脱敏真实任务，覆盖普通、长尾、对抗、空答案、超长输入和工具失败。
- 固定评分 rubric；事实类要求引用或可回查证据，Agent 类以最终状态/测试通过为准。
- 公有与私有使用同一业务输入，但记录各自 system prompt、工具说明和模板差异。

### 5.2 评分建议

| 维度 | 默认权重 | 验收指标例子 |
|---|---:|---|
| 业务任务成功 | 35% | exact match、专家 rubric、测试通过率 |
| 事实/引用与风险 | 15% | 有依据回答率、幻觉率、越权率 |
| 结构化输出/工具 | 15% | JSON schema 合法率、工具调用端到端成功率 |
| 时延 | 10% | p50/p95 TTFT、p95 完成时间 |
| 吞吐/稳定性 | 10% | 目标并发下 TPS、超时/429/5xx、24h 稳定性 |
| 每成功任务成本 | 10% | API 全费用或私有 TCO / 达标任务数 |
| 合规与可运维 | 5% | 地域、保留、审计、版本锁定、回滚、灾备 |

高风险领域应提高“事实/风险”和“合规”权重，降低纯速度权重。

### 5.3 最终决策门

1. 任一硬性合规条款不满足，直接淘汰。
2. 先选满足最低质量线的最便宜方案，不在未达标模型之间比价格。
3. 主力与灾备都通过同一回归集；切换时业务层不改代码。
4. 每月用固定回归集重跑；模型别名更新、价格变化、提示或工具 schema 变化都触发回归。

## 6. 私有化还是 API：TCO 决策式

私有化月成本至少包括：GPU/NPU 折旧或租金、冗余节点、CPU/内存/高速网络、存储、机房电力、推理与平台工程人力、监控安全、升级回归、闲置容量和故障损失。API 月成本至少包括：输入/输出/推理 token、缓存写读、文件与向量存储、搜索/代码执行等工具、重试、优先/保留吞吐和网络。

只有在以下条件同时成立时，超大模型私有化才通常合理：

- 数据外发不可接受或合同无法覆盖；
- 请求量长期稳定，集群利用率足够高；
- 量化后的业务质量已验证；
- 团队能维护多卡/多机、版本、监控和安全；
- 24～36 个月含人力的 TCO 仍优于 API/专属实例；
- 有第二模型/降级路径，不让单一权重成为故障点。

否则，先用公有 API 或云上专属实例完成产品验证，再按真实 token、并发和合规数据决定是否迁回，通常风险更低。

## 7. 官方来源索引（快照均为 2026-08-28）

- Qwen：<https://github.com/QwenLM/Qwen3>
- DeepSeek 开放模型与部署：<https://github.com/deepseek-ai/DeepSeek-V3>、<https://huggingface.co/deepseek-ai/DeepSeek-V3.1>
- GLM：<https://github.com/zai-org/GLM-4.5>
- MiniMax：<https://github.com/MiniMax-AI/MiniMax-M2>、<https://platform.minimaxi.com/docs/guides/pricing-paygo>
- Kimi：<https://github.com/MoonshotAI/Kimi-K2>、<https://platform.kimi.com/docs/api/overview>
- Llama：<https://github.com/meta-llama/llama-models/blob/main/models/llama4/MODEL_CARD.md>
- Gemma：<https://ai.google.dev/gemma/docs/core/model_card_3>
- Mistral：<https://docs.mistral.ai/models/>
- OpenAI：<https://developers.openai.com/api/docs/models>、<https://openai.com/enterprise-privacy/>
- Anthropic：<https://platform.claude.com/docs/en/about-claude/pricing>、<https://privacy.anthropic.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data>
- Google Gemini：<https://ai.google.dev/gemini-api/docs/pricing>、<https://ai.google.dev/gemini-api/terms>
- xAI：<https://docs.x.ai/developers/pricing>、<https://docs.x.ai/developers/rate-limits>
- 阿里云百炼：<https://help.aliyun.com/zh/model-studio/what-is-model-studio>、<https://help.aliyun.com/zh/model-studio/model-pricing>
