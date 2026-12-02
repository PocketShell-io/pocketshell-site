# PocketShell Search Console review for December 2 2026

Prioritize the authorized_keys guide, then diagnose the mobile SSH guide's weaker rankings, then improve SSH config examples. The latest complete 28-day report has 1,882 impressions and 9 clicks. Compared with the preceding 28 days, impressions increased 109.1%, but clicks fell from 13 to 9. More visibility has not yet produced more search visits.

## Source and reporting scope

Captured December 2 2026 from the [PocketShell domain performance report](https://search.google.com/search-console/performance/search-analytics?resource_id=sc-domain%3Apocketshell.io&metrics=CLICKS%2CIMPRESSIONS%2CCTR%2CPOSITION&num_of_days=28&compare_date=PREV). Property: sc-domain:pocketshell.io. Search type: Web (text), as labelled in the UI. Current period: November 3–30 2026 inclusive. Comparison: October 6–November 2 2026 inclusive. Both are complete, nonoverlapping 28-day windows, confirmed in the date dialog. Last update: 3.5 hours before capture. There were no query, page, country, device, search appearance or table row filters during collection. All four metrics were enabled; 250 rows per page exposed all 111 current-period queries. Comparison mode exposed 170 rows across both periods.

| Metric | October 6–November 2 | November 3–30 | Change |
|---|---:|---:|---:|
| Property impressions | 900 | 1,882 | +982 (+109.1%) |
| Property clicks | 13 | 9 | -4 (-30.8%) |
| CTR as displayed | 1.4% | 0.5% | -0.9 percentage points |
| Average position | 26.0 | 30.2 | 4.2 positions worse |

The exact impression total, 1,882, comes from the metric's title attribute; the compact display reads 1.88k. Average position and CTR are Google's rounded aggregates. Query mix changes can affect aggregate position, so it is not evidence that every page lost rankings. No cause is established for the changes.

The 111 disclosed current-period rows total 454 impressions and 1 click (24.1% of property impressions). The remaining 1,428 impressions and 8 clicks cannot be assigned to disclosed queries. Google omits anonymized queries from tables while including them in chart totals, and reporting limits can also contribute; see [Google's explanation](https://support.google.com/webmasters/answer/17011259?hl=en). These counts measure appearances of PocketShell, not market search volume. The sole disclosed click is `putty for ios`, with 1 impression and displayed average position 83; do not infer a stable conversion opportunity from one observation.

## Changes in relevant queries

All queries below have zero clicks in both periods. Impressions and positions are compared within the same property and search type. A dash means not disclosed in the previous-period comparison, not proof of no searches.

| Query | Previous impressions | Current impressions | Previous position | Current position |
|---|---:|---:|---:|---:|
| ssh authorized_keys | 19 | 56 | 32.3 | 12.2 |
| authorized keys ssh | 10 | 13 | 52.3 | 21.5 |
| ~/.ssh/authorized_keys | 1 | 10 | 11.0 | 9.5 |
| /.ssh/authorized_keys | 1 | 9 | 10.0 | 9.7 |
| authorized_keys comment | 2 | 3 | 2.0 | 9.7 |
| ssh config | 29 | 32 | 87.2 | 91.1 |
| ssh from ipad | 4 | 7 | 10.8 | 42.1 |
| ssh on ipad | 1 | 5 | 11.0 | 55.0 |
| receive packet type 51 ssh | — | 11 | — | 62.3 |

The [October 16 snapshot](search-console-2026-10-16.md) requested September 17–October 14, but its chart covered only September 23–October 14. The [October 2 baseline](search-console-2026-10-02.md) used last 3 months with shorter displayed coverage. Neither is used to calculate the equal-period percentages above. October 31 and November 18 collections were blocked by browser access; there is no intervening verified snapshot. Comparisons above were retrieved live today for both periods, rather than backfilled from those older notes.

## Updated editorial priorities

1. **authorized_keys first.** Improve `/blog/ssh-authorized-keys-hardening/` around a direct answer, server-side file location, setup, permissions and comments. `ssh authorized_keys` now has 56 impressions at 12.2, and the two path variants have 19 impressions combined near positions 9.5–9.7. Add concise answers for observed syntax/comment and reload/restart questions after verifying OpenSSH behavior. Keep the existing hardening material and URL; use internal links from config and mobile guides. Verify query-to-page associations before editing public copy; these are proposed article targets, not newly confirmed associations.
2. **Mobile SSH second, with diagnosis before title changes.** `ssh from ipad` moved from 10.8 to 42.1 and `ssh on ipad` from 11.0 to 55.0, although each sample remains small. Check landing pages, indexing/canonical state and device/country mix, then improve the guide's upfront native-app/browser choice and key setup. `ssh client for ipad` has 3 impressions at 19.3 and `openssh ipad` has 2 at 8.5; useful supporting intent, not grounds for separate competing articles. Distinguish connecting from an iPhone from hosting an SSH server on it: `iphone ssh server`, `ssh to iphone` and `how to ssh into iphone` may express the latter intent.
3. **SSH config examples third.** Broad `ssh config` has 32 impressions at 91.1 and `ssh config file example` has 7 at 83.0. Make existing copyable examples and create/edit/location explanations easier to find. Do not divert effort to a broad-term rewrite ahead of the stronger authorized_keys opportunity. Treat the one-impression `linux ssh config location` at position 10 as tentative.
4. **Troubleshooting and agent terms stay on watch.** The newly disclosed `receive packet type 51 ssh` has 11 impressions at 62.3: inspect its landing page and strengthen an existing public-key troubleshooting section if relevant. `agent multiplexer` (3 impressions, 68.0), `ai multiplexer` (1, 11.0), `multiplexer ai` (1, 16.0) and `ai agent ssh` (1, 27.0) remain small samples. Keep PocketShell's human-access positioning and Hub's orchestration ownership explicit; these observations do not justify promises of managed agent orchestration.

Exclude `ipgfhome ash console table` from SSH keyword priorities. It has 59 impressions at position 3.1 and no clicks, and its landing page was verified as `/blog/ssh-from-ipad-iphone/` through the query-filtered Pages table. Its wording suggests unrelated furniture intent; do not optimize for it or count its impressions as SSH interest. `what should i get` and `going with option 2` are also ambiguous and should not become content targets. Preserve all rows below for auditability.

No public site content changed. Next collection should again record exact complete 28-day windows and compare with the preceding nonoverlapping 28 days; separately retain dated snapshots and any later article revision dates. Track clicks and CTR alongside relevant-query impressions so irrelevant visibility does not drive editorial decisions.

## All current-period disclosed queries

| Query | Clicks | Impressions | CTR | Average position |
|---|---:|---:|---:|---:|
| putty for ios | 1 | 1 | 100% | 83.0 |
| ipgfhome ash console table | 0 | 59 | 0% | 3.1 |
| ssh authorized_keys | 0 | 56 | 0% | 12.2 |
| ssh config | 0 | 32 | 0% | 91.1 |
| ssh ipad | 0 | 17 | 0% | 41.2 |
| ssh authorized keys | 0 | 14 | 0% | 47.8 |
| authorized keys ssh | 0 | 13 | 0% | 21.5 |
| ssh iphone | 0 | 12 | 0% | 59.0 |
| ssh client ipad | 0 | 11 | 0% | 51.5 |
| receive packet type 51 ssh | 0 | 11 | 0% | 62.3 |
| ~/.ssh/authorized_keys | 0 | 10 | 0% | 9.5 |
| /.ssh/authorized_keys | 0 | 9 | 0% | 9.7 |
| ssh config file | 0 | 9 | 0% | 93.6 |
| ipad ssh | 0 | 8 | 0% | 50.4 |
| .ssh/authorized_keys | 0 | 7 | 0% | 20.3 |
| ssh from ipad | 0 | 7 | 0% | 42.1 |
| ios ssh | 0 | 7 | 0% | 43.3 |
| ssh from iphone | 0 | 7 | 0% | 50.6 |
| iphone ssh | 0 | 7 | 0% | 52.0 |
| ssh config file example | 0 | 7 | 0% | 83.0 |
| authorized_keys | 0 | 6 | 0% | 20.2 |
| ssh on ipad | 0 | 5 | 0% | 55.0 |
| authorized keys | 0 | 5 | 0% | 56.6 |
| ssh configuration | 0 | 5 | 0% | 73.8 |
| ssh config example | 0 | 5 | 0% | 86.4 |
| ssh for ios | 0 | 4 | 0% | 51.8 |
| authorized_keys comment | 0 | 3 | 0% | 9.7 |
| ssh client for ipad | 0 | 3 | 0% | 19.3 |
| ssh into mac from iphone | 0 | 3 | 0% | 35.7 |
| ssh key ipad | 0 | 3 | 0% | 39.7 |
| ssh app ipad | 0 | 3 | 0% | 42.7 |
| ssh on iphone | 0 | 3 | 0% | 52.7 |
| ssh for ipad | 0 | 3 | 0% | 63.3 |
| agent multiplexer | 0 | 3 | 0% | 68.0 |
| config file ssh | 0 | 3 | 0% | 90.0 |
| openssh ipad | 0 | 2 | 0% | 8.5 |
| ssh autorized keys | 0 | 2 | 0% | 10.0 |
| .ssh authorized_keys | 0 | 2 | 0% | 10.5 |
| authorised keys | 0 | 2 | 0% | 10.5 |
| do i need to restart ssh after changing authorized_keys | 0 | 2 | 0% | 11.0 |
| openssh authorized_keys | 0 | 2 | 0% | 18.5 |
| ssh authorized | 0 | 2 | 0% | 19.5 |
| authorized_keys ssh | 0 | 2 | 0% | 22.5 |
| ssh authorized_keys file | 0 | 2 | 0% | 23.0 |
| ios ssh client | 0 | 2 | 0% | 34.0 |
| ssh to iphone | 0 | 2 | 0% | 40.5 |
| authorized key | 0 | 2 | 0% | 53.5 |
| ipad ssh client | 0 | 2 | 0% | 71.0 |
| config file for ssh | 0 | 2 | 0% | 87.0 |
| ssh ssh client config file example | 0 | 2 | 0% | 90.0 |
| ssh ssh config | 0 | 2 | 0% | 91.5 |
| /.ssh/config | 0 | 2 | 0% | 97.0 |
| pocket shell os | 0 | 1 | 0% | 1.0 |
| what should i get | 0 | 1 | 0% | 4.0 |
| pocketssh | 0 | 1 | 0% | 6.0 |
| ssh authorized_keys comment | 0 | 1 | 0% | 7.0 |
| authorized key ssh | 0 | 1 | 0% | 8.0 |
| authorized_keys syntax | 0 | 1 | 0% | 9.0 |
| comments in authorized_keys | 0 | 1 | 0% | 9.0 |
| ssh trusted keys | 0 | 1 | 0% | 9.0 |
| authorised_keys | 0 | 1 | 0% | 10.0 |
| linux ssh config location | 0 | 1 | 0% | 10.0 |
| root ssh authorized_keys | 0 | 1 | 0% | 10.0 |
| ssh authorized_keys from | 0 | 1 | 0% | 10.0 |
| ssh client iphone | 0 | 1 | 0% | 10.0 |
| ai multiplexer | 0 | 1 | 0% | 11.0 |
| can you ssh from iphone | 0 | 1 | 0% | 11.0 |
| chmod authorized_keys | 0 | 1 | 0% | 11.0 |
| how to add ssh key to authorized_keys | 0 | 1 | 0% | 11.0 |
| how to ssh from iphone | 0 | 1 | 0% | 11.0 |
| how to ssh into iphone | 0 | 1 | 0% | 11.0 |
| ssh for iphone | 0 | 1 | 0% | 11.0 |
| ssh reload authorized_keys | 0 | 1 | 0% | 11.0 |
| ssh terminal ios | 0 | 1 | 0% | 11.0 |
| putty ipad | 0 | 1 | 0% | 15.0 |
| going with option 2 | 0 | 1 | 0% | 16.0 |
| multiplexer ai | 0 | 1 | 0% | 16.0 |
| ssh ios | 0 | 1 | 0% | 20.0 |
| authorized_keys in ssh | 0 | 1 | 0% | 23.0 |
| ssh authorized_keys restrict | 0 | 1 | 0% | 26.0 |
| ai agent ssh | 0 | 1 | 0% | 27.0 |
| authorized keys command | 0 | 1 | 0% | 35.0 |
| ssh config host wildcard | 0 | 1 | 0% | 38.0 |
| authorized hosts ssh | 0 | 1 | 0% | 43.0 |
| authorized_keys example | 0 | 1 | 0% | 44.0 |
| iphone ssh server | 0 | 1 | 0% | 44.0 |
| ssh server config location | 0 | 1 | 0% | 45.0 |
| authorized_keys file format | 0 | 1 | 0% | 48.0 |
| default ssh config | 0 | 1 | 0% | 48.0 |
| putty ios | 0 | 1 | 0% | 50.0 |
| tmux sesh | 0 | 1 | 0% | 56.0 |
| authorized_keys file | 0 | 1 | 0% | 57.0 |
| ssh app for iphone | 0 | 1 | 0% | 61.0 |
| ssh authorizedkeys | 0 | 1 | 0% | 62.0 |
| windows ssh config file example | 0 | 1 | 0% | 66.0 |
| ssh in iphone | 0 | 1 | 0% | 68.0 |
| ssh app iphone | 0 | 1 | 0% | 71.0 |
| ssh config file examples | 0 | 1 | 0% | 76.0 |
| sample ssh config file | 0 | 1 | 0% | 79.0 |
| ssh config file user | 0 | 1 | 0% | 80.0 |
| example ssh config file | 0 | 1 | 0% | 82.0 |
| ssh config examples | 0 | 1 | 0% | 83.0 |
| openssh config file | 0 | 1 | 0% | 84.0 |
| ssh config remotecommand | 0 | 1 | 0% | 84.0 |
| user ssh config | 0 | 1 | 0% | 90.0 |
| ssh configuration file | 0 | 1 | 0% | 91.0 |
| config ssh | 0 | 1 | 0% | 94.0 |
| ssh-config | 0 | 1 | 0% | 94.0 |
| ssh configs | 0 | 1 | 0% | 95.0 |
| ssh client config files | 0 | 1 | 0% | 96.0 |
| sshd conf | 0 | 1 | 0% | 98.0 |
