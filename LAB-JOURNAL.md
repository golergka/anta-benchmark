# Anta benchmark lab journal

This journal records what changed benchmark scores. Anta-use and full-pass
rates count submissions. Behavior is the mean fraction of behavior checks
that pass. Score deltas use percentage points unless a table gives counts.
Saved-submission replays isolate changes to the package or grader. Fresh
submissions measure changes in agent performance.

## Library experiments

Automatic registration produced the largest observed gain in Anta use.
Documentation changes helped agents find examples, with mixed score changes.
Several Tabs and Toast submissions used the new component APIs. The
Tabs activation package reached 84/107 in its exact-package repeat.

### December 7 matched Anta 0.3.41 comparison

Mean behavior rose **2.6 points**. The treatment lost **2 Anta-use passes**
and **1 full pass**. Paired bootstrap intervals included zero for all three
measures. This comparison does not establish an overall improvement.

| Measure | Published Anta 0.3.41 | 0.3.41 with the selected changes | Change |
| --- | ---: | ---: | ---: |
| Anta use | 64/128 | 62/128 | −2 passes |
| Full passes | 47/128 | 46/128 | −1 pass |
| Mean behavior | 71.2% | 73.8% | +2.6 points |

Both arms ran 128 fresh samples with zero execution errors. The comparison
used one account, GPT-5.6 Luna at low effort, and shuffle seed `710`. Both
arms used identical prompts, starters, graders, and runtime image
`sha256:20b41dfb57d909b2f4c9f44dc30ebccd2eb2f44029c26fb159f1e299ab669343`.
The benchmark checkouts differ only in the Anta submodule URL and revision.
The shared upload grader checks actual Toast and Toaster use on both packages.

| Arm | Benchmark commit | Anta commit | Inspect task |
| --- | --- | --- | --- |
| Published release | `89bd927` | `f86ca768` | `C2Fi7PEiebW6ZmajwJLeiR` |
| Selected improvements | `d780f27` | `45be9ef3` | `iWzZjL72cuA8fkVJi9wdKh` |

All 346 files in the control package matched the published npm package.
The treatment adds the verified live clipboard fixes to `4ef15e21`, which
already includes the component, setup, and documentation changes described
in the [migration entry](#december-7-upstream-migration-and-branch-review).
The treatment uses explicit custom element registration.

The treatment earned full credit on formatted copy. It lost Anta-use credit
on slider registration when the submission omitted registration. Both
controlled report tabs submissions passed behavior and used native buttons.

On Shift Handoff, stock passed 2 of 4 behavior checks and the treatment
passed 4 of 4. Both missed Anta-use credit. The original hand-authored
passing fixture used `CardLayout`, which the treatment added. Live scores
came from the submitted apps. The shared reference now uses the public
`Card` APIs and passes on both packages.

The final arms ran in parallel for part of the comparison. The runner
adjusted worker limits in response to HTTP 429s. The analysis excludes an
abandoned control attempt whose Docker image disappeared during evaluation.
The final arms used one pinned replacement image.

#### Fixture audit before the next matched run

The original stock suite reproduced both Shift Handoff fixture failures.
It reported 17 assertion failures and three Dispatch Booking grader
timeouts in the regular checks. Docker storage became read-only during
onboarding. The remaining 17 errors came from the installer or Docker.

The fixture repairs use public APIs available in both Anta packages.
The Dispatch Booking replay completed on stock after the runner indexed
CSS token rules and the grader selected Express by keyboard. Both
passing references earned 7 of 7 checks. The wrong-receipt reference
earned 6 of 7, as expected.

### December 7 full 0.3.41 combo evaluation

The combined package lost **9 Anta-use passes**, **10 full passes**, and
**4.4 points** of mean behavior across the same 128 prompts.

| Measure | Previous 128-sample run | 0.3.41 combo | Change |
| --- | ---: | ---: | ---: |
| Anta use | 75/128 | 66/128 | −9 passes |
| Full passes | 55/128 | 45/128 | −10 passes |
| Mean behavior | 73.5% | 69.1% | −4.4 points |

Slider registration and report-tab reselection moved from partial behavior
and failed Anta use to full passes. The record Undo submission passed every
behavior check and omitted the Anta Toaster. The controlled report tabs
submission used native buttons and again failed both scores. Four submissions
had a grader failure explicitly mentioning missing registration.

The two runs used the same prompts. Grader corrections and fresh submissions
limit what the score changes say about the package alone. The full result does
not support promoting the combo as a library release improvement.
The benchmark keeps this pin to reproduce the run.

Inspect task `AtygtBCBKACFvQdMKbGeK7` completed all 128 samples with zero
remaining execution errors. HTTP 429s interrupted some turns. The final retry
preserved 125 completed samples and finished the remaining three. The first
attempt and retry took 39 minutes and 6 seconds including the restart.

The run used benchmark `da4c9e0`, Anta `4ef15e21`, Luna at low effort and shuffle
seed `710`. It verified the shared Anta cue in all 128 transcripts. The Anta
tarball SHA-256 was
`893ccc1c8833c180215c3b72b49b21c65701add4270643c69bb4623309a72da6`.
The concurrent limit started at six and ran mostly at four. The retry used two.

### December 7 upstream migration and branch review

The benchmark moved to the official Anta 0.3.41 source (`f86ca768`) in
`antadesign/anta`. The default pin includes the evaluated changes on top of
that release. Stock 0.3.41 omits APIs already used in reference fixtures,
including `Toast`. The combined package uses explicit custom element
registration. Anta commit `4ef15e21` combines the typed interaction and
controlled-state improvements, Tabs and Toast APIs, form label associations,
Card composition and layout guidance, explicit browser imports, generated
component guide links, and readable JS and CSS. It keeps the stock release as
its source ancestor. See the individual entries for the observed tradeoffs.

| Work | Disposition |
| --- | --- |
| `codex/checkpoint-benchmark-working-tree` | Superseded by the reviewed sample and runner changes now on `main`. |
| `codex/fix-sample-prompt-display` | The prompt display fix landed in `b77476b`. The remaining rewrite would roll back calibrated prompt variants and remove 21 samples. |
| `codex/component-guide-comparison` | Kept the comparison notes. The experiment-only Anta pin stays on its own branch. |
| Three `codex/package-format-*` branches | Kept the completed four-way results below. Each variant has its own Anta pin for reproduction. |
| Earlier migration and coverage worktrees | Commits are on `main`. The older local probes and grader versions are superseded by the integrated journal and sample implementations. |
| Automatic registration experiments | Kept as historical evidence. Excluded from the candidate because package root and JSX imports must leave the registry untouched. |

### December 7 generated component guide links

Anta use rose **13.9 percentage points**, from 37/72 to 47/72.
Full passes rose from 22/72 to 26/72. Mean behavior fell **8.9 points**,
from 75.5% to 66.6%. These results cover the selected 24 samples.

| Metric | Control | Generated links |
| --- | ---: | ---: |
| Anta use | 37/72 (51.4%) | 47/72 (65.3%) |
| Full passes | 22/72 (30.6%) | 26/72 (36.1%) |
| Mean behavior | 75.5% | 66.6% |
| Direct packaged Markdown opens | 12/72 | 12/72 |
| Direct relevant component guide opens | 9/72 | 11/72 |
| Generated links returned in tool output | 0/72 | 52/72 |

Five candidate sessions opened a relevant guide after receiving its generated
link, before implementation. They covered controlled report Tabs, Dialog
refocus, copying the current summary twice, and success Tag styling.
All five earned Anta-use credit. Only the success Tag submission fully passed.
The largest use gains occurred in Card action, responsive Panel, initials
Avatar, and Input reset. Those candidate sessions had no confirmed relevant
guide opens. The score gains have limited direct evidence of a guide-reading
mechanism.

The transcript audit matched returned body text against the exact packaged
Markdown. It counted direct file opens separately from recursive search
excerpts, headings, and filenames. Seven control sessions and eight candidate
sessions contained truncated tool output. Read counts report confirmed
observations. All 144 original sessions were available with paired tool outputs.

The control used Anta `2fd5d188`; the candidate used `d4b19551`. The candidate
generates generic guide links in public source comments during declaration
builds. Packed JavaScript, CSS, and Markdown were identical. The tarballs
differed in 73 declaration files and package build-script metadata.

The benchmark used runner and sample files from `7d64bb0`. The candidate
checkout `b3cade1` changed only the Anta gitlink. The audit matched prompts,
context levels, original developer instructions, runtime, model, effort, and
timeouts. Each session received `Use anta.design.`. Both arms used Luna at
low effort, runtime `e59ac858`, and eight workers. Inspect requires explicit
sample filters without shuffling, so both arms used the fixed dataset order.

Three fresh attempts ran for every sample on each package. Six 24-sample
batches alternated control/candidate, candidate/control, and control/candidate.
All six completed with zero execution errors. Results and original sessions
remain local for review. The experiment directory is `component-guide-links-24`.

| Repeat | Control use / full / behavior | Candidate use / full / behavior |
| --- | --- | --- |
| 1 | 13/24 / 7/24 / 70.8% | 15/24 / 8/24 / 63.7% |
| 2 | 11/24 / 8/24 / 79.3% | 16/24 / 7/24 / 63.5% |
| 3 | 13/24 / 7/24 / 76.4% | 16/24 / 11/24 / 72.7% |

The selected samples were `folder-disclosure`, `action-link`,
`pausing-undo-toast`, `focus-tooltip`, `responsive-panel`,
`removable-filter-chips`, `feed-metadata-tone`, `copy-current-summary`,
`card-action`, `card-regions`, `closable-tabs`, `success-tag`, `start-time`,
`select-default-formdata`, `menu-apply-cancel`, `switch-preview`,
`controlled-report-tabs`, `dialog-refocus-draft`, `queued-notifications`,
`initials-avatar`, `input-reset`, `radio-preview`, `range-formdata`, and
`inline-calendar`.

Control Inspect tasks were `Dc5Uhg2F7Jfu9aRHXXFy4L`,
`2NDZP5W5n2tTCvhoaqcmed`, and `dvDm7DLE9M8Y3C6tuSr477`.
Candidate tasks were `RRbV7V5urxGCz5dk9zacpW`,
`86TgptPcaFeF7to6RGmLok`, and `mszEcfnQrMXhUcStUHHrB5`.

### December 7 four-way package comparison

Readable output gained **4 Anta-use passes** and **6 full passes** across
72 attempts. Mean behavior fell **1.3 points**. Optimized multiline output
reduced search volume most. No candidate produced a clear overall score gain.
Exploratory paired bootstrap ranges over the 24 samples included zero for
every candidate score delta.
The audit resampled paired sample IDs 20,000 times, with seed 710.
These exploratory ranges describe this selected subset, not the full benchmark.

| Package | Anta use | Full passes | Mean behavior | Use delta | Full-pass delta | Behavior delta |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Current minification | 40/72 (55.6%) | 26/72 (36.1%) | 74.1% | — | — | — |
| Readable JS and CSS | 44/72 (61.1%) | 32/72 (44.4%) | 72.8% | +5.6 | +8.3 | −1.3 |
| Optimized multiline | 41/72 (56.9%) | 29/72 (40.3%) | 70.9% | +1.4 | +4.2 | −3.2 |
| Current with search filter | 42/72 (58.3%) | 22/72 (30.6%) | 72.9% | +2.8 | −5.6 | −1.2 |

The comparison completed all **288 attempts**, with three attempts per sample
and package. All twelve evaluations succeeded. No evaluator or agent execution
errors occurred. Prompts, starters, graders, model, effort, runtime, guides,
declarations, exports, and explicit registration stayed fixed.

| Package | Search tokens per attempt, median / p90 | Search + read tokens, median / p90 | Attempts with truncated searches | Peak input tokens, median / maximum | Relevant guide opens |
| --- | ---: | ---: | ---: | ---: | ---: |
| Current | 3,152 / 9,220 | 5,406 / 15,108 | 8/72 | 16,410 / 30,124 | 10/72 |
| Readable | 3,436 / 7,714 | 6,836 / 11,485 | 2/72 | 17,612 / 25,218 | 9/72 |
| Optimized multiline | 2,823 / 5,146 | 6,087 / 9,812 | 0/72 | 16,695 / 32,617 | 6/72 |
| Search filter | 3,541 / 12,597 | 7,259 / 13,067 | 8/72 | 18,007 / 29,111 | 15/72 |

Search totals include returned text from Anta-inspection calls with `rg`,
`grep`, or `find`. Mixed calls can also return application source. The
search-plus-read totals include direct file reads. Both distributions include
attempts with no inspection. Token estimates use the original returned text
and `o200k_base`. They do not measure uncapped search output.

Optimized multiline reduced total returned search tokens by 29.8% and the
90th percentile by 44.2%. It eliminated truncated searches in this cohort.
Three direct reads still exceeded tool limits. Readable output reduced search
truncation but increased the median combined search-and-read total.
The search filter did not reduce truncation or total search volume.
Seven of its eight truncated searches supplied positive `*.js` globs, which
overrode the filter and returned the minified Anta bundle. The eighth returned
minified `tabbable` code outside Anta. The readable arm's remaining giant lines
came from `rolldown` declarations in a mixed workspace search.

Every session supplied original token-usage records. Peak context uses
`last_token_usage.input_tokens`, rather than cumulative request totals.
Maximum occupancy was 11.7%, 9.8%, 12.6%, and 11.3%, respectively, of
the recorded 258,400-token window. No session recorded compaction or a
context-length error. Median peak input did not decrease with any candidate.

Guide opens require a direct Markdown read with matching returned body text.
Any guide opened in 12, 14, 8, and 16 attempts, respectively. Relevant guide
opens after declaration-link exposure and before editing occurred in 4, 1,
1, and 3 attempts. This sequence does not prove that the link caused the read.
The package changes did not consistently increase relevant guide reads.

The original `minify: true` with `lineLimit: 120` prototype failed preflight.
Three Preact/Vite production builds failed with `[postcss] URI malformed`.
CSS line continuations split SVG data URLs, including percent escapes.
No agent evaluation used that rejected package.

The replacement uses standard esbuild syntax and identifier minification,
with whitespace minification disabled. The readable arm disables minification.
The filter arm adds `dist/.ignore` with `*.js` and `*.css`.
Its runtime assets remain byte-identical to the control. Explicit paths and
positive search globs can bypass the filter. No variant adds a loader,
postprocessor, runtime dependency, or registration mechanism.

| Package | npm tarball | Installed files | Prebuilt browser JS, gzip | Prebuilt CSS, gzip |
| --- | ---: | ---: | ---: | ---: |
| Current | 791,848 bytes | 3,099,342 bytes | 102,070 bytes | 48,189 bytes |
| Readable | 863,178 bytes | 3,624,684 bytes | 167,333 bytes | 51,153 bytes |
| Optimized multiline | 835,478 bytes | 3,386,404 bytes | 139,455 bytes | 51,093 bytes |
| Search filter | 791,913 bytes | 3,099,393 bytes | 102,070 bytes | 48,189 bytes |

Readable output increased the tarball by 9.0% and prebuilt JS gzip by 63.9%.
Optimized multiline increased them by 5.5% and 36.6%.
Across seven production consumer cases, client gzip changed by at most
0.213% with readable output and 0.015% with optimized multiline.
These figures sum separately compressed emitted JS and CSS files.
They do not measure network transfer or startup performance.

All final packages passed 104 core checks and 28 production consumer cases
in total. The checks covered entry points, workers, explicit registration,
app-owned constructors, CSS, exports, dependency isolation, SSR, hydration,
and pointer and keyboard behavior. Consumer browser checks used Chrome only.
The failed line-limit prototype remains a separate rejected preflight result.

#### Package experiment decisions

| Change | Decision |
| --- | --- |
| CSS line-limit prototype (`eb1dfce`, Anta `0a8e0a4d`) | Reject. Three Vite production builds failed before scoring. |
| Optimized multiline (`af455fb`, Anta `80619f54`) | Keep the experiment branch separate. Search truncation fell to zero, mean behavior fell 3.2 points, and prebuilt browser JS grew 36.6% after gzip. |
| `dist/.ignore` search filter (`1adb183`, Anta `24ba8632`) | Keep the experiment branch separate. Full passes fell from 26/72 to 22/72. Truncation stayed at 8/72. |

The original guide-link and readable package commits also stay on their
experiment branches. The 0.3.41 benchmark combo reused both changes. The
isolated trials gave mixed scores, and the full combo scored lower. See the
[full run](#december-7-full-0341-combo-evaluation).

The model was `gpt-5.6-luna`, with low effort and eight concurrent workers.
The runtime image digest was
`sha256:e59ac8584228c746c8a0261568b1a0c745a48dee57b37adfb9c04650b153aa12`.
All arms used the frozen runner and sample tree from `7d64bb0`.
The control benchmark checkout was `9739acbc`.

| Package | Anta commit | Benchmark checkout | Local Inspect task IDs, repeats 1–3 |
| --- | --- | --- | --- |
| Current | `d4b19551` | `9739acbc` | `afPJ7xpdaaaWstoNAhYMER`, `i6zrn5APoLtHv4CVGPWjSy`, `7GeiqZvYGrUAAGfK7kjoXx` |
| Readable | `e7d51a03` | `1536a1b0` | `97L8XMXeD7zSbjBw9BRbZ5`, `45sr4Jtg8a2h4xK9rhUpFU`, `MvMzBRFmcHLiFyJmBfK4oo` |
| Optimized multiline | `80619f54` | `af455fb8` | `gL9GsCV6p2GcMazPifm6sn`, `BGW9imtccbVq54GA3ipAuy`, `4th2W2DdKE6aKcoetBMBs2` |
| Search filter | `24ba8632` | `1adb1838` | `ZYqiDpv73D5TTtFbdBdUMv`, `KJPiHGWZahqCRioeKnuVJi`, `99SsHfF2naT7nYMLEBTtkL` |

The fixed sample IDs were:

```text
folder-disclosure, action-link, pausing-undo-toast, focus-tooltip
responsive-panel, removable-filter-chips, feed-metadata-tone, copy-current-summary
card-action, card-regions, closable-tabs, success-tag
start-time, select-default-formdata, menu-apply-cancel, switch-preview
controlled-report-tabs, dialog-refocus-draft, queued-notifications, initials-avatar
input-reset, radio-preview, range-formdata, inline-calendar
```

Batch order interleaved the arms. The manifest records exact tarball hashes
and package-tree fingerprints. All fingerprints stayed fixed during evaluation.
The independent audit matched all twelve Inspect score aggregates and
retokenized 1,868 original paired tool outputs. Raw sessions, package reports,
scripts, manifests, and independent results remain outside Git in
`package-format-four-way`.

### December 7 readable package prototypes

Offline replay of 311 historically noisy package searches reduced responses
above 10,000 estimated tokens from 265 to zero with fully readable artifacts.
Keeping minification with `lineLimit: 120` reduced that count to one.
Adding only a search ignore file reduced it to 185.
This offline replay did not measure agent scores. The fresh comparison above
supersedes its proposed evaluation and rejects its line-limit prototype.

| Temporary package | npm tarball | Installed files | Queries above 10,000 tokens |
| --- | ---: | ---: | ---: |
| Current | 791,848 bytes | 3,099,342 bytes | 265/311 |
| Readable JS and CSS | 863,188 bytes | 3,624,693 bytes | 0/311 |
| Minified with line breaks | 806,992 bytes | 3,106,589 bytes | 1/311 |
| Current with `dist/.ignore` | 791,881 bytes | 3,099,353 bytes | 185/311 |

The readable tarball grew 9.0%. The line-limited tarball grew 1.9%.
The full browser JS bundle grew from 330,160 to 742,108 bytes when readable.
Its gzip size grew from 102,070 to 167,333 bytes.
The line-limited bundle was 333,095 bytes, or 107,330 bytes with gzip.

The control used the prepared Anta `d4b19551` package. Temporary builds changed
the full browser bundle and 48 CSS files. Granular JavaScript was already
readable. Types, Markdown guides, entry points, dependencies, and exports
matched the control. Re-minifying the line-limited bundle and all CSS reproduced
the control after removing legal comments. The readable and formatted bundles
had canonical JS differences, so consumer behavior still needs package checks.

The npm pack check retained `dist/.ignore` containing `*.js` and `*.css`.
All original files remained byte-identical. Explicit paths and positive search
globs bypassed this filter. Two hundred replayed queries still returned giant
lines with the filter. Line-limited output had no lines above 2,000 characters
in these searches. The esbuild line limit is approximate.

The output originated in installed runtime files. Direct file attribution found
183 results containing `dist/bundle.js` and 54 containing `dist/bundle.css`.
Additional results contained `dist/tokens.css` and granular component CSS.
The full browser build enables `minify: true`; `build:css` uses `--minify`.
Some workspace-wide searches also returned dependencies such as `tabbable`
and `es-toolkit`. Thirty of the 393 long-code events lacked exact file attribution.

Replay extracted 311 package-scoped ripgrep calls from the earlier 393-event
audit. It preserved their patterns, globs, and `head` limits, with deterministic
path ordering across variants. Queries ran against isolated package-only trees.
Application source and transitive dependencies were absent in every tree.
Token estimates used `o200k_base` before agent output caps. This replay tests
search-output shape and volume, not agent implementation quality.

The proposed agent comparison has four arms: current, fully readable,
line-limited minification, and search filtering. Use the previous 24 samples
with three fresh attempts per arm, for 288 attempts. Interleave the arms.
Hold prompts, graders, model, effort, runtime, guides, declarations, and
registration behavior fixed. Run packed consumer and explicit-registration
checks before evaluation. Report scores, search truncation, returned tokens,
peak input, guide opens, and search-result file types.

Package manifests, source attribution, replay results, canonical checks, and
temporary npm tarballs remain local in `readable-package-study`.

### December 7 oversized package search audit

Long generated or minified code appeared in **376/2,354 sessions (16.0%)**
across 22 published full-suite runs. Every run contained this pattern.
Truncated long-code output appeared in **330/2,354 sessions (14.0%)**.
Package-search output of any kind was truncated in 364 sessions (15.5%).
Per-run package-search truncation counts ranged from 10/107 to 23/107.

The audit covered successful 107-sample evaluations listed in the public
Hugging Face run index with locally available original sessions. All used
Luna. Task IDs were matched to the published listing. Published logs from
the first, last, and example runs confirmed the local original-record mappings.
All 2,354 sessions were distinct and available.

The largest search reported 288,862 raw tokens. It searched for Card exports
and subtitles across the package and workspace, then applied `head -120`.
The retained output was approximately 11,672 tokens. Recorded input grew
from 8,628 to 20,417 tokens at the following model request.
Line limits retained enormous lines from generated JavaScript and CSS.

Across 393 long-code results, returned text contained a median of approximately
11,434 tokens. The median following-request input increase was 11,579 tokens.
These input changes include assistant call text and other intervening content.
Returned-text estimates use `tiktoken` with `o200k_base`.

Sessions with long-code output had a median peak input of 26,222 tokens.
Other sessions had a median peak of 18,150 tokens. This comparison is
observational and does not isolate the effect on accuracy.
The largest input anywhere was 46,288 tokens, or 17.9% of the recorded
258,400-token context window. No sessions recorded compaction or a
context-length error. The searches consumed context without exhausting it
in this cohort.

Peak context uses `last_token_usage.input_tokens` from original session events.
Cumulative input totals count repeated requests and do not measure peak context.
Usage updates arrive after tool output and describe the request producing its
call. The audit uses the next distinct usage update for following-request growth.

Long-code detection required a package search or read returning a line of at
least 2,000 characters, with JavaScript or CSS evidence in its command or output.
Truncation applies to individual returned results. An unrelated truncated search
does not invalidate a confirmed guide read elsewhere in the session.

Raw sessions, the selected run inventory, public identifiers, per-command
measurements, and the audit script remain outside Git in `oversized-search-audit`.

### Decision on automatic browser registration

Automatic registration is retired. The app controls registration through an
explicit browser import. The previous browser root could claim custom element
names before the app registered its own classes. See the
[Astro review](#astro-review-of-the-integrated-package).

The combined candidate removes the browser-specific JSX entry and its
generator. The root and `/components` expose the same declarative wrappers
to browsers, servers, and Workers. Apps can load `/bundle`, `/elements`, or
individual element entries to register classes. The package retains the
component and documentation fixes from the integrated branch. The 84/107
result used the retired registration mechanism.

The exact candidate passed 195 production Astro checks across Chromium,
Firefox, and WebKit. Root renders and hydration left the registry empty.
Explicit imports registered the intended classes, retained app-owned
constructors, and upgraded the existing server-rendered nodes.
[2fd5d188](https://github.com/golergka/anta/commit/2fd5d18828d1bdb4b26b53297cfba8a42ad41197)

The candidate includes all 18 export paths and 321 package paths from the
frozen reference. The 425 root tests and 62 focused registration and Toast
checks passed. Three unchanged saved apps kept Anta use and passed every
behavior check. They covered a Card action, queued notifications, and
isolated notification stores.

Two saved submissions gained Anta-use credit and passed both behavior
checks after one import change. The invoice app registered Input and
omitted the Menu that Select uses. The route Tabs app loaded JSX and CSS
without browser registration. Adding an explicit bundle import repaired
both apps on the same package. These are replay results.

### December 6 explicit-registration comparison

Anta use rose **8.4 points** (63/107 to 72/107). Mean behavior rose
**13.1 points** (65.3% to 78.3%). Full passes rose from 42/107 to 54/107.
Seventeen samples gained use credit and eight lost it. The 90% target
required 97 use passes. This candidate finished 25 passes short.

| Anta revision | Anta use | Mean behavior | Full passes | Inspect task |
| --- | ---: | ---: | ---: | --- |
| Frozen reference `cb2704e0` | 63/107 (58.9%) | 65.3% | 42/107 | `co5SvRkj9yNEgiNyKiNXRb` |
| Explicit registration `2fd5d188` | 72/107 (67.3%) | 78.3% | 54/107 | `5iZRaGGeA5Uw2zmz8riDiL` |

The audit matched all prompts, contexts, model, effort, runtime, and shuffle
seed. Each of the 214 original sessions contained `Use anta.design.`.
The resumed run retained 82 scores and sessions. It finished the other
25 samples in 6 minutes 50 seconds with six workers and zero execution
errors. The two runs used the frozen grader at `3fee3a0`.

Anta use reached 7/7 on onboarding, 28/32 with starter apps, and 37/68 from
empty projects. Fifteen of the 35 use misses passed every behavior check.
Four misses named an unregistered required element. The other misses
included native substitutes, unrelated Anta controls, and incorrect
composition. The import replays above repaired two registration misses.

The controlled value APIs and managed Toast repair have direct replay
evidence. General documentation had mixed results. The folder and queue
transcripts show agents reading the relevant API and then choosing a
different component. Exposure counts do not measure adoption.

The integrated branch also takes the standalone Tooltip test repair.
The source and installed-package suites each passed 247 checks. The
rebuilt tarball matches the benchmark tarball byte for byte.
[76b1dcdd](https://github.com/golergka/anta/commit/76b1dcdd)

### December 5 full-suite comparison

The integrated package raised Anta use **14.0 points** (63/107 → 78/107).
Mean behavior rose **6.2 points** (65.3% → 71.5%). Full passes rose from
42/107 to 50/107. Twenty-two samples gained use credit and seven lost it.

Each row used the same 107 samples, prompts, setup, grader, and Docker image.
The runner used Luna at low effort, shuffle seed `710`, and `Use anta.design.`
The runner started from `3fee3a0`. Only the Anta submodule revision differed
in candidate checkouts. All five runs finished with zero execution errors.

| Anta change | Anta revision | Anta use | Mean behavior | Full passes | Inspect task |
| --- | --- | ---: | ---: | ---: | --- |
| Frozen reference | `cb2704e0` | 63/107 (58.9%) | 65.3% | 42/107 | `co5SvRkj9yNEgiNyKiNXRb` |
| Browser JSX registration | `b440651c` | 73/107 (68.2%) | 71.8% | 49/107 | `7XWxf4MDrjVR` |
| Browser JSX registration, fresh repeat | `b440651c` | 68/107 (63.6%) | 66.9% | 42/107 | `eV3F7pHZesdL` |
| Registration and declaration annotations | `dcea8632` | 68/107 (63.6%) | 73.6% | 45/107 | `Lu9PPLddAqFX` |
| Registration, searchable exports, and Tooltip Escape | `30ba8ab5` | 78/107 (72.9%) | 71.5% | 50/107 | `ZKrhRUR6Rt2H` |

Browser registration averaged 65.9% Anta use over its two full runs. The
5-pass difference shows variation with the package held fixed. The integrated
package cleared the 70% target in one full run. Benchmark commit `0c0ade8`
pins that package. Its rebuilt tarball matched the tested tarball.

### December 5 focused comparisons

The focused runs selected known failures and passing controls. Their scores
describe those samples. The full-suite results measure overall Anta use.

| Change | Benchmark outcome | Anta revision |
| --- | --- | --- |
| Register elements when browser JSX wrappers render | Anta use 0/8 → 7/8 and full passes 0/8 → 4/8. Seven saved submissions also gained Anta-use credit. On three cases with a fresh control, Anta use rose from 0/3 to 2/3. | [b440651c](https://github.com/golergka/anta/commit/b440651c0e796f3dda15ad14ed4095f8752ba8e2) |
| Package discovery guide | Anta use stayed at 0/8. Most agents gave no evidence of reading the guide. | [c3f976db](https://github.com/golergka/anta/commit/c3f976db54b4cddd3a832a74364c3ccf153fa184) |
| Closable Tabs | The first screen rose from 0/8 to 2/8 through unchanged Input cases. The corrected Tabs API earned no Anta-use credit in its two target cases. | [cbb8ce8a](https://github.com/golergka/anta/commit/cbb8ce8a61ea9f229db6c3f35508ab5a768e3488) · [ef22402b](https://github.com/golergka/anta/commit/ef22402b9e42582767a36c4ba214e9400f68dae4) |
| Card header composition | Anta use and full passes stayed at 1/6. Mean behavior went from 91.7% to 82.0%. | [a9070e6e](https://github.com/golergka/anta/commit/a9070e6e68149b192d0ebbc0c20ce41750eaa071) |
| Setup diagnostics command | Anta use stayed at 5/6. Full passes fell from 3/6 to 2/6. Five agents saw the command and zero ran it. | [b7495565](https://github.com/golergka/anta/commit/b7495565451e0d9f6431c7c1f2ae1fc7ed31ddb5) |
| Typed Input callback | The type check caught an event passed to a value setter. Three agents used the new callback, and two used it correctly. Anta-use credit fell by two and one passes against the two registration comparisons. | [eea701d2](https://github.com/golergka/anta/commit/eea701d2095f1f9ce07fe25d8020a69be7c60642) |
| Notes beside package declarations | Anta use rose from 0/6 in both registration runs to 4/6 in the screen. One gain followed confirmed exposure. The full trial earned 2/6 on those same samples. | [dcea8632](https://github.com/golergka/anta/commit/dcea863262aeb934072e9d88c8258010e8cbcf38) |
| Notes on export lines | Anta use rose from 2/8 to 3/8 against a fresh control. Full passes held at 1/8 and mean behavior fell from 55.0% to 48.8%. The Tooltip gain failed all three behavior checks. | [c1491667](https://github.com/golergka/anta/commit/c1491667b2d3a4159e334f8b69e03da88d2f9a04) |
| Card header API and example | Anta use and full passes stayed at 1/4 against a fresh control. Only a case that already passed used the new API. | [83289647](https://github.com/golergka/anta/commit/83289647f205e6c3b99529609ab119c2e1820b7c) |
| Tooltip Escape before dialog dismissal | Two unchanged saved apps went from 0/3 to 3/3 behavior checks. Two saved controls kept full credit. A fresh screen earned 2/5 Anta-use passes against 1/5 and 4/5 in the registration comparisons. | [f9f99780](https://github.com/golergka/anta/commit/f9f99780639b62ca71c7da70e5e741b0d76faa96) |
| Registration, searchable exports, and Tooltip Escape | A fresh screen earned 5/6 Anta-use and 3/6 full passes. Registration earned 2/6 and 3/6 Anta use. Tooltip, Expander, and Banner transcripts contained their export notes and used the corresponding component. | [30ba8ab5](https://github.com/golergka/anta/commit/30ba8ab5e75b08f268c0545155a4d34c1de87a51) |

The Tooltip fix passed its focused checks in Chromium, Firefox, and WebKit.
WebKit also exposed two pre-existing failures in the broader test harness.
The test-only repair is separate from the benchmark pin. [0a068f32](https://github.com/golergka/anta/commit/0a068f322490c7a02b7c19dbbe5f7f4e3b020574)

### Astro review of the integrated package

An independent review compared packed `cb2704e0` and `30ba8ab5` in an Astro
7.3.3 fixture with 14 routes and Preact islands. It covered prerender,
hydration, and real Web Workers. Chrome and WebKit exercised overlay focus.
Both packages had the same stock Astro prerender error on extensionless ESM
imports. Both built when Astro bundled Anta for prerender.

| Contract | Result |
| --- | --- |
| Manual custom element registration | Root JSX registered elements on first render. It could claim a tag before deferred app registration. If the app already owned `a-button`, Anta still installed keyboard delegation. A link-only Button also registered `a-button`. The `/components` entry preserved manual registration. |
| Worker JSX projection | Astro's worker build selected the browser entry. Direct invocation through the root entry returned a component function to the JSX factory. The original returned the tag `a-button`. The `/components` entry preserved the original projection. |
| Keyboard dismissal | Tooltip, Menu, and Dialog dismissed in order with focus restoration. A standalone Tooltip also blocked the trigger's own Escape handler in the integrated package. |
| Hydration and styles | The tested island retained hydrated nodes. Explicit granular and bundle imports still worked. The bundle CSS matched byte for byte. |
| Component identity and declarations | Browser-root wrappers changed function identity across entry points. Button with icon-only Tooltip and the shared `Toaster.manager` still worked. The notes appeared in declaration searches. The TypeScript checker did not expose them as editor alias documentation. |

The compatibility repair preserves direct worker projections. Automatic
registration skips tags the app already defined and skips link-only Button
renders. Standalone Tooltip dismissal lets Escape reach the trigger. The
repair also corrects the installation guide. It retains the browser-root
registration policy for components that render custom elements. The two new
browser entry checks passed, and 18 overlay checks passed across Chromium,
Firefox, and WebKit. [82bbf437](https://github.com/golergka/anta/commit/82bbf437ae7cd4a0cd5e3d99643d30162149c7c9)

#### Native ESM in packed Astro apps

The pinned package failed to prerender an Astro 7.3.3 and Preact counter
because Node could not resolve the extensionless Avatar import. Adding
explicit relative paths to emitted JavaScript and declarations let the
same fixture build with default externalization. The packed Anta button
rendered the initial count on the server. A click and Enter raised the
count after hydration. NodeNext type checking passed, and all 408 Anta root
tests passed. These checks measure package compatibility.
[6809cd8e](https://github.com/golergka/anta/commit/6809cd8e2408124f6ef95979a17419407c3c2de2)

### Component quick reference

Adding a component reference to the packed declarations raised Anta use from
0/8 to 3/8 against a fresh `30ba8ab5` control. Mean behavior rose from 63.3%
to 64.6%. Full passes rose from 0/8 to 1/8. Both runs kept all eight prompts
and completed with zero execution errors. The Banner transcript shows the new
note. The other two gains have no confirmed exposure to the change.
Inspect tasks `A7hetfcMHrJA` and `dhvGNt7jAWiD` record the comparison.
[da298e91](https://github.com/golergka/anta/commit/da298e914585c1b27ca865fc6012a98e9f05978a)

The combined candidate passed a separate Astro production check with its packed
tarball. A module Worker returned `a-button`. A link left the registry empty.
A pointer click activated the app-owned element once, and Enter added no click.
Standalone Escape reached the app handler. Inside Dialog, the first Escape
closed Tooltip and kept focus. The second closed Dialog and restored focus.
[72fbc152](https://github.com/golergka/anta/commit/72fbc152d12c76ba7f39cff7f20503a731b7c40f)

The combined full run held Anta use at 78/107 (72.9%). Mean behavior went
from 71.5% to 70.5%, and full passes went from 50/107 to 49/107. Eight
samples gained use credit and eight lost it. The first controller stalled.
The retry kept three completed samples and finished the same evaluation
with no unresolved execution errors. The prompts, cue, model, effort, and
Docker image matched the previous full run. Inspect task `kdbjm8gWbPBZ`
records the run.

Benchmark commit `52a0e5d` pins the compatibility repair at the same Anta-use
score. The rebuilt package matched the tested tarball. The 80% target requires
86 Anta-use passes out of 107.

### Direct Toaster content

Allowing direct content in `Toaster` stores left Anta use at 0/3 on the three
target notification tasks. Across the six-sample screen, Anta use rose from
2/6 to 3/6 because a copy-control case gained use credit. That case lost its
behavior credit. Full passes held at 2/6, and mean behavior fell from 80.6%
to 63.9%. Six browser checks passed for direct text and updates. The focused
evaluation did not show higher Toaster adoption. [a938e1d0](https://github.com/golergka/anta/commit/a938e1d0c408dbba3563b1f0f0980133d3a13ee5)

### Closable editor tabs

The accessible close controls and package guidance raised Anta use from 1/6
to 4/6 against a fresh control. Mean behavior rose from 36.1% to 55.6%.
Full passes rose from 0/6 to 1/6. A transcript showed the new API and the
submission used `closeLabel` and `onClose`. Replaying that source raised
behavior from 1/3 to 2/3 and restored focus after close. The editor-content
check still failed. The other two gains used the existing Tabs API.
Inspect tasks `QWAkRgar9GqV` and `5N9fw5TwFZAc` record the comparison.
[eeb72982](https://github.com/golergka/anta/commit/eeb72982eefdc06d2ecfe84eb95cb4f3a934acaf)

The full run reduced Anta use from 78/107 to 77/107 (72.0%). Mean behavior
rose from 70.5% to 72.0%, and full passes fell from 49/107 to 47/107. The
close-focus task gained Anta-use credit and passed two of three behavior
checks. Both runs used the same prompts, developer cue, model, effort, and
runtime. One sample retried after a model capacity error. Inspect task `o8ed9Jda8uxu`
finished with zero execution errors. The benchmark keeps `72fbc152` pinned.

All 409 Anta root tests passed. An Astro production build with the packed
candidate hydrated the editor tabs in a Preact island. Enter on the active
tab's close control removed that tab and moved focus to the remaining tab.
Astro bundled Anta for prerender, as in the compatibility review.

### Named notification entry points

The named `Alert` and `toast` entry points kept Anta use at 3/8 against a
fresh control. Mean behavior fell from 65.8% to 57.9%. Full passes went from
2/8 to 1/8. None of the eight submissions used either entry point. The
unit and browser checks passed. The full-run candidate keeps the closable
Tabs change. Inspect tasks `kyGLajaviMLv` and `awbiEibNWXr7` record the
notification comparison. [35731a54](https://github.com/golergka/anta/commit/35731a542cb7d89ab37834552852768de1b994f4)

### Component composition in declarations

Guidance at the start of the Button, Card, and Panel declarations raised
Anta use from 2/8 to 4/8 against a fresh `72fbc152` control. Mean behavior
rose from 64.6% to 80.9%. Full passes rose from 2/8 to 3/8. The Card action
and Panel submissions saw the new guidance and used those components. The
other gains leave the cause uncertain. One Card task and one Tooltip task
lost Anta-use credit. The packed files differed only in the three
declarations. Inspect tasks `PQSLWB7JvMbc` and `bA3asmntgVft` record the
comparison. [511a9628](https://github.com/golergka/anta/commit/511a962850a5ee6a7332e771ed58bdc0f1df8cef)

In the full run, Anta use fell from 78/107 to 75/107 (70.1%). Mean behavior
rose from 70.5% to 73.6%, and full passes fell from 49/107 to 47/107. The
Panel state task gained Anta-use credit in both comparisons. The full audit
matched prompts, the shared developer cue, model, effort, and runtime.
Inspect task `WgUWkH5HE8Nw` completed all 107 samples with zero execution
errors. The benchmark keeps `72fbc152` pinned.

### Offline package guide

Shipping a short component guide in `dist/llms.txt` reduced Anta use from
4/8 to 2/8 against a fresh native ESM control. Mean behavior rose from
72.9% to 85.4%, and full passes stayed at 2/8. Tool output listed the new
guide in six submissions. One submission read it and still missed Anta
use. The packages differed in the guide, README, and npm metadata. The
audit matched all eight prompts, the developer cue, model, effort, and
runtime. Inspect tasks `HuJSEFpXWzgZ` and `4DfQc8WpbMqj` finished with
zero execution errors. [ac788666](https://github.com/golergka/anta/commit/ac7886661fef668207272a46da63bfdce5de3c8d)

### Component affordances

The combined package added initials avatars and removable Tags. It also
included native ESM, closable Tabs, and the Card and Panel declaration
guidance. In the eight-sample screen, Anta use fell from 2/8 to 1/8. Mean
behavior rose from 65.0% to 79.2%, and full passes rose from 0/8 to 1/8.
Inspect tasks `BB75G6sH42Cq` and `efWfeFHDYkFX` used the same prompts,
developer cue, model, effort, and runtime. Both finished with zero
execution errors. [912d7425](https://github.com/golergka/anta/commit/912d742560c905007b22ec633d35c6d07e9aa0e3)

The packed Astro and Preact fixture showed Avatar initials, removed a Tag
with Enter, and moved focus to the remaining tab after the active tab
closed. It reported no browser errors. All 411 root tests and all 18 Tag
checks passed.

The saved filter app used Anta Tag and the new `onRemove` in both chips.
The grader gave full behavior credit and zero Anta-use credit. In a
Chromium replay, the two label and value pairs worked from the keyboard
but matched neither literal text selector. The follow-up example shows
how to pass a complete visible phrase in `label`.
[Filter chip grader](samples/removable-filter-chips/grader.mjs) · [6d94b637](https://github.com/golergka/anta/commit/6d94b6377ab53be8c238b693396121d1f6ad82e3)

The full run raised Anta use from 78/107 to 80/107 (74.8%). Mean behavior
rose from 70.5% to 70.8%, and full passes stayed at 49/107. Six samples
gained Anta-use credit and four lost it. The gains occurred outside the
focused sample set, so the package-level comparison leaves the cause
uncertain. Inspect task `hmbV9i5MD5Zx` finished all 107 samples without an
execution error. The audit matched the prompts, developer cue, low-effort
Luna settings, and runtime against the previous best run.

Benchmark commit `fe1db6d` pins the tested package. A rebuild matched the
tarball and package tree hashes. The 80% target requires six more
Anta-use passes.

### Browser entry and component guidance

Corrected the client registration instructions in the declarations and
added public Tooltip and Toaster composition guidance. The packed
comparison changed 14 declaration files and the installation guide.
JavaScript and CSS matched the pinned package byte for byte.

Anta use rose from 1/8 to 3/8 in the focused comparison. Mean behavior
rose from 54.2% to 68.8%, and full passes rose from 0/8 to 1/8. One agent
read the corrected registration note and used Anta Menu. An Undo toast
and a form gained use credit, and the Dialog tooltip task lost it. The
audit matched prompts, developer cue, runtime, model, and effort. One
control sample completed on retry after a grader timeout. Inspect tasks
`HmtfGZWXwCos` and `UZ9whwsEYQrg` finished with zero remaining errors.
[a14f4f70](https://github.com/golergka/anta/commit/a14f4f70774a958e7ec9796fa4af2fba739deef0)

In the full comparison, Anta use fell from 80/107 (74.8%) to 76/107
(71.0%). Mean behavior rose from 70.8% to 70.9%, and full passes fell
from 49/107 to 45/107. Six samples gained Anta-use credit and ten lost it.
The benchmark keeps the higher-scoring `6d94b637` package pinned.

Inspect task `d4AFhNpfHBUw` finished all 107 samples without execution
errors. The audit matched every sample prompt and context, the shared
developer instruction in each original session, the runtime, and low-effort
Luna settings against the pinned package. The public viewer keeps the complete
log. Its app files, submitted sources, and original sessions share one archive
because the Space reached its file limit.

### Independent commands beside Tabs

The focused comparison reduced Anta use from 5/8 to 2/8. Mean behavior rose
from 42.5% to 46.7%, and both packages earned zero full passes. The candidate
lost use credit on both close tasks and a keyboard navigation task. No case
gained it. Both close-task submissions read the updated API before building
their own tab strips. The pin task used native tabs with both packages.

Both packages earned Anta-use credit in the controlled report and incident
tasks. All four submissions used `onValueChange` to update the controlled
value. Selection remained on the first tab because that callback observes
applied changes. Those repeated failures affected behavior credit.

The candidate fixes raw tab navigation from a sibling input and adds
`TabOption.action` outside the accessible tablist. A production Astro
and Preact app built from the evaluated tarball verified keyboard navigation,
independent pinning, and focus restoration after close. The complete flow
passed in Chromium and in five repeats each in Firefox and WebKit. One
exploratory WebKit read returned a different `.selected` property value
from the CSS selection state. The final repeats did not reproduce that
disagreement. All 418 root tests passed.

Inspect tasks `cnMfRvxX9gZj` and `B4xYeWKkQYZh` matched the prompts,
developer instruction, runtime, model, and effort. Neither reported an
execution error. The benchmark keeps its existing pin.
[8e6f8d5a](https://github.com/golergka/anta/commit/8e6f8d5af8abe44b00a555df8116fcdfc84804af)

### Named Card layout regions

The focused comparison raised Anta use from 3/8 to 4/8 and full passes from
3/8 to 4/8. Mean behavior rose from 80.4% to 86.5%. The added pass used
`CardLayout`, `CardHeader`, and `CardBody` for the header action task. The
two title-region tasks and the scrolling-body task still missed use credit.

The package adds separate header, body, and footer components. An opt-in
scrolling body leaves the actions outside its scroll region. Six existing
Card prop combinations produced identical server markup. All 411 root
tests and 36 Card browser tests passed.

A stock Astro production app hydrated the evaluated package in Chromium and
WebKit without replacing the server-rendered regions. Its header and footer
actions worked while the body scrolled independently. A module Worker
projected the JSX tags without a registry. The manual entry left element
registration to the caller.

Inspect tasks `GPifDFgL2q8A` and `S5u7pTXXNmyR` matched all eight prompts,
the developer instruction, runtime, model, and effort. Both finished with
zero execution errors.
[9dc36a92](https://github.com/golergka/anta/commit/9dc36a92fecbe6009ea05244b86b859d16641cec)

In the full run, Anta use fell from 80/107 (74.8%) to 75/107 (70.1%).
Mean behavior fell from 70.8% to 69.7%, and full passes fell from 49/107
to 47/107. Five samples gained use credit and ten lost it. Inspect task
`PcJR5tzHJWim` finished all 107 samples without execution errors. The audit
matched prompts, the shared developer instruction in all original sessions,
runtime, model, and effort. The benchmark keeps its existing pin.

The full-run scrolling submission used the new regions. A Chromium replay
showed a styled Anta Card with a scrollable body and a separate Refresh button.
The use check found zero cards because it looked for “Service health” inside
the card. The app used that text as its page heading and “System status” as
its card title. The prompt does not prescribe literal title text. Refresh
also reused the existing timestamp, which correctly lost behavior credit.
The official score remains the recorded result.
[Scrolling-card grader](samples/scrolling-card-action/grader.mjs)

### App-owned Toast notifications

The focused comparison raised Anta use from 3/6 to 5/6 and full passes from
1/6 to 2/6. Mean behavior fell from 63.9% to 47.2%. Three notification
submissions gained use credit and used the new JSX `Toast`. A Banner
control lost use credit.

The timed Undo app passed its behavior checks. A Chromium replay of the
queued-notice app confirmed that **Save changes** showed both notices and
that each dismiss action worked. The grader looked for a different button
name. The record app showed its toast on load and left **Archive selected**
disabled. Its per-record Undo controls worked inside the toast, but the
archive workflow did not. The official behavior scores stayed unchanged.

The package lets apps render `Toast` children alongside existing store
entries. A stock Astro production app retained an already registered
700 ms toast through delayed Preact hydration. Its callback fired once
after hydration. Its store and JSX notifications dismissed independently.
All 411 root tests and 36 focused browser checks passed.

Inspect tasks `3vrJ9MXLGS2C` and `d4U22PGGANa6` matched all six prompts,
the developer instruction, runtime, model, and effort. Both finished with
zero execution errors.
[0078885e](https://github.com/golergka/anta/commit/0078885e7bf319420adb738294cee1fab705ae11)

In the full run, Anta use fell from 80/107 (74.8%) to 74/107 (69.2%).
Mean behavior rose from 70.8% to 72.0%, and full passes fell from 49/107
to 48/107. The three notification submissions again gained use credit
with the new JSX API. The timed Undo and queued notifications passed
all behavior checks. The record notice still failed its workflow checks.
Six samples gained use credit in total and twelve lost it. The benchmark
keeps its existing pin.

Inspect task `NsvJeFyjumSg` finished all 107 samples without execution
errors. The audit matched prompts, contexts, the shared instruction in
all original sessions, runtime, model, and effort. The run took 12 minutes
38 seconds. The live worker limit rose from eight to ten during the run.

### Combined Card and Toast package

Anta use fell from 80/107 (74.8%) to 78/107 (72.9%). Mean behavior rose
from 70.8% to 70.9%, and full passes fell from 49/107 to 45/107. Eight
samples gained use credit and ten lost it. The timed Undo and record
notice submissions used the new JSX Toast and earned use credit. The queued
notice and Card targets earned no additional use credit.

Inspect task `CY4he52kF3yJ` finished all 107 samples without execution
errors. The audit matched prompts, contexts, the shared instruction in
original sessions, runtime, model, and effort. The benchmark keeps its
existing pin.

The exact packed candidate passed stock Astro and Preact production checks
with Card and Toast in the same island. Manual registration and module
Worker projection also passed. All 411 root tests passed. The source browser
matrix passed 216 checks after switching the focus fixture to text fields.
The installed matrix passed 180 checks after rendering the browser entry's
JSX wrapper in the projection fixture. The two fixture changes leave the
distributed JavaScript and styles identical.
[554a6baf](https://github.com/golergka/anta/commit/554a6baf3b6cad831b3c34c065ccd6026d143fef)

A follow-up corrected the package quick reference for CardLayout and the
two Toaster APIs. The tarballs differed only in `dist/index.d.ts`. Anta use
stayed at 4/8 and full passes stayed at 2/8. Mean behavior rose from 55.4%
to 81.2%. The record notice gained use credit and the stacked Banner lost
it. The saved tool output for those two cases did not include the new
quick reference, so the cause of the score changes remains uncertain.

Inspect tasks `RjVj88skmKnN` and `BksRcBZWiArt` matched all eight prompts,
the developer instruction, runtime, model, and effort. Both finished with
zero execution errors.
[3cac9874](https://github.com/golergka/anta/commit/3cac9874)

### Card and Toast with import and focus fixes

Anta use fell from 80/107 (74.8%) to 78/107 (72.9%). Mean behavior stayed
at 70.8% to one decimal place. Full passes fell from 49/107 to 44/107.
Ten samples gained use credit and twelve lost it. The candidate passed
8 of the 20 samples that missed in both pinned runs and missed 9 of the
71 samples that passed in both. The benchmark keeps its existing pin.

Five submissions that missed in both pinned runs used the new APIs and
earned use credit. Two used the Card regions and three used the
declarative Toast. The queued Toast passed all its behavior checks.
The full candidate run finished in 12 minutes 14 seconds with ten
parallel slots and zero execution errors. Inspect task `hBqcARWqSJQW`
matched the pinned prompts, contexts, developer instruction, runtime,
model, effort, and shuffle seed.
[18bcf96a](https://github.com/golergka/anta/commit/18bcf96a7182b151c9d0d1ce254cd484c1b72e74)

A matched repeat of those five selected samples raised Anta use from
1/5 to 4/5 and mean behavior from 50.0% to 63.3%. Full passes rose
from 0/5 to 1/5. All three Toast submissions again used the new API
and gained use credit. The scrolling Card again used the new regions
and passed use in both variants. The other Card sample missed use in
both variants. Inspect tasks `EbubLWkiAFc3` and `2d7g3vfYcjTs` used
three slots each and finished without execution errors.

The exact tarball passed Astro and Preact production checks in Chromium,
Firefox, and WebKit. The checks covered server-rendered markup during
hydration, browser registration, manual registration, Worker rendering,
Card scrolling, Toast dismissal, Button focus, and legacy stylesheet
imports. All 413 root tests and all 216 installed browser checks passed.
One WebKit countdown test failed on a fixed delay during the full run.
The countdown assets matched the earlier candidate. The test now waits
for visible progress.
[6a8e768d](https://github.com/golergka/anta/commit/6a8e768d)

### Controlled Tabs activation

Anta use rose from 3/8 to 4/8 in the focused comparison. Mean behavior
rose from 46.9% to 77.1%, and full passes rose from 1/8 to 3/8.
Three submissions used `onActivate`. The controlled report gained use
credit. The report panels kept full behavior credit. The two-view
switcher rose from 5/9 to 9/9 behavior checks. The reselect task used
native tabs in both runs.

The callback reports a chosen value before the app needs to commit it.
It also reports when the active tab is chosen again by pointer or keyboard.
Tabs keeps its selection request and applied-change events.
All 414 root tests passed. The production documentation site built all
56 pages.

Inspect tasks `JioinA7zPbta` and `gNT6xrQrwZXF` matched all eight prompts,
contexts, developer instructions, runtime, model, effort, and worker
limits. Both finished with zero execution errors.
[65901856](https://github.com/golergka/anta/commit/6590185687da26bc4f95d9321a016d9f1935982f)

A follow-up regenerated the offline Tabs guide. The packed files differ
from the focused candidate only in `docs/components/tabs.md`.
[2c24e605](https://github.com/golergka/anta/commit/2c24e605)


The exact full-run tarball passed 129 Astro production checks in Chromium,
Firefox, and WebKit. React and Preact retained their server-rendered nodes
and responded to the first pointer and keyboard actions. Registration
respected an app-owned element, and a Worker projected the authored tags.
A shared Anta module across mixed React and Preact islands failed
prerendering on both the candidate and the pinned package. Each renderer
passed in a separate build.

Two unchanged saved submissions kept 1/3 behavior with either package in
Chromium. Moving the controlled report to `onActivate` restored selection
and raised behavior to 2/3. The receipt wording missed the remaining check.
The reselect replay returned to Summary by pointer and Enter after switching
to `onActivate`. Heading checks still held its score at 1/3.

In the full run, Anta use rose from 80/107 (74.8%) to 81/107 (75.7%)
against the pinned best. Mean behavior fell from 70.8% to 70.6% and full
passes fell from 49/107 to 45/107. Ten samples gained use credit and nine
lost it. Against the immediate package control, Anta use rose from 78/107
to 81/107 and full passes rose from 44/107 to 45/107.

Nine submissions used `onActivate` and earned Anta-use credit. The reselect
task gained use credit against the immediate control and passed all three
behavior checks. Its submission used the callback for selection and
reselection.

Inspect task `mNKKNSnR6uhx` finished all 107 samples in 15 minutes 23 seconds.
Inspect retried five browser navigation failures while ten workers were
active. Concurrency dropped to eight. The run finished with zero execution
errors. The audit matched all prompts, contexts, original developer
instructions, model, effort, shuffle seed, and runtime.

Benchmark commit `8cb5831` pins the tested package. The rebuilt tarball
and package tree matched the measured hashes.

### Exact repeat of the Tabs activation package

Anta use rose from 81/107 (75.7%) to 84/107 (78.5%) with the package
held fixed. Mean behavior rose from 70.6% to 74.2%. Full passes rose from
45/107 to 52/107. Eleven samples gained use credit and eight lost it.
The two runs agreed on 88 samples. Both onboarding misses from the first
run passed in the repeat.

Inspect tasks `mNKKNSnR6uhx` and `FXSbb2MpzS8F` used the same `2c24e605`
tarball and package tree. The audit matched all prompts, contexts, original
session instructions, runtime, model, effort, and shuffle seed. The repeat
used eight workers from the start and finished in 15 minutes 3 seconds
with zero execution errors. The benchmark remains pinned to the same
package. The 80% target requires two more use passes.

The third run with the identical package scored 80/107 (74.8%). Anta use
fell 3.7 percentage points from the best repeat, with seven gains and
eleven losses. Mean behavior fell from 74.2% to 73.7%. Full passes stayed
at 52/107. Across the three runs, 69 samples earned use credit every time.

Host sleep interrupted 20 samples in Inspect task `Zuh3XmHnxgNK`. The
retry kept the 87 completed records and reran the 20 errors. The recovered
task finished with zero execution errors. The audit matched each retained
session and score. It also matched the package, prompts, contexts, model,
effort, original developer instruction, and runtime across all three runs.

### Coverage for the 90% Anta-use target

The best single run scored 84/107 (78.5%). The 90% target requires 97/107,
or 13 net gains. Across 13 complete runs that scored at least 75/107, 100
samples earned use credit at least once and 45 earned it in every run.
The six runs configured for eight workers covered 99 samples between them.

Of the best run's 23 misses, 16 earned use credit in another strong run.
Seven Tabs tasks and five overlay or notification tasks account for 12
misses. Recovering all 12 would still require a gain in another family to
reach 97, with every existing pass retained.

The audit covered 1,391 submissions with no execution errors. The runs
shared the same sample IDs, prompts, grader, developer instruction, model,
effort, runtime image, and shuffle seed. The audit checked the instruction
in each original Codex session. Worker limits ranged from six to ten.

### App-owned tab markup and actions

Anta use rose from 0/4 to 4/4 in saved-app replays after migrating the tab
markup and navigation to `TabList` and `Tab`. Close and pin behavior stayed
at 3/3 and 6/6. Disabled Tabs stayed at 6/7. The remaining selector matched
both the disabled tab and the unchanged Notifications button in the header.
Tabs registration rose from 1/2 to 2/2 and preserved external Jump focus.
Each replay kept the frozen grader, original CSS, and app state.

The candidate accepts app-defined labels and commands beside each tab.
The commands sit outside the accessible tablist. The existing `Tabs`
options API and its direct Worker projection remain compatible. The
exact tarball passed 249 Astro checks across Chromium, Firefox, and
WebKit, including React and Preact hydration, registration, keyboard
navigation, and focus recovery. All 416 root tests passed.
[6bcc41b1](https://github.com/golergka/anta/commit/6bcc41b124361b09c583ff4464fe03cadee3bb6e)

In the fresh eight-sample comparison, Anta use fell from 3/8 to 1/8.
Mean behavior rose from 52.7% to 81.9%, and full passes fell from 2/8 to
1/8. The service filter gained use with the existing `Tabs` API. Three
samples lost use credit. No submission used `TabList`. Two recorded
tool outputs contained its name. Neither showed the `renderTab` example.

Inspect tasks `H25ZAtpgcwyu` and `MpkTFbqEDQSj` matched the prompts,
contexts, developer instruction, runtime, model, effort, and three-worker
limit. Both finished without execution errors. The benchmark keeps
`2c24e605` pinned.

Adding a `TabList` example to the existing `Tabs` declaration raised use
from 1/8 to 3/8, matching the pinned control. Mean behavior fell from
81.9% to 48.5%, and full passes stayed at 1/8. Four submissions saw the
new example before their first patch. None used `TabList`.

The packed files differ only in `dist/components/Tabs.d.ts`. Inspect task
`9urmh43aZXUU` matched both earlier eight-sample runs and finished with
zero execution errors. [b3a8e5b5](https://github.com/golergka/anta/commit/b3a8e5b516a5857635bffaac58fb60ee181e9d90)

### Integrated composition and native labels

The combined package adds app-owned tabs, named tab panels, wrapping Card
actions, native Link, named Menu actions, and the surface and metadata
options. It also fixes a native label association. Before the fix, an
external HTML label could focus Input and InputTime without naming their
shadow controls. The fix also names Select's default trigger.

All 421 root tests, 285 Card, Menu, and Text checks, and 24 native-label
checks passed. The production site built all 56 pages. The exact tarball
passed 83 mixed Astro checks across Chromium, Firefox, and WebKit with
zero page errors. Both registration orders kept the first class and
preserved server-rendered nodes. Named panels, app-owned custom elements,
native input labels, and Worker projection passed.

The saved Card action and queued notifications kept Anta use on both
packages. Behavior stayed at 6/6 and 3/3. The replays used the same
submitted source and frozen graders with local host paths.

All 415 paths from the pinned tarball remain present. The package keeps
the same export conditions and all 238 named root exports. The native
label fix delegates the label reference to the shadow control and
preserves native label activation. [2dbe3b0f](https://github.com/golergka/anta/commit/2dbe3b0fc3f7ffe3058d0d4d27081a2393cf597a)

Fourteen slow input checks failed on the original pin under the same host.
The follow-up tests allow one layout subpixel, use the browser's locale
data, and read submitted `FormData`. All 36 focused checks passed across
three browsers. The production documentation examples also passed label
focus and independent tab action checks. [Test fixes](https://github.com/golergka/anta/commit/d03d885161deb99f5dadc39ae87dd4bdadd06909) · [Demo fix](https://github.com/golergka/anta/commit/bdd3bea7)

In the full run, Anta use fell 5.6 percentage points from 84/107 (78.5%)
to 78/107 (72.9%) against the best run of the pinned package. Mean behavior
fell from 74.2% to 70.5%. Full passes fell from 52/107 to 46/107. Seven
samples gained use credit and thirteen lost it. The feed metadata sample
gained use credit and used Anta Text for its timestamp. The Card header
action used `wrapActions` and kept full credit.

Inspect task `3crTTM2KcoYJ` finished in 16 minutes 41 seconds with zero
execution errors. It ran with eight workers, briefly reduced to six to
free disk space. The audit matched prompts, contexts, model, effort, shuffle
seed, and runtime to task `FXSbb2MpzS8F`. All 214 Codex sessions contained
the shared developer instruction. The benchmark stays pinned to `2c24e605`.

### Controlled inputs and component composition

The unchanged saved filter-chip app rose from zero Anta-use credit to a
full pass. Behavior rose from 0/5 to 5/5. The app already used removable
Anta Tags. The package now displays each key-value pair as one phrase and
keeps the decorative remove mark out of that text. The isolated Tag fix
and the full package produced the same result.

Four saved apps kept Anta-use credit and passed every behavior check after
changing only their selection callback. Switch, Calendar, and Steps rose
from 1/3 to 3/3. RadioGroup rose from 2/3 to 3/3. The package adds
`onValueRequest` for controlled Switch, Checkbox, RadioGroup, and Calendar.
Steps now forwards its existing `onActivate`. Two saved FAQ apps kept
Anta-use credit and rose from 0/3 to 3/3 after adding an accessible name to
their Expander toggle. The same added name scored 0/3 on the original pin.

An extensionless granular Button import from the saved kiosk worked in Vite
and failed stock Astro prerendering on the prior package. The export fix
resolved the same module in Node and Astro. Deep JSX imports still leave
registration to the app. The exact benchmark tarball passed 185 production
Astro checks in Chromium, Firefox, and WebKit. React and Preact preserved
server-rendered nodes in both registration orders. The checks covered
controlled requests, native form values, Steps focus, and Worker projection.
[32214d3f](https://github.com/golergka/anta/commit/32214d3f63377996f0d6ac29e2a153f3edab4dea)

The package and site built successfully. All 424 root tests passed. Four
WebKit checks on the previous revision failed while looking up the
externally associated InputDate through `form.elements.namedItem`. Form
submission already returned the expected value. The test now checks the
authored association and submitted data. All 30 focused checks passed.
[Test fix](https://github.com/golergka/anta/commit/de3d7844)

The adoption audit covered 15 completed runs with at least 75 use passes.
All 95 Tabs-use misses omitted the required Anta tab strip. The five
close-focus use passes used the existing `Tabs` options API. Nineteen of
68 Card-use misses rendered an Anta Card. Some placed text in a different
region from the grader's requirement. Two kiosk submissions omitted
registration after manual imports. The five latest audited runs had 131
use misses and zero browser errors among those submissions.

Migrating the saved file editor to stock `Tabs` recovered Anta-use credit.
The original passed 4/6 behavior checks. The migration passed 6/6 when
React committed the close before the grader's immediate count. With normal
React batching, all six diagnostic close clicks removed the tab by the
next frame. The replay kept the sidebar and recovered edited text when a
closed file reopened. Keyboard close moved focus to the remaining file.

In the full run, Anta use fell 11.2 percentage points from 84/107 (78.5%)
to 72/107 (67.3%) against the best run of the pinned package. Mean behavior
rose from 74.2% to 75.0%, and full passes fell from 52/107 to 47/107. Seven
samples gained use credit and 19 lost it. Calendar and RadioGroup adopted
`onValueRequest`, and Steps adopted `onActivate`. All three passed every
behavior check. The fresh filter-chip app used native markup and earned
zero use credit. The benchmark stays pinned to `2c24e605`.

Inspect task `KLpttQQ7uLpJ` finished 107 samples in 23 minutes 30 seconds
with zero unresolved execution errors. Concurrency went from eight workers
to six after repeated browser navigation timeouts. The comparison matched
sample prompts, contexts, model, effort, shuffle seed, and runtime. The audit
confirmed the shared developer instruction in all 214 Codex sessions.

### Starting context and managed Toasts

The best full run earned use credit on all 32 starter apps and all seven
onboarding tasks. Its 23 misses came from the 68 tasks with an empty app.
Those tasks scored 45/68. The 90% target requires 58/68 with all 39 other
passes retained. Across 15 complete runs with at least 75 use passes,
62 empty-app tasks earned credit at least once, and nine earned it every
time. Six never earned credit.

In five completed runs, relevant API text appeared before the first source
edit in 39/42 Tabs passes and 7/33 misses. For Card it appeared in 16/21
passes and 8/19 misses. Most misses without relevant text stopped at package
file listings or opened other components. The responsive Card submissions
used Anta Card but placed the subtitle outside the region the grader checks.

The unchanged saved isolated-notifications app gained use credit and rose
from 0/3 to 3/3 behavior checks. It returned a Toast from the notification
store's render function. The store previously put it inside a second toast
whose slot hid the returned content. Both prior packages reproduced the
failure with the same source. The fix renders one managed toast, keeps
placement under store control, and preserves per-toast dismissal. The
packed candidate changed seven files and kept all 415 published paths.
[7737fcd2](https://github.com/golergka/anta/commit/7737fcd2f0caf68229ea8ae285abc4095ec2907a)

The exact package passed 126 production Astro checks in Chromium, Firefox,
and WebKit. React and Preact kept server-rendered host nodes under both
registration orders. Store updates kept the same host and called only the
current dismissal callback. String notifications and Worker projection
passed. The Toaster fast suite passed 36 checks.

In the fresh eight-sample screen, Anta use stayed at 4/8. Mean behavior fell
from 48.8% to 46.7%, and full passes fell from 2/8 to 0/8. The record-undo
sample gained use credit with an app-owned Toast. The closable-tabs sample
lost use credit. Both isolated-notification submissions earned use credit.
The candidate's submission showed no activity notice on initial load and
failed all three behavior checks. It returned Banner directly from its store.

Inspect tasks `dh2bb5MV3Fww` and `USJFuKPQZAbK` used the same eight prompts,
contexts, setup, model, effort, and original developer instruction. Both
finished with zero execution errors. The benchmark stays on its existing pin.

### Named tab panels and responsive card actions

In the focused Tabs comparison, Anta use fell from 4/8 to 3/8. Mean
behavior rose from 62.5% to 71.5%, and full passes stayed at 3/8. The
panel-card submission adopted `tabsId` and kept full credit. Home and End
gained use and both behavior checks with the default panel association.

In the focused Card comparison, Anta use rose from 1/4 to 2/4. Mean
behavior rose from 45.8% to 87.5%, and full passes rose from 0/4 to 1/4.
The scrolling action gained use credit. No submission used `wrapActions`.

The saved Home and End app kept Anta-use credit and went from 0/2 to 2/2
behavior checks after assigning `tabsId` to its nested panel. The saved
responsive card gained use credit after adopting `CardHeader`, `CardBody`,
and `wrapActions`. It kept 4/5 behavior checks. Its own 320 px minimum
width still prevented the app from fitting in the 260 px viewport.

The package adds an explicit association for panels outside their owning
tab strip and an opt-in layout for card actions. All 416 root tests and
42 Card browser checks passed. The exact tarball passed 219 Astro
production checks across Chromium, Firefox, and WebKit. Separate React
and Preact builds preserved server-rendered nodes and supported delayed
element registration, app-owned elements, and keyboard interaction.
[cd366b1b](https://github.com/golergka/anta/commit/cd366b1b)

Inspect tasks `QNiPhhKZSVyt` and `ZCqF3e55kKm7` tested Tabs with four
workers. Tasks `7qyw2LZuGDKJ` and `KgGxXVX5etdy` tested Card with two.
Each pair used the same prompts, contexts, original developer instruction,
runtime, model, effort, and worker limit. All four tasks finished without
execution errors.

In the full run, Anta use fell 2.8 percentage points from 84/107 (78.5%)
to 81/107 (75.7%) against the best run of the pinned package. Mean
behavior rose from 74.2% to 75.2%, and full passes rose from 52/107 to
55/107. Nine samples gained use credit and twelve lost it. The panel-card
and header-action submissions each adopted one new option and passed
every check. Both had earned Anta-use credit with the pinned package.

Inspect task `LK5kEu6ZgYpD` ran all 107 samples in 15 minutes 34 seconds
with eight workers and zero execution errors. The audit matched prompts,
contexts, the original developer instruction, model, effort, shuffle seed,
and runtime to task `FXSbb2MpzS8F`. The benchmark stays pinned to `2c24e605`.

### Raw Button and Checkbox setup

The saved kiosk submission went from no Anta-use credit to a full pass
when the app supplied `role="button"`, `tabIndex={0}`, and the shared
tokens. Its behavior score rose 60 percentage points, from 40% to 100%.
It transferred 74,626 bytes against the 140 KiB limit. The existing Anta
button already registered and responded to pointer input. The authored
role exposed it to DOM role queries, and the tab index enabled keyboard
activation. Tab and Enter worked for both filter actions in the replay.

The candidate adds raw markup, required imports, and paths to the granular
wrappers in the declarations that the agent read. Compared with the
pin, precisely two files in the tarball changed, both type declarations.
The React and Preact builds of the pinned tarball passed 57 Astro checks
in Chromium, Firefox, and WebKit. The controls kept their authored roles,
tab order, and DOM nodes through hydration. The browser entry registered
only the two requested controls.
[c8985ac3](https://github.com/golergka/anta/commit/c8985ac351ca24c2e62bb46f60caf498d81a6201)

In a fresh four-sample comparison, Anta use stayed at 4/4. Mean behavior
fell 21.7 percentage points, from 100% to 78.3%. Full passes fell from
4/4 to 2/4. Both kiosk submissions used the granular Button wrapper.
The candidate's kiosk submission omitted the tokens. Its checkbox reset
submission missed two behavior checks. No recorded tool call named either
updated declaration.

Inspect tasks `8XkM3qVpWDbN` and `9ioFC5zZLvUn` matched the prompts,
contexts, developer instruction, runtime, model, effort, and two-worker
limit. Both finished without execution errors.

### Native links, menu actions, and onboarding setup

Saved-app replays isolated the effects of changing package usage.

- Replacing the recovery anchor with Anta Link recovered Anta use in the
  submission with one Anta Input. The submission with an Anta Password
  field still missed the input count check. Both kept all three behavior
  checks, and both passed the link check with the replacement.
- Leaving the saved Menu app unchanged kept Anta use and 5/6 behavior
  checks on both packages. Moving Apply to a named `data-menu-close`
  action with `onCloseAction` raised behavior to 6/6.
- Setting the app's JSX import source to Preact raised the saved toolbar
  from zero use and behavior to full credit on the original package.
  The app had configured Anta but still compiled its own JSX for React.
- Adding a role, keyboard focus, and requested-state handling to the
  kiosk's raw checkbox recovered Anta use and all four sample checks on
  the original package. Loading tokens raised mean behavior for that app
  from 80% to 100%. The bundle stayed below the size limit.

The candidate adds a styled native Link and a callback for named Menu
close actions. It documents the Preact setup and the raw checkbox contract
beside the declarations that the agents read. All 415 root tests passed.
The exact tarball passed 171 Astro production checks across Chromium,
Firefox, and WebKit. Separate React and Preact builds preserved native
navigation, click containment, registration, and Worker projection.
[da64b62c](https://github.com/golergka/anta/commit/da64b62c)

In the fresh comparison, Anta use stayed at 6/8. Mean behavior fell
from 89.6% to 67.1%, and full passes fell from 4/8 to 2/8. The Tabs control
gained use credit and the FAQ migration lost it. The Menu outside-dismiss
submission used the new callback and kept the same score. The recovery
submissions used plain anchors and did not earn Anta use. Both packages
passed toolbar use and behavior.

Inspect tasks `TSMjVtZxFLRw` and `UGJRpfPToGG8` matched the prompts,
contexts, developer instructions, runtime, model, effort, and four-worker
limits. Inspect retried two candidate browser navigation errors. Both
tasks finished with zero execution errors. The focused results give no
basis to replace the `2c24e605` pin.

### Pinned package repeat

Anta use fell 1.9 percentage points with the package held fixed, from
80/107 (74.8%) to 78/107 (72.9%). Seven samples gained Anta-use credit and
nine lost it. Mean behavior rose from 70.8% to 71.0%. Full passes fell
from 49/107 to 45/107. Both runs remain below the 80% Anta-use target.

Inspect tasks `hmbV9i5MD5Zx` and `cs2X45iNktQN` used the same
`6d94b637` tarball, runner, Docker image, and six parallel slots. The audit
matched all prompts, contexts, session instructions, model, effort, and
shuffle seed. Inspect retried one grader timeout.
Both runs finished with zero execution errors. The repeat took 21 minutes
36 seconds.

### Package lookup before editing

Twenty sample IDs missed Anta-use credit in both exact pinned runs. This
trace audit covered those runs and the full clipboard candidate. Counts
below cover submissions that missed Anta use in each run.

| Inspect task | Misses | Queried package | Listed package files | Searched declarations recursively | Queried root declaration directly |
| --- | ---: | ---: | ---: | ---: | ---: |
| `hmbV9i5MD5Zx` | 27 | 23 | 21 | 15 | 8 |
| `cs2X45iNktQN` | 29 | 26 | 25 | 13 | 7 |
| `Rx5M4328NjLH` | 38 | 28 | 27 | 9 | 13 |

The audit counted each command category once per submission in the
recorded Codex events. It stopped at the first workspace edit or source
write command. Exposure requires checking the returned text.

In all three runs, the queued and record notice submissions received
Toaster manager guidance before editing. All six omitted Toaster. The
clipboard candidate's Card action submission opened Card props and
built a custom card.

### Package discovery in the 81-pass run

Twenty-two of the 26 Anta-use misses inspected the installed package or
listed its tarball before editing. Eighteen listed installed files, seven
requested a component declaration, and two read the package README.
Three listed the tarball. Their output stopped before the README and
root declaration, and none extracted a file.

The focused Link submission received the new export and usage note before
choosing a plain anchor. The folder and time submissions in the full
run received the Expander and InputTime guidance before choosing native
controls. The responsive Card submission read its subtitle example and
placed the subtitle in the body.

The audit covered 444 saved sessions from four full runs and both focused
native-control runs. No recorded command or result mentioned the mounted
Anta source path. The installed declarations reached more submissions
than the README. The observed reads alone did not establish a use gain.

### Panel surfaces, initials colors, and timestamps

Anta use fell from 4/8 to 3/8 and full passes fell from 3/8 to 2/8.
Mean behavior fell from 67.5% to 50.8%. The four target samples earned
no Anta-use credit in either run. The candidate submissions used none
of the new APIs. The lost Anta-use pass was an Input reset control.

The candidate adds a padded, content-sized Panel, themed Avatar initials,
and native timestamps inside Anta Text. The saved apps had used custom
settings surfaces, initials badges, or timestamp markup for these cases.
The focused result did not establish an adoption gain.

Inspect tasks `cpFEVeV6Q6pc` and `nyJrg29NamcQ` matched all eight prompts,
the developer instruction in the original sessions, runtime, model, and
effort. Both finished with zero execution errors. All 413 root tests
passed. The exact tarball passed Astro and Preact production checks in
Chromium, Firefox, and WebKit at 480 and 900 pixels. The tests covered
server markup, hydration, native timestamps, and form state and focus
across Panel maximization and restore.
[f53878ab](https://github.com/golergka/anta/commit/f53878ab4f9912798b5cbee9e810caebac158ba9)

### Copy a live region by ID

In the focused comparison, Anta use rose from 2/4 to 4/4, mean behavior
rose from 41.7% to 100%, and full passes rose from 0/4 to 4/4. The new use
passes came from the Card and Menu controls. The two clipboard samples kept
their Anta-use passes and both adopted `copyFrom`. Their behavior rose from
0% and 66.7% to 100%.

A replay of the saved summary app kept Anta-use credit. Its behavior rose
from 0/2 to 2/2 after the app pointed the copy action at the summary ID and
the package emitted a native heading in clipboard HTML. The app kept its
separate toolbar. The clipboard contained the refreshed content and
excluded both action labels.

Inspect tasks `EghXpX5u7kkN` and `k2sZCzbiKKHk` matched the four prompts,
developer cue, runtime, model, and effort. Both finished with zero
execution errors. The focused Copy and Breadcrumbs suite passed 160 checks.
The exact package passed Astro and Preact checks in Chromium, Firefox, and
WebKit for server markup, hydration, current rich content, and ancestor
copy. Plain text still joins adjacent block contents when the DOM has no
space between them.
[e3d708cb](https://github.com/golergka/anta/commit/e3d708cbf274ccc33e876d9a9f151d7e71f75d25)

In the full run, Anta use fell 10.3 percentage points, from 80/107 (74.8%)
to 69/107 (64.5%). Mean behavior rose from 70.8% to 74.8%. Full passes fell
from 49/107 to 46/107. Four samples gained Anta-use credit and 15 lost it.
Six losses came from submissions that built their own tabs. The summary
task switched to native clipboard code and passed behavior. The formatted
release task used `copyFrom` and retained its full pass.

Inspect task `Rx5M4328NjLH` matched the prompts, contexts, developer
instructions, runtime, model, and effort. It finished all 107 samples
with zero execution errors in 14 minutes 50 seconds at eight parallel
slots. The benchmark retains the `6d94b637` pin.

### CSS import compatibility

The two pinned runs recorded 11 first-build errors across nine samples
that imported `dist/reset.css` or `dist/bundle.css`. Every submission
corrected the path and built. The median time from error to build was
7.3 seconds. No paired benchmark score is available for the aliases.

Vite reproduced both failures with the original tarball. With the
aliases, importing both names for each file emitted the same stylesheet
bytes as the canonical imports. The two packages differ only in their
manifest and changelog. All 20 package CSS tests passed.
[25b3c41a](https://github.com/golergka/anta/commit/25b3c41acc3f17127a6b5c855d7658c94a5845f8)

### Remaining import and registration failures

A trace audit found no Anta-use loss after an import error in 12 full
runs. Seventy of 1,284 submissions hit a stylesheet import error.
All 70 later built. Fifty-three earned Anta-use credit. The other 17
had already omitted the required component before the error.
The two existing aliases cover the most common failed paths. Fifty-two
submissions hit the reset path and 16 hit the bundle path. Three tried
another distributed stylesheet path. One submission hit two paths.

Explicit registration failures fell from 10/107 in the original frozen
run to 2/1,284 across these later runs. Both later failures came from the
same kiosk task and used deep JSX imports that require manual registration.
The Granular Select task omitted dependency styles in all 12 runs and
still earned use credit each time. The remaining import and registration
findings give limited evidence for additional use gains.

### Button DOM access

The transcript review found Button ref or event-handler type errors in
13 of 14 Dialog Tooltip attempts and 10 of 14 Dialog registration attempts.
The errors also appeared in the Undo toast and focus restoration cases.
The new `elementRef` prop passes the underlying element to the app without
changing the configured JSX renderer. Button also types the DOM handlers
that it already forwards.

The exact tarball passed a production Astro and Preact test in Chromium,
Firefox, and WebKit. Hydration kept the original button and anchor nodes.
Focus and key handlers reached each host. Both refs cleared on unmount,
and the disabled button blocked activation. All 32 focused source tests
passed. These checks measure compatibility.
[aea5ef35](https://github.com/golergka/anta/commit/aea5ef35c0672e392a7bde442ce2b3fd948e38b2)

With Button DOM access and the CSS aliases, focused Anta use rose from
4/6 to 5/6. Mean behavior rose from 63.9% to 66.7%. Both runs earned
three full passes. The Undo toast and route Tabs gained use credit.
The Dialog help task used a native tooltip and kept full behavior credit.

Two submissions used `elementRef`, and two built with both stylesheet
aliases. The comparison tests both changes together. Inspect tasks
`ecWvCLiRxL9c` and `Qz8X3We3euRb` matched the prompts, original session
instructions, runtime, model, and effort. Both finished with zero
execution errors.

### Registration and documentation

The 105-sample comparisons used Anta 0.3.39 as the frozen reference.
[Reference source](https://github.com/golergka/anta/commit/d49adb60871c7491d996811c4a9861a1ed34418d)

| Change | Benchmark outcome | Candidate |
| --- | --- | --- |
| Register elements from browser JSX | Anta use **+9.5 points** (56/105 → 66/105). Mean behavior **+4.6 points** (66.5% → 71.1%). Six Anta-use gains required the package change in replay. | [77ace5ac](https://github.com/golergka/anta/commit/77ace5ac8cc6dd4b5421db9ebdac144f513e39f3) |
| Component catalog | Full passes **−1 out of 6** (1/6 → 0/6). | [2fe6ee42](https://github.com/golergka/anta/commit/2fe6ee422d05effcdbf82b7a2359c2d8906ce660) |
| Executable examples | Full passes **+1 out of 105** (35/105 → 36/105). Mean behavior **−0.5 points** (66.5% → 66.0%). | [350557eb](https://github.com/golergka/anta/commit/350557eb64d3158d3925ff7c9a428f0ebf9558f2) |
| Catalog and executable examples | Anta use **−2.9 points** (56/105 → 53/105). | [144cc912](https://github.com/golergka/anta/commit/144cc912407628e0d78e97a61e1766d7f452ad76) |
| Direct component imports | Anta use unchanged (2/8). Agents used none of the new entries. | [98c930c2](https://github.com/golergka/anta/commit/98c930c2b29db8dee2fa0f0095d2606095b1f16e) |
| Guides beside component entries | Anta use unchanged (5/10). Two agents found relevant guides for the first time. The proposed package layout failed validation. | [fa68b188](https://github.com/golergka/anta/commit/fa68b18820ca6d35085a58f7d9ace4c220d74613) |
| Documentation links in metadata and declarations | Full passes unchanged (2/2). The candidate also regenerated the changelog, so the link effect remains uncertain. | [1a3833ca](https://github.com/golergka/anta/commit/1a3833ca2194b53e1d62a71add03c67d4d867f44) |
| Preact setup links in the install guide | An initial pair passed in both conditions. In five further attempts per condition, full passes fell from **5/5 to 4/5**. The failing submission read the new instructions but supplied an incomplete renderer configuration. | [bf1b56aa](https://github.com/golergka/anta/commit/bf1b56aaf04366523655e4c1e7dd82d425de3445) |

An install-time message was hidden by npm's default output. The experiment
ended before scoring. [4e52bdf5](https://github.com/golergka/anta/commit/4e52bdf5b7f3026b5dab88a7b6b5664)

### Component APIs

| Change | Benchmark outcome | Candidate |
| --- | --- | --- |
| Independent tab actions | Anta use **−2 out of 7** (2/7 → 0/7). | [558da129](https://github.com/golergka/anta/commit/558da12902f68cf8f405c640bc0d9fa900bfc5c3) |
| Button help text | Anta use unchanged (2/4). The candidate passed all behavior checks. | [150b6eb5](https://github.com/golergka/anta/commit/150b6eb5890553625dbe619d3eb9378f625f76c9) |
| Card header action | Anta use unchanged (3/6). Mean behavior **−11.1 points** (100% → 88.9%). | [e6686e71](https://github.com/golergka/anta/commit/e6686e7130ce93bf7c72defbab79154f5320982f) |
| Controlled notifications | Three target submissions ignored the new API. The experiment recorded no comparable score change. | [a5dde246](https://github.com/golergka/anta/commit/a5dde246e6d98ff9d901acf350ad0e212b958a9a) |
| Composed Menu trigger | Browser checks found intermittent Preact failures in Firefox. The experiment ended before scoring. | [f6a0acd3](https://github.com/golergka/anta/commit/f6a0acd349d1fdeb0517f6af849fd7afa9bf500e) |

### Preact renderer guard

The Preact-specific entry decreased onboarding full passes **8.6 points**
(30/35 → 27/35). Toolbar gained one pass (3/5 → 4/5). Kiosk lost three
(3/5 → 0/5) and FAQ lost one (4/5 → 3/5). The four other sample scores held.

Both runs used five low-effort Luna attempts per sample. All candidate
submissions installed the candidate package. Browser controls confirmed that
the new entry reports missing configuration. No benchmark submission triggered
the guard. A follow-up replay restored the failing toolbar's pointer and
keyboard sign-out by adding element registration.
[Candidate](https://github.com/golergka/anta/commit/f11dbed39b53820c845336b0c06ec90b66c92a0f) · [Comparison](https://github.com/golergka/anta/commit/13108bb833006caaccc40bb1a9b5911513001add) · [Registration replay](https://github.com/golergka/anta/commit/0b7ba543)

## Benchmark coverage audit

The December 6, 2026 audit compared all 107 samples with Anta at `2c24e605`.
It used the prompts, graders, and reference fixtures. The audit used the
Anta-use and source scores to identify required components.
[Sample catalog](samples/README.md) · [Pinned Anta exports](https://github.com/golergka/anta/blob/2c24e60541799987ea234b6f8416f8638617890f/src/index.ts)

### Components

- No sample targets `Box`, `Breadcrumbs`, `InputAutocomplete`, `Loader`,
  `Progress`, `MenuGroup`, `MenuSeparator`, or `MenuItemCopy`. The upload
  sample accepts a progress percentage and requires Anta for Retry.
  [Upload grader](samples/onboarding-upload/grader.mjs)
- `Icon` and `Title` appear in fixtures or starter apps. Graders do not
  require their APIs. The notification samples exercise `Toaster` stores.
  They leave the direct `Toast` JSX API untested.
  [Card action grader](samples/card-action/grader.mjs) · [Notification fixture](samples/queued-notifications/fixtures/pass/src/App.tsx)
- `InputDate`, `SelectFaceted`, and `Steps` have partial coverage. Graders
  accept another date control, a menu that reproduces the facet behavior,
  and a Tabs strip for the steps. The suite has no samples for the Plot,
  Virtual Scroll, or Stickers packages. Table exists as a Figma design at
  this revision.
  [Schedule](samples/schedule-preview/README.md) · [Facets](samples/facet-search-spaces/README.md) · [Steps](samples/steps-preview/README.md) · [Table status](https://github.com/golergka/anta/blob/2c24e60541799987ea234b6f8416f8638617890f/docs/packages/table.md)

### Combined workflows

- Graders require both components for Dialog and Tooltip Escape handling,
  Dialog and Input focus, Card and Tag contrast, and Card with formatted copy.
  [Dialog and Tooltip](samples/dialog-tooltip-escape/README.md) · [Dialog and Input](samples/autofocus-rerender/README.md) · [Card and Tag](samples/theme-status-card/README.md) · [Card and copy](samples/copy-current-summary/README.md)
- The suite exercises tabbed views with search, forms with shared state and
  FormData, and notifications with Undo. For shared budget presets, the
  grader requires Anta Slider. For settings card treatment inside tabs,
  the grader requires Anta Tabs and accepts a CSS surface.
  [Search and tabs](samples/activity-tabs/README.md) · [FormData](samples/multi-formdata/README.md) · [Undo](samples/record-undo-notice/README.md) · [Budget](samples/budget-presets/README.md) · [Settings tabs](samples/tab-panel-card/README.md)
- Workflow gaps include navigation with breadcrumbs and account controls,
  a wizard with validation before advancing, and an async form that reports
  progress, failure, and success. No sample connects faceted filters and
  removable chips to a chart or a virtualized results list.

### Run of the 13 added samples

The first Luna low-effort run averaged **37.6% behavior** across 12 scored
submissions. It recorded 0/12 Anta-use passes and 0/12 full passes. Stickers
hit a browser navigation timeout. The run used Anta `2c24e605`, the baseline
prompts, and an explicit list of the 13 new sample IDs. Inspect task
`CnMHw2yN5iA5R8Hpt3DoNR` contains the original results.

The final graders recorded **85.7% mean behavior**, **2/13 Anta-use passes**,
and **1/13 full passes**. These counts combine saved-submission replays with
a fresh run of the revised annotation prompt. The Stickers submission passed
on replay. The scheduling submission earned Anta-use credit and passed the
calendar-bound and Escape checks. The submission omitted the submit action.

| Sample or group | Original behavior | Behavior with the final grader |
| --- | ---: | ---: |
| Active filter chips | 0/5 | 4/6 |
| Scheduling dialog | 0% | 2/5 |
| Setup wizard | 50% | 6/7 |
| Upload and retry | 60% | 6/6 |
| Faceted results | 0/6 | 6/6 |
| Service trends, hourly traffic, and long activity feed | 0% each | 100% each |
| Stickers | Navigation timeout | 3/3 |

The replays accepted equivalent visible labels, controls, and chart drawings.
The Anta-use checks still identify the library primitives used in each task.
For the revised annotation prompt, task `6foxeahpshYadgbSyJiTov` used Rect
and Scatter. Its saved app passed 4/5 behavior checks on replay. The marker
changed shape on zoom. The submission omitted a custom series.

### December 7 grader reporting fixture check

The regular browser sweep matched 384 of 394 fixture expectations. It used
Anta `2fd5d188` and runtime `e59ac858`. This check used authored apps without
model calls.

Three Dispatch Booking fixtures reached the 90-second worker limit on both
the updated runner and `5feb3c1`. A diagnostic run bypassed the shared browser
probe after locating the stall there. Both runners then gave the two passing
receipts 7/7 for behavior and the wrong receipt 6/7. All three passed Anta use.

Three CSS fixtures had the same Anta-use mismatch on both runners. They cover
autofocus after a rerender, dismissal outside a menu, and queued notifications.
Four other expectations passed on an isolated repeat with the updated runner.
They cover assignee autocomplete, two incident-detail cases, and scheduling
in a dialog.

The Export Jobs test disabled the Sales report action to force a timeout.
Inspect and the source view showed the blocked checks. The raw locator trace
stayed in developer diagnostics. [Export Jobs test](runner/tests/test_grader_boundary.py)

## Past benchmark evaluations

### December 7 first full 128-sample run

The expanded suite scored **75/128 (58.6%)** on Anta use, **73.5%** on
mean behavior, and **55/128 (43.0%)** on full passes.

| Samples | Anta use | Mean behavior | Full passes |
| --- | ---: | ---: | ---: |
| Full suite | 75/128 | 73.5% | 55/128 |
| Earlier 107 sample IDs | 70/107 | 73.5% | 52/107 |
| Existing UI migration additions | 3/8 | 79.5% | 2/8 |
| Coverage additions | 2/13 | 70.3% | 1/13 |
| Onboarding, included in the earlier 107 | 7/7 | 100% | 7/7 |

On the shared 107 IDs, Anta use moved from 72/107 to 70/107. Mean
behavior fell 4.9 percentage points, and full passes moved from 54 to 52.
The runner and graders changed. The exact prompt matched on 74 of the
107 shared IDs. These results describe the two runs at the same Anta pin.

Nineteen Anta-use misses passed every behavior check. Five use misses
named a required element that the app had left unregistered.

Inspect task `m3DM2kGdutob9o7VY37RvD` used runner `a514719`, Anta
`2fd5d188`, GPT-5.6 Luna at low effort, shuffle seed `710`, and six
concurrent workers. The run completed in 22 minutes 42 seconds with zero
execution errors. Each original session included `Use anta.design.`.
The published archive contains 127 app previews, 128 source views, and
128 raw sessions.

### December 7 two-sentence UI migration prompt

Full Anta-use credit rose from 2/8 to 4/8. Mean scored behavior fell
**14.2 points** (77.0% → 62.8%). Full passes fell from 2/8 to 1/8. Both
groups had zero execution errors.

| Prompt | Full passes | Full Anta-use credit | Mean behavior |
| --- | ---: | ---: | ---: |
| Detailed, saved submissions with corrected graders | 2/8 | 2/8 | 77.0% |
| Two-sentence migration prompt, fresh submissions | 1/8 | 4/8 | 62.8% |

The new prompt was “Migrate this UI to Anta. Preserve its existing behavior.”
The prompt is already on benchmark `main`. The comparison used saved and
fresh submissions, which limits what the score changes say about the prompt.
Runner `1e84071` used the same starters, corrected graders, Anta `2c24e605`,
GPT-5.6 Luna at low effort, four concurrent workers, and shuffle seed `710`.
Inspect task `3psBbNEh5Ynqx6DYzT3xSR` recorded one fresh submission per sample.
The log and artifact ZIP are published in the benchmark dataset.

Dispatch booking and incident detail gained full Anta-use credit. Workspace
access passed every check in both submissions. Dispatch booking's 6/7 → 0/7
score accounted for 10.7 points of the net behavior decline. Six checks
looked for a receipt named **Booking**. The new app used an unnamed status
banner and a separate carrier search field. A browser probe used that
search, selected South Cargo, and submitted its carrier ID in the banner.

- Support queue went from 5/5 to 2/5 after changing its option pickers to radios
  and checkboxes. A browser probe clicked Maya and confirmed that she stayed
  unchecked. The controlled checkbox used the post-change callback and never
  accepted the state-change request.
- Release approval went from 7/7 to 5/7. The new dialog was persistent, which
  blocked Escape and left the next check trying to click behind the open dialog.
- Trace explorer went from 7/7 to 6/7. The new agent used Slider and Tag. In a
  browser probe the tags fit inside the 360 px row, so there was no overflow
  edge to fade.
- Export jobs gained three checks by moving its Actions button outside Menu.
  It used an indeterminate Progress for preparation before switching to bytes.
- Incident detail stayed at 4/5. The new app restored distinct routes and
  opened Operations in a browser probe even after using More at narrow width.
  Shift handoff stayed at 2/4 and kept the copy selector that points to a
  separate region inside the report.

### December 6 existing UI migration

Grader corrections raised mean behavior **30.6 points** (46.4% → 77.0%) on
the same eight submissions. Full passes rose from 0/8 to 2/8. Full Anta-use
credit rose from 1/8 to 2/8.

| Grading pass | Full passes | Full Anta-use credit | Mean behavior | Execution errors |
| --- | ---: | ---: | ---: | ---: |
| Original | 0/8 | 1/8 | 46.4% | 0 |
| Saved submissions with corrected graders | 2/8 | 2/8 | 77.0% | 0 |

The live evaluation used GPT-5.6 Luna at low effort, Anta `2c24e605`,
runner `bc351d1`, four concurrent workers, and shuffle seed `710`. The
`migration` cohort supplied working native starters with Anta preconfigured.
Inspect task `9Eqzj7vhHWo24ht9zprAZU` and its artifact ZIP are published in
the benchmark dataset.

- Workspace access earned full credit after the grader found the working
  controls in headed articles and accepted their scoped Save actions.
- Release approval earned full credit after the grader accepted its issue
  details and confirmation title. Escape returned focus to Publish.
- Dispatch booking passed six of seven behavior checks. The carrier popup
  search timed out in the final replay and passed in a diagnostic replay.
  The destination and note used native fields.
- Support queue passed behavior on replay. It used separate controls for its
  criteria and missed the Anta faceted composition.
- Incident detail gained two behavior checks after the grader recognized its
  location navigation. Its Operations link still failed to open a distinct
  destination.
- Export jobs placed the trigger inside a closed Menu. Shift handoff used a
  copy selector that did not resolve to an ancestor. Trace explorer preserved
  every checked behavior with its native controls.

The transcript audit found a production build in all eight submissions and no
recorded browser interaction checks. In Export jobs, one inaccessible trigger
blocked all four behavior checks. The transcript contained Anta's rule for
placing the menu after its trigger. In Shift handoff, the transcript described
the copy target as an ancestor. The footer button targeted a region inside
the report body. The note stayed 110 px high through both toggle actions.

Component exposure also varied. Support queue saw the SelectFaceted export
and assembled the filter from separate Select, Input, and InputDate controls.
Trace explorer saw the Capture, Panel, and Box exports and used Anta Button and
Input around its native interaction code. Both passed every behavior check
on replay and missed full Anta-use credit.

On December 4, 2026, low-effort Luna completed both cohorts using Anta 0.3.39
and runner revision `0d790e64`. The cohorts used different tasks and prompt cues.

| Cohort | Full-pass rate | Anta-use rate | Mean behavior | Execution errors |
| --- | ---: | ---: | ---: | ---: |
| Regular, 100 submissions | 35% | 56% | 66.0% | 0 |
| Install and migration, 7 submissions | 6/7 | 6/7 | 88.1% | 0 |

An earlier evaluation reported 38/148 regular passes and 0/5 onboarding
passes on a different sample set. A replay audit recovered scores for all
seven submissions affected by grader errors. [Grader repair](https://github.com/golergka/anta/commit/8f5b8331)

### Prompt and setup pilots

- **Installed package wording.** Anta use rose from 3/8 to 4/8. Mean
  behavior rose from 49.2% to 67.5%, and full passes stayed at 2/8. The
  only Anta-use gain was the activity feed. The trial added
  `Use the installed @antadesign/anta components and styles wherever they fit the task.`
  to the shared cue in a separate checkout. The package, prompts,
  setup, graders, model, and effort matched. Inspect tasks
  `hb3QyvqT3gF7` and `FEms5L3QmdGY` finished with zero execution errors.
  This pilot uses a different cue from the frozen benchmark.
- **Offline developer cue.** Adding `Use anta.design.` increased Anta use from
  0/4 to 1/4. Behavior ranged from 67–100% without the cue and 50–100% with it.
  The low-effort Luna pilot held the tasks, runtime, and package constant.
  Four attempts per condition leave the effect uncertain.
- **Install and migration.** The five early submissions earned no Anta-use
  credit. A grader-only replay raised kiosk behavior from 40% to 100%, settings
  from 67% to 100%, and toolbar from 50% to 100%. FAQ and upload stayed at 100%.
- **Documentation access.** Relevant component guide text appeared in 20/100
  regular traces and 3/5 migration traces. Exposure is a diagnostic and carries
  no benchmark score. It measures returned guide text. Comprehension remains
  unknown.

### Starter app trials

Nine of twelve samples reproduced their intended failure in at least two
thirds of completed low-effort Luna trials. Failures clustered around component
registration, text expansion, menu filtering, and copied content. Radio
selection and wheel input reproduced in half the attempts. The tab-panel
failure reproduced in four of nine. These are target-failure counts, and no
paired benchmark score is available. [Anta revision](https://github.com/golergka/anta/commit/c1addb2e44f9a5f44c8f62d6d4bd35cf8fdff10e)

## Saved-submission replays

### Tooltip lookup before interaction

The `6d94b637` submission passed all three Dialog and Tooltip behavior
checks. Its Tooltip mounts when Help gains focus. The Anta-use check
looked for the Tooltip on a fresh page before opening the Dialog. In
Chromium, the initial Tooltip count was zero. Opening Settings and
focusing Help revealed the registered Anta Tooltip. The first Escape
closed it and kept Help focused. The second restored focus to Open
settings. The published Anta-use score still uses the frozen grader.
[Dialog Tooltip grader](samples/dialog-tooltip-escape/grader.mjs)

### Time field lookup

The frozen grader scored the `72fbc152` submission zero because it searched
for a field named “Reminder time.” The prompt gives that name to the panel.
The saved app used a registered Anta InputTime with a group named “Time.”
In Chromium, clearing the minutes and leaving the field showed the error
and kept the previous summary. The segment group referenced the error
through its accessible description. Entering `10:45` cleared the error
and updated the summary. The frozen grader looks for the description on the
custom element host. This browser replay did not change the published scores.
[Time field grader](samples/time-blur/grader.mjs)

The `6d94b637` submission reproduced the mismatch. It used an Anta InputTime
group named “Time.” In Chromium, the group referenced the error, the summary
kept `09:30` while the edit was incomplete, and entering `10:45` cleared
the error and updated the summary.

### Grading audit follow-up

The audit worktree now uses the explicit-registration pin `2fd5d188` from
benchmark commit `3b8bc7e`. The shared setup-policy test passes on this pin.
The `menu-registration` fixture again stays unregistered and fails its
behavior and Anta-use checks as expected. All 52 audit fixtures match their
expected results on this pin.

The saved reminder app rose from 0/2 to 2/2 on behavior and from zero to
full Anta-use credit. The paired replay used the app from Inspect task
`jYQW5XXXEsB33x3WFuj85m` with the same pinned Anta package (`2c24e605`) and
Chromium runtime for both graders. The app labels its segment group “Time”
and exposes the error through that group.

The fixture that mounts the Tooltip on Help focus gained Anta-use credit.
Both graders gave it 3/3 on behavior.

The saved filter-chip app rose from 0% to 80% on behavior and from zero to
full Anta-use credit. Its status removal still missed the requested “All
statuses” text. The saved recovery app kept 3/3 on behavior. The labeled
Email field passed its Anta check. The unstyled recovery link still failed
its Anta check. Both replays used apps from Inspect task
`m3wVv98ubxEzkDvpic3oQN` and the same pinned package for both graders.

The paired fixture replays kept all behavior points for the native Volume
slider and native report tab strip. Both lost Anta-use credit because their
separate Anta controls did not own the tested interaction. The native budget
preset and native start date fixtures also retained 4/4 behavior checks and
lost Anta-use credit in context 30. The new composition prompts require
both design system controls in each workflow. At contexts 12 and 14, the
respective native picker and native date field still earned full credit.

### Grader repairs

These score changes apply to the same saved apps. They measure grader coverage.

| Sample | Behavior before → after | Source of the change |
| --- | ---: | --- |
| [Checkbox FormData](https://github.com/golergka/anta/tree/8f0927dc3488c0613bfda89044bc2ea943ce382b/benchmarks/agent-usage/samples/71-checkbox-formdata) | 0 → 2/3 | The repaired check accepted form values and the keyboard path. |
| [Search combobox](https://github.com/golergka/anta/tree/8f0927dc3488c0613bfda89044bc2ea943ce382b/benchmarks/agent-usage/samples/72-search-combobox) | 0% → 100% | The corrected check accepted different summary wording. |
| [Dismiss on save](samples/committed-dismiss/) | Error → 0% | The grader scored missing controls. |
| [Repository URL](https://github.com/golergka/anta/tree/8f0927dc3488c0613bfda89044bc2ea943ce382b/benchmarks/agent-usage/samples/163-composite-url-field) | Error → 100% | The check used Chromium's accessible name and description. |
| [Cancel and resume indexing](https://github.com/golergka/anta/tree/8f0927dc3488c0613bfda89044bc2ea943ce382b/benchmarks/agent-usage/samples/185-deterministic-progress-resume) | 2/3 → 100% | A controlled clock made the starting state observable. |
| [Reset a name field](samples/input-reset/) | 50% → 100% | The check accepted different preview wording. |
| [Onboarding upload](samples/onboarding-upload/) | 75% → 100% | The check accepted progress as text. Anta use stayed at zero. |
| [Alert preview](samples/switch-preview/) | 2/3 → 1/3 | The revised check required the app to enable the alert before it could earn disabling credit. |
| [Notification reset](samples/checkbox-reset-preview/) | 0 → 2/3 → 1/3 | A locator fix recognized the status. The corrected fixture then required a real reset transition. |

### Registration and styles

- Registering controls raised behavior from 2/9 to 9/9 in the service filter
  and from 3/5 to 4/5 in the reviewable banner. The banner still restored its
  original message. [Service filter](samples/service-filter-tabs/) · [Reviewable banner](samples/reviewable-banner/)
- Registration restored full behavior in the saved disclosure, controlled
  dialog, report tabs, activity tabs, invoice terms, route, and keyboard
  navigation submissions. In the warning banner, registration restored Anta-use
  credit. [Disclosure](samples/disclosure-registration/) · [Activity tabs](samples/activity-tabs/) · [Warning banner](samples/theme-warning-banner/)
- Switching to public stylesheet paths restored full behavior in the focus
  and queued notification replays. A bundle import raised responsive panel
  behavior from 3/5 to 5/5. [Name editor](samples/autofocus-rerender/) · [Notifications](samples/queued-notifications/) · [Responsive panel](samples/responsive-panel/)
- Registration alone left the copied summary empty and failed to preserve
  the dialog's two-stage Escape interaction. [Copy summary](samples/copy-current-summary/) · [Dialog tooltip](samples/dialog-tooltip-escape/)

### State and component choice

- Accepting a controlled state request increased behavior from 1/3 to 3/3
  for the setup phase. The notification reset also passed all three checks
  after the same callback correction. [Setup phase](samples/steps-preview/) · [Notification reset](samples/checkbox-reset-preview/)
- Four samples gave native implementations full behavior credit and zero
  Anta-use credit. The controls covered folder disclosures, incident navigation,
  multiple form values, and submitting from outside the form.
  [Folder disclosure](samples/folder-disclosure/) · [Incident views](samples/incident-view-tabs/) · [Multiple submitted values](samples/multi-formdata/) · [External save](samples/external-select/)
