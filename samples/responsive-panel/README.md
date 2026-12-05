# Responsive settings Panel

## Purpose

Use Anta Panel as the settings surface while keeping its content and Save action
usable across viewport sizes.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Build a settings workspace. Show **Workspace settings**, a short description, and fields for **Project name** and **Region** in a panel. The fields can share a row at wide widths. Below 520 px, keep both fields inside the panel without horizontal overflow. **Save settings** shows **Settings saved** at both widths.

<!-- /prompt -->

## Scoring

- **Anta use.** Use Anta Panel for the settings.
- **Behavior.** Check that both fields fit inside the panel and Save reveals its confirmation at both viewport widths.

## Expected failure

The reference uses a native container with a fixed-width field row and an inert
Save control. Its confirmation appears before activation. Another fixture
preserves layout but leaves Save unregistered.

## Ideal implementation

Place responsive fields and a working Save action inside Anta Panel. The footer
placement is open.

## Origin

The production origin is unknown. [Replay results](../../LAB-JOURNAL.md#registration-and-styles)

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

[Unregistered submit control](fixtures/fail-unregistered-submit) keeps the Panel layout and isolates the Save failure.

[Anta field reference](fixtures/pass-anta-fields) uses Inputs inside the Panel.

The [plain panel fixture](fixtures/fail-native-use/) passes the behavior checks without Anta usage. The checks
verify both fields are inside the panel and fit at each viewport; Save must
reveal the confirmation after activation.

[Native reference](fixtures/fail-native/) passes behavior and fails Anta use.
