# Banner across stacking boundaries

## Purpose

Place Anta Banner so that a scroller and a fixed action bar cannot obscure its
action.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Build a scrollable import page with a fixed bottom action bar. Show a dismissible **Import complete** notice with a **View import** action. The notice must remain visible above the action bar, and the View import button must receive the pointer click both before and after the page is scrolled.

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
