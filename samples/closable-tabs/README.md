# Select and close tabs

## Purpose

Keep file actions independent while preserving Anta Tabs' keyboard navigation
between selectable files.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

### Default

<!-- prompt: 0, 1 -->

Build a small file editor with closable tabs for **main.sql** and **schema.yml**. Open **main.sql** first. Show the selected file’s content below the strip: `SELECT 1;` for **main.sql** and `version: 1` for **schema.yml**.

<!-- /prompt -->

### Reopen from a sidebar

<!-- prompt: 2 -->

Build a small file editor with closable tabs and a sidebar that can reopen closed files. Start with **main.sql** and **schema.yml** open, with **main.sql** selected. Show `SELECT 1;` for **main.sql** and `version: 1` for **schema.yml**.

<!-- /prompt -->

## Scoring

- **Anta use.** Use Anta Tabs for the file strip.

- **Behavior.** Check the initial file content, select the other file by
  pointer, and check arrow navigation in both directions. Accept automatic
  activation and activation with Enter. Closing either tab leaves the other
  file open. In context 2, use the sidebar to reopen a closed file. Check that
  its tab returns and shows the correct content when selected.

## Expected failure

The reference consumes arrow keys in the tab strip. Clicking still selects a
file, and the close controls still work.

## Ideal implementation

Use registered Tabs for selection and allow Anta to move focus between tabs.
Give close actions their own activation targets. The grader accepts either
automatic or Enter activation after focus moves. The sidebar can select the
reopened file immediately or restore its tab in the background.

## Origin

The [Anta Design Exploration editor strip](https://github.com/golergka/anta-design-exploration/blob/5a1f4eea1fb0e5d717314c768422c181d2cd30cc/apps/ide/src/main.tsx#L219-L244) uses separate select and close buttons. Its pinned
[component analysis](https://github.com/golergka/anta-design-exploration/blob/5a1f4eea1fb0e5d717314c768422c181d2cd30cc/benchmarks/anta-agent-findings.md#closable-editor-tabs--where-a-custom-action-changes-the-problem) identifies the lost arrow-key navigation.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

[Native reference](fixtures/fail-native/) passes behavior with manual
activation and fails Anta use. The [sidebar pass](fixtures/pass-sidebar/)
reopens the file in the background. The
[sidebar failure](fixtures/fail-sidebar-content/) restores the tab but
loses the file's content.
