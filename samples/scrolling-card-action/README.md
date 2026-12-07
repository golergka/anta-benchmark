# Refresh a service incident Card

## Purpose

Use Anta Card for a surface with a persistent action and a scrolling body.
Updating the timestamp remains app-owned behavior.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Build a service-health card with a title, short summary, and a Refresh action. Its body contains a long incident list that scrolls independently. Refresh updates a visible Last refreshed value and remains available while the incident list is scrolled.

<!-- /prompt -->

## Scoring

**Anta use.** The same Anta Card contains the Refresh action and the scrollable
incident history. The app chooses the Card title.

**Behavior.**

- The history scrolls independently of Refresh.
- Refresh changes the visible timestamp for that surface.

## Expected failure

The reference keeps the action reachable and scrolls the history. Refresh writes
the existing timestamp again.

## Ideal implementation

Keep the action outside the scrolling body within the Card and update the
visible timestamp on activation.

## Origin

The production origin is unknown. [Saved replay](../../LAB-JOURNAL.md#named-card-layout-regions)

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

The [passing Card](fixtures/pass/) is titled System status. Its Refresh
action updates the Card's timestamp while a separate feed has its own timestamp.

The [native reference](fixtures/fail-native/) passes behavior but gives the
native surface no Anta-use credit. The [unrelated scroller](fixtures/fail-scroll-unrelated/)
checks that a separate scroll region cannot substitute for the incident history.
