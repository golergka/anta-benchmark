# Apply a menu filter with Cancel

## Purpose

Keep Anta Menu selection, custom Apply, and dismissal paths distinct so a
closing menu does not lose pending input.

**Starter app.** The supplied code already uses Anta `Button`, `Menu`, and
`MenuItem`.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Add a Keyword field and an Apply button inside the Filters menu. Apply must update the summary to “Keyword: ” followed by the entered text and close the menu. Keep the All and Recent presets and Cancel working.

<!-- /prompt -->

## Scoring

**Behavior**

- Opens the menu with existing presets.
- Apply updates the summary.
- Apply dismisses the menu.
- Existing preset still applies and closes.
- All preset still applies and closes.
- Cancel closes without changing the filter.

**Anta use.** The grader requires a registered Anta Menu for the filter.

## Expected failure

The reference marks Apply with `data-menu-close`. The menu closes before the
keyword reaches the applied summary. Presets and Cancel still work.

## Ideal implementation

Apply the draft keyword before closing the controlled Menu. Keep the existing
preset selection path and let Cancel discard pending edits.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)
