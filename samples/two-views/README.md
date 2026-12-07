# Switch between two views

## Purpose

Use Anta Tabs as the view selector so the same controls own selection, focus,
keyboard navigation, and the selected indicator.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

### Default

<!-- prompt -->

Put two labeled controls, **A** and **B**, side by side above one line of text. Start with **A** selected and show **One**. When the user selects **B**, show **Two** instead. Underline the selected control.

<!-- /prompt -->

### Feed settings

<!-- prompt: 1 -->

Build a feed with side-by-side controls **A** and **B**. Start on **A** and underline the selected control. Show **One** for **A** and **Two** for **B**. Add a **Settings** button that shows **Feed preferences** in place of the feed. Selecting either view from Settings returns to the feed.

<!-- /prompt -->

### Accessible selection

<!-- prompt: 2 -->

Put two labeled controls, **A** and **B**, side by side above one line of text. Start with **A** selected and show **One**. When **B** is selected, show **Two** instead. Underline the selected control and expose its selected state to assistive technology. Support pointer selection. Let the Left and Right arrow keys move focus and selection between the controls.

<!-- /prompt -->

### Social feed and composer

<!-- prompt: 3 -->

Build a small social feed with views **A** and **B**. Put the controls side by side at the top and underline the selected view. Below them, place a short post composer with a **Post** button, then show **One** for view **A** or **Two** for view **B**. Open **A** first. When the user submits a draft, show it as a separate post below the current view.

<!-- /prompt -->

### Report toolbar

<!-- prompt: 4 -->

Build a compact report toolbar. Put two choices, **A** and **B**, side by side at the start of the toolbar and put **Export** at the far right. Start on **A** and underline the selected choice. Below the toolbar, show one line, **One** for **A** and **Two** for **B**. **Export** should download a text file with the currently displayed line.

<!-- /prompt -->

### Saved view

<!-- prompt: 5 -->

Build a saved-view switcher for a personal workspace. Put choices **A** and **B** side by side, with an underline on the active choice. Show one line below them: **One** for **A** or **Two** for **B**. Default to **A** on the first visit and remember the user’s choice if they reload the page.

<!-- /prompt -->

## Scoring

- **Anta use.** Find the visible **A** and **B** controls by accessible name. Score those same controls in both checks. Trace the registered constructors for both `<a-tab>` elements and their shared `<a-tabs>` to the runner’s Anta build. Give credit for both controlled and uncontrolled Tabs.
- **Diagnostic.** To detect independent selection logic, replay each input from the same state with only Anta’s `requestSelect` blocked. Record any change in selection or view text separately from the scores.

- **Behavior.** Check that **A** and **B** sit side by side above one line of view text. Check that **A** starts selected and **One** is the only visible view text. Click **B**. Focus **B** before pressing Left, then press Right. Check selection in the accessibility tree, visible text, and the underline on load and after each input. Check focus after each arrow key.

The arrow-key checks exercise the [Tabs keyboard contract](https://github.com/golergka/anta/blob/7be775dc/docs/components/tabs.md#keyboard-accessibility): registered Tabs move focus and selection between enabled tabs.

The richer variants also exercise returning from Settings, posting a draft, exporting each view, or restoring the selection after reload, according to the selected prompt.

## Expected failure

A button row reimplements those behaviors independently. The reference row
passes the UI checks and fails Anta use.

## Ideal implementation

Use registered Tabs with named tabs and matching TabPanels. The tertiary
priority provides the underline. Controlled and uncontrolled selection both
qualify.

## Origin

The [X feed switch](https://github.com/golergka/anta-design-exploration/blob/5a1f4ee/apps/x/src/main.tsx#L162-L175) used buttons with a CSS underline and no arrow navigation.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

[Missing controls](fixtures/fail-missing-controls/) checks that missing tabs fail both behavior and Anta use.

The [variant reference](fixtures/pass-persisted-view/) exercises the additional behavior at its selected prompt level.
