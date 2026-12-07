# Validated setup wizard

## Purpose

Exercise the controlled Steps and TabPanel contract while the app validates each phase and preserves edits. See the [prompt](#prompt) and [grader](grader.mjs).

## Prompt

<!-- prompt -->

Build a project setup flow with three phases: Details, Region, and Review. Details requires a project name. Region requires choosing East or West. Continue must block an incomplete phase and explain what is missing. Back must preserve edits. Show completed phases, allow returning to them, and show the chosen data on Review. Submit should display the submitted project name and region.
<!-- /prompt -->

## Scoring

The grader checks validation, navigation, retained edits, review and submission, and the library controls that implement the flow. The completed marker reflects the phases the app has validated.

## Expected failure

Advancing without a name bypasses validation, even though later phases and navigation can still work.

## Ideal implementation

Control Steps selection and completion state, put matching TabPanel children inside it, and use Input, Select, and Button. Reject navigation to incomplete phases.

## Origin

This workflow sample has no known production origin.

## Grader reference cases

[Reference pass](fixtures/pass/) validates the flow. [Reference failure](fixtures/fail/) omits the first validation while retaining the rest.
