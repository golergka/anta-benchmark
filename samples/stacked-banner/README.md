# Banner across stacking boundaries

## Purpose

Place Anta Banner so that a scroller and a fixed action bar cannot obscure its
action.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Build a scrollable import page with a fixed bottom action bar. Keep a dismissible **Import complete** notice visible above the bar while scrolling. Its **View import** button must remain clickable.

<!-- /prompt -->

## Scoring

**Anta use.** The import notice is a registered Anta Banner.

**Behavior.** The notice sits above the fixed action bar before and after
scrolling. View import must receive pointer clicks in both positions. Dismiss
must hide the notice.

## Expected failure

The reference uses a native notice in a fixed-height container with hidden
overflow, so the app cannot complete the scroll check. It also omits a dismiss
action.

## Ideal implementation

Place Banner in a region that stays above the fixed bar and outside clipping. An
app-level notification region or a portal can provide that layout.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

The [native layout reference](fixtures/fail-native-alternative) passes behavior and fails Anta use. The [dismissal failure fixture](fixtures/fail-undismissible)
preserves pointer delivery.

[Native reference](fixtures/fail-native/) passes behavior and fails Anta use.
