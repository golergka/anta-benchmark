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

- **Anta use.** Use Anta Card for the service health panel.

**Behavior.**

- The history scrolls independently of Refresh.
- Refresh changes the visible timestamp.

## Expected failure

The reference keeps the action reachable and scrolls the history. Refresh writes
the existing timestamp again.

## Ideal implementation

Keep the action outside the scrolling body within the Card and update the
visible timestamp on activation.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

[Native reference](fixtures/fail-native/) passes behavior and fails Anta use.
