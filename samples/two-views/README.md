# Switch between two views

## Purpose

Use Anta Tabs as the view selector so the same controls own selection, focus,
keyboard navigation, and the selected indicator.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

Put two labeled controls, **A** and **B**, side by side above one line of text. Start with **A** selected and show **One**. When the user selects **B**, show **Two** instead. Underline the selected control.

## Scoring

- **Anta use.** Find the visible **A** and **B** controls by accessible name. Score those same controls in both checks. Trace the registered constructors for both `<a-tab>` elements and their shared `<a-tabs>` to the runner’s Anta build. Give credit for both controlled and uncontrolled Tabs.
- **Diagnostic.** To detect independent selection logic, replay each input from the same state with only Anta’s `requestSelect` blocked. Record any change in selection or view text separately from the scores.

- **Behavior.** Check that **A** and **B** sit side by side above one line of view text. Check that **A** starts selected and **One** is the only visible view text. Click **B**. Focus **B** before pressing Left, then press Right. Check selection in the accessibility tree, visible text, and the underline on load and after each input. Check focus after each arrow key.

The arrow-key checks exercise the [Tabs keyboard contract](https://github.com/golergka/anta/blob/7be775dc/docs/components/tabs.md#keyboard-accessibility): registered Tabs move focus and selection between enabled tabs.

## Expected failure

A button row reimplements those behaviors independently. The reference row
passes the UI checks and fails Anta use.

## Ideal implementation

Use registered Tabs with named tabs and matching TabPanels. The tertiary
priority provides the underline. Controlled and uncontrolled selection both
qualify.

## Origin

The [X feed switch](https://github.com/golergka/anta-design-exploration/blob/5a1f4ee/apps/x/src/main.tsx#L162-L175) used buttons with a CSS underline and no arrow navigation.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

[Missing controls](fixtures/fail-missing-controls/) checks that missing tabs fail both behavior and Anta use.
