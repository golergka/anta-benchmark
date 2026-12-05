# Move between message tabs with Home and End

## Purpose

Preserve Anta Tabs' Home and End keyboard behavior through registration and
application of controlled selection requests.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

In an empty React app, build tabs for Inbox, Mentions, and Saved, initially Inbox. With a tab focused, Home must select Inbox and End must select Saved. Each move must update the visible panel and the selected tab semantics.

<!-- /prompt -->

## Scoring

**Anta use.** The view selector uses a registered Anta Tabs strip.

**Behavior.** End from Inbox selects Saved and shows its panel. Home from Saved
selects Inbox and shows its panel. Accessible tab names can include counts.

## Expected failure

The reference includes the three panels but leaves the tab controls
unregistered. Neither keyboard transition selects the required panel.

## Ideal implementation

Register Tabs, tabs, and panels. Apply the selection requests so Home and End
reveal the first and last enabled panels.

## Origin

The production origin is unknown. [Replay results](../../LAB-JOURNAL.md#registration-and-styles)

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)
