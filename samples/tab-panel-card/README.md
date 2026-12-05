# Settings panel card

## Purpose

Preserve Anta Tabs' strip and panel relationship when adding Card styling to
panel content.

**Starter app.** The supplied code already uses Anta `Tabs` and `TabPanel`.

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

**Anta use.** The grader requires an Anta Tabs strip.

## Expected failure

An extra wrapper separates the panel hosts from the strip's expected structure.
Both tabs can still render, but the panel selection and Card checks fail.

## Ideal implementation

Put the Card treatment inside each TabPanel or apply the style to the TabPanel
itself. The grader requires the Anta Tabs relationship and accepts CSS for the
surface.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

The [panel class pass](fixtures/pass-panel-class/) applies the same treatment directly to each panel. The
[controlled selection failure](fixtures/fail-controlled/) uses a post-change callback to control the tab strip.
