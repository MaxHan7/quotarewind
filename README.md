# QuotaRewind

**Check how much local input each point of your Codex allowance covered. Compare periods and export one focused support report.**

[**Try the interactive demo**](https://quotarewind.golden-teal-7070.chatgpt.site/) · [Compare two periods](https://quotarewind.golden-teal-7070.chatgpt.site/#compare) · [Review a 5-minute drop](https://quotarewind.golden-teal-7070.chatgpt.site/app#en:cache)

[Download v1.0.0 · ZIP](https://github.com/MaxHan7/quotarewind/releases/latest/download/QuotaRewind-v1.0.0.zip) · [Single HTML file](https://github.com/MaxHan7/quotarewind/releases/latest/download/QuotaRewind.html) · [中文说明](README.zh-CN.md) · [Example report](sample-report.md)

**Already cloned this repository or used Code → Download ZIP on `main`?** Open **QuotaRewind.html** in the top folder after extraction. It is the same [verified file](SHA256SUMS.txt) as the v1.0.0 download. No installation or build step.

Use desktop Chrome or Edge and try the built-in sample. Free, no account, no API key. You can disconnect before opening the file. All analysis runs in your browser.

![QuotaRewind showing an illustrative 21 percentage point change and two other intervals](preview-en.png)

## Compare periods with the same model and effort

Open **Compare** in the built-in sample. The latest group shows 50,828 input tokens per percentage point, compared with 76,832 across the three earlier groups. Nine points are missing local activity. [Check how those nine points change the result](COMPARE.md) or [watch the 25-second report walkthrough](https://quotarewind.golden-teal-7070.chatgpt.site/tour-en.mp4).

## Review a specific drop

1. **Choose one account.** Import the relevant `rollout-*.jsonl` files from `~/.codex/sessions` on macOS or Linux, or `%USERPROFILE%\.codex\sessions` on Windows. For a custom Codex home, use its `sessions` folder. Alternatively, enter two **remaining** percentages from the same allowance period.
2. **Find the interval.** Switch between the five-hour and weekly windows when your account has both. Select a highlight or choose any two readings in the same period. Check overlapping sessions, large inputs, cache changes and gaps in local activity.
3. **Review before sharing.** Export that interval in English or Chinese as Markdown or JSON. Relative time removes exact dates. Compare earlier periods for the same model and effort, with UTC timestamps in comparison exports.

### What a 21-point change can tell you

In the synthetic sample, the balance moves from 78% to 57% in five minutes. There are two local usage records in that interval. One has a sharp fall in cache hits. That gives you a time window to investigate, but it does not tell you what the server charged.

![One sample interval with an aggregate hit rate and its underlying local observations](interval.png)

## Limits and privacy

- Local logs may miss cloud tasks, other devices and shared ChatGPT usage. Readings can be delayed or rounded. A gap means no matching entry was found in the selected files. Only the provider can verify the account ledger.
- Comparisons group adjacent, compatible readings with a known session, model, effort and reset. A baseline needs an earlier group with a drop of at least 20 percentage points. Differences in workload and cache behavior affect the result.
- The app uses no analytics SDK, account connection or server-side parsing. Raw prompts, paths, source text and response IDs are left out of the export. Review times, models and usage patterns before sharing.
- First release tested in desktop Chrome and Edge. Individual lines over 1 MiB are skipped and counted. If the file format has changed or a period has no usable readings, use manual entry.
- [Privacy and file verification](PRIVACY.md) · [Release checksums](SHA256SUMS.txt) · [Official usage guidance](https://developers.openai.com/codex/pricing/)

## Validation and feedback

We checked two session totals and 17 period groups against the author's CSV files in the [public evidence package for issue #69458](https://github.com/openai/codex/issues/69458). The selected measurements agreed across all 17 groups. That checks our arithmetic on one sample, not the provider's billing.

**Would batch reports, custom templates or weekly summaries save you time?** [Take the anonymous two-question poll](https://quotarewind.golden-teal-7070.chatgpt.site/#pricing). You can [browse all 14 example reports](https://quotarewind.golden-teal-7070.chatgpt.site/#pricing) or [download the sample ZIP](https://quotarewind.golden-teal-7070.chatgpt.site/QuotaRewind-batch-sample.zip). QuotaRewind 1.0 is free. No checkout or sign-up.

**What did you still have to do by hand?** If you got stuck, tell us which step stopped you. [Share feedback in English](https://github.com/MaxHan7/quotarewind/issues/new?template=feedback.yml) using a description or made-up numbers. GitHub issues are public. Keep real logs, screenshots, credentials, identifying paths, personal information and customer code out of your post.

This repository contains the built offline app, guides and a sample verification script. QuotaRewind is an independent utility, unaffiliated with OpenAI.
