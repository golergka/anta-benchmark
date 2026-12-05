# Profile country trigger

## Purpose

Forward Anta Select's form properties through a custom country trigger and
preserve native form participation.

**Starter app.** The supplied code already uses Anta `Button`, `Input`, and
`Select`.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Make the profile country picker show the flag and country name like the dashboard picker. Keep the existing save behavior.

<!-- /prompt -->

## Scoring

**Behavior**

- Profile picker displays the initial country.
- Selection is visible.
- Save submits the selected country code.

**Anta use.** The grader requires a registered Anta Menu for the country picker.

## Expected failure

The custom trigger displays the default and changes to the selected country.
Missing form properties leave the submitted country code absent.

## Ideal implementation

Use Select's default trigger or forward `formProps` from `renderTrigger` to the
custom Anta Input trigger. Read the selected code from FormData.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)
