# Incident detail navigation

## Purpose

Exercise Anta Breadcrumbs, Tabs, TabPanel, and Title when migrating an existing incident page. [Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Modernize the existing incident detail page. Keep the Operations, Payments, and EU ancestor links and identify INC-184 as the current location. On narrow screens, place the middle links under More. Keep Summary, Events, and Notes as peer views, with pointer and keyboard navigation. Changing views must update the URL and preserve keyboard focus.

<!-- /prompt -->

## Scoring

Behavior checks the location, an ancestor destination, narrow-screen menu, URL, and keyboard selection. Anta use checks the location navigation, view strip, panel, and page title.

## Expected failure

The native implementation retains its navigation and view behavior but does not use Anta. The partial implementation keeps Anta controls but leaves the title native.

## Ideal implementation

Use Breadcrumbs with a responsive item limit, controlled Tabs with matching TabPanel children, and Title. Apply selection requests to the URL and selected view.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/) · [Partial use](fixtures/fail-partial/).
