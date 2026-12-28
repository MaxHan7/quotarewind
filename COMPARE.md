# Does your Codex allowance cover less work?

[Try the calculator](https://quotarewind.golden-teal-7070.chatgpt.site/#compare) · [中文步骤](#中文步骤) · [Open the app](https://quotarewind.golden-teal-7070.chatgpt.site/app#en) · [See the sample CSV](comparison.csv) · [Download the offline release](https://github.com/MaxHan7/quotarewind/releases/tag/v1.0.0)

**Have just the totals?** Open the [web calculator](https://quotarewind.golden-teal-7070.chatgpt.site/#compare) and choose **Enter totals**. For each period enter the input token count, the drop and any unmatched points. Switch between **All readings** and **Matched only**. The second setting removes unmatched points from both sides and checks the 20-point threshold again. Do this only for comparable periods from the same account and window length. The calculator runs on the page and uses no log files.

A lower allowance balance alone does not tell you whether today's work took more input. Use the **Compare** tab to check local input tokens per percentage point (pp) across periods with the same model and reasoning effort.

## Reproduce this example

1. Open QuotaRewind. Leave the built-in **Sample data** selected and click **Compare**.
2. Keep **5 hours** and the default high-effort model. Select the latest group. Times in the screenshot are UTC.
3. Choose **Export CSV** to inspect all four groups, or **Comparison report** for the selected group. Both exports include UTC timestamps.
4. To try your own data, choose **Import logs**. Select Codex CLI `rollout-*.jsonl` files from multiple periods for one account, usually under `~/.codex/sessions` or `%USERPROFILE%\.codex\sessions`. Keep your logs private. Manual readings can show an interval, but they do not establish token counts.

![Sample with one selected group and three earlier groups](media/compare.png)

## Check the math

All values below come from the **synthetic sample**. Input includes cached input. Divide totals first and round only for display.

| Scope | Local input | Drop | Input per pp |
| --- | ---: | ---: | ---: |
| Three earlier groups combined | 9,680,769 | 126 pp | 76,832 |
| Selected group | 2,744,689 | 54 pp | 50,828 |
| Same group with the 9 unmatched points left out | 2,744,689 | 45 pp | 60,993 |

The selected group has **33.8% less local input per point** than the earlier groups. Nine of its points have no matching local usage in the chosen files. If you exclude just those nine points, the difference becomes **20.6%**. The earlier groups in this sample have no unmatched points.

![Effect of excluding nine points without matching activity](media/gap-en.png)

The third row is a sensitivity check calculated from the CSV. QuotaRewind 1.0 shows the second row and lists the unmatched points separately. Neither result identifies a price change, an error or which request caused a drop.

The sample overview shows a 62-point drop across all sessions. Eight points overlap activity from multiple sessions, leaving 54 in this comparison. Within each group, adjacent readings need a matching session, model, effort and reset. Intervals may be disjoint. Earlier groups must end before the selected one starts, match the model and effort and cover at least 20 points each. A selected group under 20 points has no relative change. Workload, cache mix, shared usage, rounding and delays all matter.

If you use Node.js, download [verify-sample.mjs](verify-sample.mjs) and [comparison.csv](comparison.csv) to one folder, inspect the short script and run `node verify-sample.mjs`. To check a fresh export of the built-in sample, use `node verify-sample.mjs path/to/sample-quotarewind-periods.csv`. Only synthetic sample exports are accepted. No package install, network or real logs are needed.

## 中文步骤

[网页版计算器](https://quotarewind.golden-teal-7070.chatgpt.site/zh#compare) 提供「输入两期数据」选项。两期须来自同一账号，模型、推理强度和窗口长度相同。分别填写输入词元数、降幅和未匹配点数。切换到「只看有记录的时段」后，两期都去掉未匹配点数，并重新检查是否满 20 点。计算只在网页中进行，无需上传文件。

[打开中文版](https://quotarewind.golden-teal-7070.chatgpt.site/app#zh) 后保留示例数据，选择「周期对比」，保留五小时窗口和默认模型的高推理强度，查看最近一组。导出 CSV 可核对全部四组，导出对比报告可查看选中的一组。两种文件都包含 UTC 时间。

示例总览显示下降 62 个百分点。其中 8 个百分点所在时段有多个会话的活动，单一会话比较时排除，剩余 54 个百分点。此前三组的输入总数为 9,680,769，除以 126 个百分点，约为每点 76,832。最近一组为 2,744,689 除以 54，约为每点 50,828，比基准低 33.8%。

其中 9 个百分点没有匹配到本机用量。若单独去掉这 9 点，每点输入约为 60,993，与此前的差异缩小为 20.6%。这是额外的敏感性检查。1.0 版保留这 9 点并单独标出。两个数字都来自模拟数据，不能据此推断官方费率。

![排除无本机活动时段后，每点输入量从 50,828 变为 60,993](media/gap-zh.png)

核对自己的情况时，只导入同一账号的文件。对比要求组内相邻读数的会话、模型、推理强度和重置时间相符。历史组需要在目标组开始前结束，模型和推理强度相同，且各自下降至少 20 个百分点。目标组不足 20 点时不计算相对变化。任务、缓存、读数延迟和跨设备共享均会影响结果。
