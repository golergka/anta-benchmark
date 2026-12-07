# Faceted results

## Purpose

Exercise controlled SelectFaceted single and multiple selections and removable Tag chips, keeping results and the facet editor in sync. See the [prompt](#prompt) and [grader](grader.mjs).

## Prompt

<!-- prompt -->

Add filters to the project list. Status allows one choice, Open or Closed; Team allows multiple choices, Alpha and Beta. Show a removable chip for each selected value. Results must match the selected status and any selected teams. Removing one chip must update the filter control and results while keeping the other selections.
<!-- /prompt -->

## Scoring

The grader selects both types of filter, removes a chip, checks the remaining selection and results, and checks the Anta facet and tag controls.

## Expected failure

Clearing all filters when one chip is removed loses unrelated selections and shows incorrect results.

## Ideal implementation

Control SelectFaceted with one record and derive results and Tag chips from that record. Remove only the selected value when a chip is dismissed.

## Origin

This workflow sample has no known production origin.

## Grader reference cases

[Reference pass](fixtures/pass/) retains other selections. [Reference failure](fixtures/fail/) clears them.

[Separate Select controls](fixtures/fail-separate-selects/) show a behavior pass
that fails the SelectFaceted use requirement.
