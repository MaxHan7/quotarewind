# Privacy and verification

The downloadable app is one HTML file. It does not need an account, API key, browser extension or background process. The file contains the code, icons, typefaces, synthetic sample and third-party notices.

## Verify before use

1. Download the ZIP or HTML from this repository's [Releases](https://github.com/MaxHan7/quotarewind/releases/latest). Compare its SHA-256 digest with the corresponding line of [SHA256SUMS.txt](SHA256SUMS.txt) for that version.
2. On Windows, use `Get-FileHash -Algorithm SHA256 -LiteralPath '.\QuotaRewind.html'` in PowerShell. On macOS use `shasum -a 256 QuotaRewind.html`. On Linux use `sha256sum QuotaRewind.html`.
3. You may turn off the network before opening the app. In the browser's network inspector, importing files, navigating and exporting work without a remote request. The document's content security policy sets `connect-src 'none'`.

## What the app reads

Only the files you select or drop, plus readings you enter. It reads lines locally to find supported usage events and quota snapshots. Unknown text is not rendered in the dashboard. Raw IDs are used temporarily for deduplication. Model and effort values are restricted to known labels.

Raw logs can include conversations, source code and credentials. Do not send them to us. Choose one account and workspace at a time. Close or refresh the app to discard the current analysis. Downloads and clipboard copies remain under your control.

## What can leave your machine

You decide whether to share an exported file or text. Exports include the selected time range, aggregate usage, model and plan labels when known, and selected observations. Relative time is available for single-period and interval reports. The comparison CSV and comparison notes contain UTC timestamps. Even a redacted usage pattern can be distinctive.

External sites, including GitHub, apply their own policies when you visit. GitHub issues are public. Please use invented examples and keep sensitive data out of feedback.
