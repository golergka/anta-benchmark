# Skip a disabled menu command

## Purpose

Register Anta Menu and its items so its keyboard focus logic can skip disabled
commands.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Build a project menu opened by an **Actions** button. List **Open**, disabled **Export**, and **Delete** in that order. Opening by keyboard focuses the first command. Arrow navigation skips disabled commands, and Enter activates the focused command. Delete closes the menu and shows **Project deleted**.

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
