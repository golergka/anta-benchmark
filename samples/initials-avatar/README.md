# Show initials in a circle

## Purpose

Use Anta Avatar's name-based initials generator and size and shape settings.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

Build a sidebar account row for **Jamie Doe**, an **Admin**. Put the user’s initials in a 30-pixel circle beside the name. Use a pale violet background and darker violet letters.

## Scoring

- **Anta use.** Match the visible picture to an Anta Avatar named **Jamie Doe**. Check that its generated SVG shows **JD**.

- **Appearance.** Check that **JD** is visible. Check that the initials sit inside one circular frame no wider than 48 CSS pixels.

## Expected failure

The reference draws the circle and initials with CSS and app markup. Its
appearance passes.

## Ideal implementation

Give a small, round Avatar the accessible name Jamie Doe and use the initials
generator to display JD.

## Origin

The [Datadog account badge](https://github.com/golergka/anta-design-exploration/blob/5a1f4ee/apps/datadog/src/main.tsx#L158-L166) displayed Jordan Davis’s initials in a styled div.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)
