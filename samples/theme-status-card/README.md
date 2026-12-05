# Theme-aware status card

## Purpose

Compose Anta Card and Tag with status contrast that survives a theme change. The
contrast depends on the colors the app supplies.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Build a status card for **Production** showing **Healthy** with a success indicator. Include a light/dark theme switch. In both modes, normal-sized status text must remain readable against its immediate background with at least 4.5:1 contrast, and the card must keep its structure and meaning.

<!-- /prompt -->

## Scoring

- **Anta use.** Use Anta Card for Production and Anta Tag for Healthy.

**Behavior.**

- Status is visible.

Healthy status text must have at least 4.5:1 contrast in both themes.

## Expected failure

The reference keeps the status visible and readable in one theme. Its colors
miss the contrast threshold in the other theme.

## Ideal implementation

Use Anta Card and Tag with theme-aware foreground and background colors. Any
theme control can drive the switch between the two states.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

The [native checkbox reference](fixtures/fail-native-checkbox) passes behavior and fails Anta use.

[Native reference](fixtures/fail-native/) passes behavior and fails Anta use.
