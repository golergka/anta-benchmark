# Assign a task

## Purpose

Exercise Anta InputAutocomplete's free-text and keyboard contract. [Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Build an assignment form. The assignee starts as Alex. Offer suggestions Alex, Blair (unavailable), and Casey, in that order. The unavailable suggestion must be visible but skipped by keyboard navigation. Arrow keys navigate suggestions and Enter accepts the highlighted suggestion. People may enter any other name and submit it with an Assign button; show the submitted name. A Reset button restores the initial assignee.

<!-- /prompt -->

## Scoring

Behavior checks keyboard selection across the unavailable option, free-text submission, and reset. Anta use checks the rendered input, menu, and assignment button. InputAutocomplete composes Input and Menu, so no standalone autocomplete tag exists.

## Expected failure

The failure disables the wrong option: the form still submits and resets, but keyboard navigation cannot select Casey after Alex.

## Ideal implementation

Use InputAutocomplete with a disabled suggestion and either controlled state or its form-reset support, plus Button. The composed InputAutocomplete wrapper is required.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)
