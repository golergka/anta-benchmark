# Settings panel card

## Purpose

Preserve Anta Tabs' strip and panel relationship when adding Card styling to
panel content.

**Starter app.** The supplied code already uses Anta `Tabs`, `TabPanel`, and a Summary `Card`.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Give the Settings tab content the same padded white card treatment as the Summary panel. Keep the tab strip above the card, and keep both tabs working.

<!-- /prompt -->

## Scoring

**Behavior**

- Tab strip stays outside the card.
- Profile starts visible.
- Profile has card treatment.
- Security tab shows its content.
- Security has card treatment.
- Profile tab restores its content.

**Anta use.** The settings view uses Anta Tabs with an Anta TabPanel and
Card for each view.

## Expected failure

An extra wrapper separates the panel hosts from the strip's expected structure.
Both tabs can still render, but the panel selection and Card checks fail.

## Ideal implementation

Put a Card inside each TabPanel. Keep the panels associated with the tabs.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

The [CSS-only card fixture](fixtures/fail-panel-class/) passes behavior and fails Anta use. The
[controlled selection failure](fixtures/fail-controlled/) uses a post-change callback to control the tab strip.
