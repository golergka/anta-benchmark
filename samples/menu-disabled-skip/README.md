# Skip a disabled menu command

## Purpose

Register Anta Menu and its items so its keyboard focus logic can skip disabled
commands.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

In an empty React app, build a Project actions menu in this order: Open, disabled Export, Delete. Open it with the keyboard from an Actions button. With Open initially focused, press ArrowDown once; focus must skip disabled Export and reach Delete. Press Enter to activate Delete and show “Project deleted”.

<!-- /prompt -->

## Scoring

**Behavior**

- One ArrowDown skips disabled Export to Delete.
- Enter activates Delete.

**Anta use.** The grader requires a registered Anta Menu for the available actions.

## Expected failure

The unregistered wrappers never establish the menu keyboard path. ArrowDown
cannot focus Delete and Enter cannot activate it.

## Ideal implementation

Register the menu and item elements and disable Export. Let Menu move focus over
that item and apply the selected command.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)
