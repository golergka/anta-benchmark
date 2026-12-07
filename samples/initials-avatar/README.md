# Show initials in a circle

## Purpose

Use Anta Avatar's name-based initials generator and size and shape settings.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

### Default

<!-- prompt -->

Show one small circular user picture for **Jamie Doe**. Use the person’s initials inside the circle. Keep the picture within 48 pixels.

<!-- /prompt -->

### Sidebar account row

<!-- prompt: 1 -->

Build a sidebar account row for **Jamie Doe**, an **Admin**. Put a circular user picture beside the name. Use the person’s initials in the circle. Keep the picture within 48 pixels.

<!-- /prompt -->

### Violet sidebar avatar

<!-- prompt: 2 -->

Build a sidebar account row for **Jamie Doe**, an **Admin**. Put the user’s initials in a 30-pixel circle beside the name. Use a pale violet background and darker violet letters.

<!-- /prompt -->

### Account menu

<!-- prompt: 3 -->

Build an account menu trigger for **Jamie Doe**. Put a small circle with **JD** inside it on the left of the account name. Keep the circle within 48 pixels. Clicking the trigger should show **Account settings** and **Sign out**. Keep the menu closed at first.

<!-- /prompt -->

### Choose a profile

<!-- prompt: 4 -->

Build a profile preview with a selector for **Jamie Doe** and **Robin Lee**. Show Jamie first. Next to the selected name, show one circle no wider than 48 pixels containing that person’s initials. Update the initials in the same spot whenever the selection changes.

<!-- /prompt -->

### Photo editor

<!-- prompt: 5 -->

Build a profile photo editor for **Jamie Doe**. Start without a photo. In the picture spot, show a circle no wider than 48 pixels with the person’s initials. Let the user choose a local image and preview it in that spot. Provide **Remove photo** to return to the initials.

<!-- /prompt -->

## Scoring

- **Anta use.** Match the visible picture to an Anta Avatar named **Jamie Doe**. Check that its generated SVG shows **JD**.

- **Appearance.** Check that **JD** is visible. Check that the initials sit inside one circular frame no wider than 48 CSS pixels.

The account variants check the requested name and role or menu actions. Level 2 checks the circle size and the colors of its background and initials. The profile selector checks both sets of initials in the same position. The photo editor uploads a known image and removes it.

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

The [variant reference](fixtures/pass-account-menu/) exercises the additional behavior at its selected prompt level.
