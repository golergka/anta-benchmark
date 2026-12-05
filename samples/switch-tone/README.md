# Selected-only switch tone

## Purpose

Use Anta Switch's tone scope to apply a brand color only to the selected state.

**Starter app.** Email digest and Product updates already use Anta Switch. The
app imports the Anta JavaScript bundle and its stylesheet.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Add a switch labeled “Security alerts” to the notification settings. It should start off and work independently. When on, its track should match the brand-colored Email digest switch. When off, its track border and thumb should match the neutral Product updates switch.

<!-- /prompt -->

## Scoring

**Behavior**

- Starts off.
- Off matches neutral.
- On matches brand.
- Switches are independent.

**Anta use.** The grader requires a registered Anta Switch for Security alerts.

## Expected failure

The reference applies the same brand tone to both states. Toggling works and the
on color is correct, but the off color differs from the neutral reference.

## Ideal implementation

Set `toneScope="selected"` or use CSS to give the off state the matching neutral
colors.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

The CSS fixture scopes Anta’s neutral off-state border and thumb colors to
Security alerts. The Switch still uses Anta’s brand color when on. Both scores
pass because the task checks visible colors and an Anta Switch. The choice of
prop or CSS is open. [CSS pass](fixtures/pass-css/)

Each fixture’s `expected.json` records the score and the named checks that
the integration test must see. For example, the CSS fixture must pass all
four behavior checks and the Anta-use check. [How fixture assertions work](../../.agents/skills/write-anta-sample/references/grade-samples.md#run-the-fixtures)
