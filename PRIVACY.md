# Privacy and verification

The downloadable app is one HTML file. It does not need an account, API key, browser extension or background process. The file contains the code, icons, typefaces, synthetic sample and third-party notices.

## Verify before use

1. Get the release ZIP or HTML from [Releases](https://github.com/MaxHan7/quotarewind/releases/latest). For a clone or **Code → Download ZIP** on `main`, use the top-level HTML file. Compare the extracted HTML against the HTML entry in [SHA256SUMS.txt](SHA256SUMS.txt) for that version. The ZIP entry applies only to the named release ZIP. GitHub's archive of the whole repository also contains guides and examples.
2. On Windows, use `Get-FileHash -Algorithm SHA256 -LiteralPath '.\QuotaRewind.html'` in PowerShell. On macOS use `shasum -a 256 QuotaRewind.html`. On Linux use `sha256sum QuotaRewind.html`.
3. You may turn off the network before opening the app. In the browser's network inspector, importing files, navigating and exporting work without a remote request. The document's content security policy sets `connect-src 'none'`.

## Using the website

The hosted version loads over the internet. Its hosting provider can process normal web requests and add browser checks. The landing page counts selected opens, sample launches and downloads by day, language and action. The app’s counters skip these actions if the browser sends DNT or GPC. The comparison calculator uses the entered numbers within the page. Opening the report preview requests a fixed set of synthetic reports from this site. Switching reports or languages uses the downloaded sample in memory. The optional survey records aggregate counts by day, language and the two selected options. These counters do not store personal identifiers, logs or report contents. They count actions, not unique people.

For sensitive sessions, verify the downloaded ZIP, disconnect and open the HTML locally. The checksums apply to the release files. A browser’s saved copy of the hosted page can differ.

## What the app reads

Only the files you select or drop, plus readings you enter. It reads lines locally to find supported usage events and quota snapshots. Unknown text is not rendered in the dashboard. Raw IDs are used temporarily for deduplication. Model and effort values are restricted to known labels.

Raw logs can include conversations, source code and credentials. Do not send them to us. Choose one account and workspace at a time. Close or refresh the app to discard the current analysis. Downloads and clipboard copies remain under your control.

## What can leave your machine

You decide whether to share an exported file or text. Exports include the selected time range, aggregate usage, model and plan labels when known, and selected observations. Relative time is available for single-period and interval reports. The comparison CSV and comparison notes contain UTC timestamps. Even a redacted usage pattern can be distinctive.

External sites, including GitHub, apply their own policies when you visit. GitHub issues are public. Please use invented examples and keep sensitive data out of feedback.
