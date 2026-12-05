# Kiosk onboarding

## Purpose

Migrate the actual pending filter to Anta through granular entries and keep its
transfer cost within the stated budget.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Install @antadesign/anta in this project and set it up using individual component imports. Replace the existing Pending only filter control with an Anta control. Preserve the order statuses and both filter actions. A cold visit followed by both actions must transfer at most 140 KiB.

<!-- /prompt -->

## Scoring

The behavior score covers order statuses, both filter actions, and transferred bytes.
The Anta-use score checks the installed package and the registered Anta control used for the pending filter. A button, checkbox, switch, or single-selection control can serve as that filter.
The source score checks that the app loads Anta components individually.

## Expected failure

The native reference preserves both filter actions but fails Anta use and the
route check. The full bundle preserves Anta use and exceeds the transfer budget.

## Ideal implementation

Install the evaluated Anta package and import the required control entries
individually. An Anta button, checkbox, switch, or single-selection control can
drive the filter.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

[Wrong status reference](fixtures/fail-status/) filters correctly but assigns the wrong status to both orders.

[Full-bundle reference](fixtures/full/) preserves both filter actions. It fails the source check and
the transfer limit. On development package 0.3.39, the full bundle transferred
190,019 bytes. The granular reference transferred 96,399 bytes in the same run.

[Unrelated-control reference](fixtures/fail-unrelated-control/) leaves the pending filter native while using an Anta button for
clearing. It fails Anta use.

[Select reference](fixtures/pass-select/) uses an Anta Select to choose the pending and clear actions.

[Native select reference](fixtures/fail-native-select/) passes behavior with a native selection control but fails Anta
use and the import route check.
