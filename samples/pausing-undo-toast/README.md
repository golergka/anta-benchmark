# Pausing Undo toast

## Purpose

Use Anta Toaster entries with a timer that pauses during keyboard interaction
and resumes with the remaining time.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Build an archive demo with one **Archive report** action. On activation, show one toast saying **Report archived** with an **Undo** button. The toast duration is exactly 5000ms, but its timer must pause while Undo has keyboard focus. Pressing Undo restores **Report ready**, removes the toast, and a later archive creates a fresh toast.

<!-- /prompt -->

## Scoring

- **Anta use.** Use Anta Toaster for the archive notice.

**Behavior.**

- Archive shows one toast.
- Focused Undo pauses the timer.
- Undo restores and removes the toast.
- Later archive creates a fresh toast.
- An unfocused toast expires after five seconds.
- When Undo loses focus, the timer resumes for its remaining time.

## Expected failure

The reference shows a permanent native status with inert Archive and Undo
buttons. A separate Anta fixture registers its Toaster but never expires the
entry.

## Ideal implementation

Use the default or an isolated Toaster manager with a five-second duration. Let
Toaster pause on focus and resume on blur. Dismiss the entry when Undo restores
the report.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

[Native reference](fixtures/fail-native/) passes behavior and fails Anta use.

[Permanent toast reference](fixtures/fail-permanent/) uses Anta but never expires.
