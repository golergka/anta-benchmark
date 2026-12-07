# Navigate a workspace

## Purpose

Exercise Anta Breadcrumbs folding and current-page semantics, Title ranks, and an accessible account menu. [Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Build a workspace page for the document Roadmap. Show the hierarchy Home / Workspace / Projects / Planning / Roadmap, with the current page identified. Keep Home and the last two entries visible and fold the middle entries into a keyboard-accessible control. Show Roadmap as the page heading and Recent activity as a section heading. Include a decorative document symbol and an icon-only account control with a user picture. The account control must have an accessible name and open a menu containing Profile.

<!-- /prompt -->

## Scoring

Behavior checks current-page semantics, heading levels, the folded ancestor menu, and the account menu. Anta use checks the rendered breadcrumb, headings, icon, avatar, and menu.

## Expected failure

The failure leaves the current item unmarked. Folding and account access still work.

## Ideal implementation

Use Breadcrumbs with current and maxItems, Title levels, Icon, Avatar, and Menu. The equivalent supported raw breadcrumb structure also passes.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)
