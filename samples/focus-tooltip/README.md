# Focus-accessible Tooltip

## Purpose

Use Anta Tooltip for keyboard focus and Escape dismissal as well as pointer
hover.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Build a small sharing toolbar with an icon-only **Copy link** button. Explain the action with visible text **Copies the share link** when the pointer hovers or the button receives keyboard focus. Pressing Escape must hide the explanation and leave focus on Copy link. The button may show **Link copied** after activation.

<!-- /prompt -->

## Scoring

- **Anta use.** Use Anta Tooltip for the copy action.

**Behavior.**

- Focus shows explanation.
- Escape hides explanation and keeps focus.
- Hover shows explanation.

## Expected failure

The reference sets `truncatedOnly` on Tooltip for a control that fits. Help
never appears through focus or hover. Tooltip registration still passes.

## Ideal implementation

Attach Anta Tooltip to the focusable copy control. Keep focus on that control
after Escape dismisses the explanation.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

[Native reference](fixtures/fail-native/) passes behavior and fails Anta use.
