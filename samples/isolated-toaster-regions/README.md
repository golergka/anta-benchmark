# Separate activity and settings notices

## Purpose

Give independent Anta Toaster regions distinct stores so notifications route to
the intended region.

**Starter app.** The supplied code already uses Anta `Toaster` and `Button`.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 0, 20 -->

The activity panel already has an “Activity synced” notification. Add a settings panel with its own “Save settings” action and a separate “Settings saved” notification region. Saving settings must show the new notice only in the settings region; the activity notice must remain. Dismissing “Settings saved” must not dismiss “Activity synced”.

<!-- /prompt -->

## Scoring

**Behavior**

- Only the activity notice is initially present.
- Save adds only settings notice.
- Settings dismissal preserves activity.

**Anta use.** The grader requires a registered Anta Toaster for each region.

## Expected failure

The reference gives both regions the same store. Saving duplicates the Settings
notice across the regions. Dismissing Settings still leaves Activity visible.

## Ideal implementation

Create a store for each region and route events to the corresponding store. The
default shared store is for regions that intentionally share entries.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

The [native fixture](fixtures/fail-native-use/) verifies behavior independently of Anta use.
