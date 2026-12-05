# Reset an input and independent preview

## Purpose

Synchronize app-owned preview state with Anta Input when a native form reset
restores the field.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

In a native form, start with a Name field defaulting to **Ada** and an independent preview showing **Ada**. After editing to **Lin**, native form Reset must restore the field to **Ada** and update the preview to **Ada**.

<!-- /prompt -->

## Scoring

**Behavior**

- Reset restores the field.
- Editing and then resetting updates the preview.

**Anta use.** The grader requires the Name field to be an Anta Input.

## Expected failure

The Input resets visually. The preview still shows the edited value because it
only follows edits.

## Ideal implementation

Reset the preview to the same initial value as the Input. Either track a
controlled value or let the form reset the Input and synchronize the preview.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

[Alternate preview pass](fixtures/pass-wording) uses different preview wording.
