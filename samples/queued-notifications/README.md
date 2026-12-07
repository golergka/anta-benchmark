# Dismiss two durable notifications independently

## Purpose

Compose independently dismissible Anta notifications so closing one entry
preserves the other.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

A single **Save form** action must show **Profile saved** and **Audit queued** together. Each notice stays visible until dismissed and has its own dismiss action.

<!-- /prompt -->

## Scoring

**Anta use.** The page uses a registered Anta Toaster.

**Behavior.** Save shows both notices. Dismissing the profile notice leaves the
audit notice visible until independently dismissed.

## Expected failure

The reference uses one visibility flag for both native notices. Both appear
after Save, but dismissing the first removes the second too.

## Ideal implementation

Give the notices distinct state or manager entries. Apply each dismissal to the
notice that requested it.

## Origin

The production origin is unknown. [Replay results](../../LAB-JOURNAL.md#registration-and-styles)

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

The [historical stylesheet fixture](fixtures/fail-css/) cannot render the form.
