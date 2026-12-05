# Anta benchmark lab journal

This journal records what changed benchmark scores. Anta-use and full-pass
rates count submissions. Behavior is the mean fraction of behavior checks
that pass. Score deltas use percentage points unless a table gives counts.
Saved-submission replays isolate changes to the package or grader. Fresh
submissions measure changes in agent performance.

## Library experiments

Automatic registration produced the largest observed gain in Anta use.
Documentation changes helped agents find examples, with mixed score changes.
The component API pilots gave no observed Anta-use gain.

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

## Past benchmark evaluations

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
