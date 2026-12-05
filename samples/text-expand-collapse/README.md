# Incident summary

## Purpose

Configure Anta Text for reversible expansion when the default expandable
behavior only provides Show more.

**Starter app.** The supplied code already uses Anta `Text`.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Make the Incident summary expandable like Release notes. Readers should be able to show the full summary and collapse it again repeatedly.

<!-- /prompt -->

## Scoring

**Behavior**

- Starts collapsed with a show-more control.
- Expands the full summary.
- Collapse control stays available.
- Collapses again.
- Can expand again.

**Anta use.** The grader requires expandable Anta Text for the incident summary.

## Expected failure

The reference opens the full summary. It provides no collapse action, so the
collapse and reopen cycle cannot complete.

## Ideal implementation

Set `expandable` and `collapsible` on Text for the built-in round trip. A
controlled implementation can provide equivalent expansion and collapse.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

The [controlled pass](fixtures/pass-controlled/) uses application state to provide the
same behavior.
