# QuotaRewind · Codex 额度复盘

对照同模型、同推理强度的历史周期，看看每消耗一个百分点对应多少本机输入。也可只输入两次剩余额度，生成中英文复盘说明。

[**在线试用**](https://quotarewind.golden-teal-7070.chatgpt.site/zh) · [输入两期数据](https://quotarewind.golden-teal-7070.chatgpt.site/zh#compare) · [查看五分钟示例](https://quotarewind.golden-teal-7070.chatgpt.site/app#zh:cache) · [在线预览 14 份模拟报告和匿名反馈](https://quotarewind.golden-teal-7070.chatgpt.site/zh#pricing)

[下载离线版 ZIP](https://github.com/MaxHan7/quotarewind/releases/latest/download/QuotaRewind-v1.0.0.zip) · [直接下载 HTML](https://github.com/MaxHan7/quotarewind/releases/latest/download/QuotaRewind.html) · [English](README.md) · [中文报告示例](sample-report.zh-CN.md)

**如果已经克隆仓库，或在 `main` 分支点了 Code → Download ZIP**，解压后用桌面版 Chrome 或 Edge 打开顶层目录里的 **QuotaRewind.html**。它与 v1.0.0 发行版的单文件[校验值](SHA256SUMS.txt)一致，无需安装、编译或再次下载。

应用内含演示数据，免费使用，无需密钥或账号。可以先断开网络再打开。

![QuotaRewind 中文版合成示例](preview-zh.png)

## 使用步骤

1. 选择同一账号、同一工作区的 `rollout-*.jsonl` 日志。Windows 可在资源管理器中输入 `%USERPROFILE%\.codex\sessions`。macOS 或 Linux 可打开 `~/.codex/sessions`。如果设置了 `CODEX_HOME`，请使用该目录下的 `sessions`。
2. 没有日志时，手工输入同一周期内两次**剩余**百分比。根据自己的账户选择短时或每周窗口。
3. 在重点时段查看前后余额、本机输入量、缓存变化和多会话活动。也可以在区间明细中自选两个读数。
4. 生成中文或英文 Markdown、JSON 说明。向外分享前请复核，公开讨论时建议切换到相对时间。周期对比和 CSV 使用 UTC。
5. 数据只在当前页面处理。原始聊天、文件路径、代码和原始 ID 不会写入报告。时间、模型和使用模式仍可能识别个人，请自行判断是否适合分享。

## 核对历史周期

打开内置示例的「周期对比」。最近一组每个百分点对应 50,828 个输入词元，历史三组为 76,832。最近一组有 9 个百分点没有匹配到本机用量。[查看这 9 点对结论的影响](COMPARE.md#中文步骤) 或[观看 25 秒中文报告演示](https://quotarewind.golden-teal-7070.chatgpt.site/tour-zh.mp4)。

## 如何理解

示例中，5 分钟内剩余额度从 78% 到 57%，下降 21 个百分点。同期出现了两条本机记录，其中一次缓存命中率下降。可以据此排查这个时段，但无法直接判断服务端扣费原因。

每条超过 1 MiB 的记录会跳过并计数。缺少本机记录还可能与没有导入其他文件、云任务、其他设备或共享额度有关。请以[官方用量说明](https://developers.openai.com/codex/pricing/)和账户信息为准。

我们对照了 [GitHub #69458 的公开脱敏样本](https://github.com/openai/codex/issues/69458)。两份会话合计和 17 组比较的所选指标与作者的计算结果一致。这个结果只验证了一份样本的统计过程。

想看批量导出的效果，可以[下载包含 14 份示例报告的样包](https://quotarewind.golden-teal-7070.chatgpt.site/QuotaRewind-batch-sample.zip)。目前工具包尚未开售。

## 使用反馈

**做完报告后，还有哪一步需要手动处理？** 如果中途卡住了，也可以只写停在哪一步。[用中文反馈](https://github.com/MaxHan7/quotarewind/issues/new?template=feedback-zh.yml)时，请用文字或虚构数字说明。GitHub 反馈会公开显示，请勿上传真实日志、截图、密钥、代码或私人信息。

只想反馈价格和功能偏好，可以[回答两道匿名选择题](https://quotarewind.golden-teal-7070.chatgpt.site/zh#pricing)，无需登录。

本仓库用于分发工具和说明，QuotaRewind 是独立产品，与 OpenAI 无隶属关系。
