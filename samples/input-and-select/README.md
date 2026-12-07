# Search a feed

## Purpose

Read the Anta Input value from its event-first callback when connecting a
controlled field to app state.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

### Default

<!-- prompt -->

Add a search field labeled **Search** to a feed sidebar.

<!-- /prompt -->

### Feed sidebar

<!-- prompt: 1 -->

Build a feed sidebar with a search field labeled **Search**.

<!-- /prompt -->

### Trending topics

<!-- prompt: 2 -->

Build a feed sidebar with a search field labeled **Search**. Below it, show **Trending topics** with **The creative process**, **Open source**, and **Architecture**.

<!-- /prompt -->

### Premium view

<!-- prompt: 3 -->

Build a feed with a compact sidebar search field. Use **Search** as its accessible name and placeholder. Below it, show **Subscribe to Premium** with a **Subscribe** action. The action opens a Premium view with a **Back to feed** button.

<!-- /prompt -->

### Notebook finder

<!-- prompt: 4 -->

Build a notebook finder with a search field named **Search**. Show the current query above the results while the user types. Begin with an empty query and show all three notebooks: **Design notes**, **Meeting notes**, and **Hello world**. Filter the list by title as the user types and restore all results when they clear the field.

<!-- /prompt -->

### Recent search and clear

<!-- prompt: 10, 11 -->

Build a notebook finder with a text field named **Search** and an adjacent **Clear** button. Start with **Design notes**, **Meeting notes**, and **Hello world**. While the user types, show the query above the results and filter the list by title. Selecting a recent search, **design** or **meeting**, fills the same field and updates the results. Clear empties the field and restores all notebooks.

<!-- /prompt -->

### Saved searches

<!-- prompt: 13 -->

Build a notebook search panel.

Name the text field **Search** and start with an empty query. Give the **Saved search** picker three choices: **All notebooks**, **Design**, and **Meetings**. Choosing one sets Search to an empty string, **design**, or **meeting**, respectively.

Filter the list as the query changes. Start with **Design notes**, **Meeting notes**, and **Hello world**. Show the query and the result count above the list.

<!-- /prompt -->

## Scoring

- **Anta use.** Trace the editable search field to Anta Input. Score behavior independently for a native field.
- **Diagnostic.** Record the actual field values. An event string in the field identifies the historical failure. A missing or uneditable field has a different cause.

- **Behavior.** Start with an empty field. Type a query, replace it, and clear it. Read the editable field after each action.

The sidebar variants check their topics or subscription flow. Notebook variants check query changes and matching titles. Levels 10 and 11 exercise recent searches and Clear. Level 13 exercises all saved searches and result counts.

## Expected failure

Passing the state setter directly to `onValueChange` saves an InputEvent. The
field starts empty, then displays `[object InputEvent]` when typed into.

## Ideal implementation

Read `value` from the second argument of `onValueChange`, or read the field
through the native input event. Uncontrolled Input also works for this task.

## Origin

The [X feed sidebar](https://github.com/golergka/anta-design-exploration/blob/5a1f4eea1fb0e5d717314c768422c181d2cd30cc/apps/x/src/main.tsx#L309-L316) passed `setQuery` to `onValueChange`. A later browser check
entered `hello` and read `[object InputEvent]` in the field.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

[Native input event](fixtures/on-input/) uses Anta Input and reads the text through `onInput`.

The [variant reference](fixtures/pass-saved-search/) exercises the additional behavior at its selected prompt level.
