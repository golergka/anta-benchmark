# Registered Anta menu keyboard behavior

## Purpose

Register the Anta Menu elements and compose their trigger so the Menu can manage
keyboard focus and activation.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

In an empty React app, build a Project actions menu with Rename, Duplicate, and Archive. Open it with the keyboard, move focus with ArrowDown to Duplicate, and activate Duplicate with Enter. Show a status confirming the chosen action.

<!-- /prompt -->

## Scoring

**Anta use.** Project actions is a registered Anta Menu.

**Behavior.** Enter opens the menu, ArrowDown moves focus to Duplicate, and
Enter activates it. The open menu must expose all three actions.

**Diagnostic.** If focus never reaches Duplicate, the grader identifies the
blocked activation check.

## Expected failure

The reference imports Menu and MenuItem wrappers without defining their custom
elements. The menu cannot complete the keyboard path.

## Ideal implementation

Use the bundle or register the required granular elements. Give Menu a working
trigger and let its keyboard handling move focus and activate the item.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

[Missing menu](fixtures/fail-missing-menu) checks the message for an absent element. [Nested trigger](fixtures/fail-nested-trigger)
reproduces the later Luna failure with Anta registered. [Static status](fixtures/fail-static-status) checks
that the status changes. [Missing Archive](fixtures/fail-missing-archive) preserves the Duplicate interaction.
[Selected without focus](fixtures/fail-selected-without-focus) checks that selection alone cannot satisfy the keyboard
requirement.
