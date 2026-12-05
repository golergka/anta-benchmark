# Team filter search

## Purpose

Adapt the predicate for an Anta facet menu so reused Select search logic handles
user-entered whitespace.

**Starter app.** The supplied code already uses Anta `Select`.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Add a searchable faceted filter for teams using the existing team options. Match the Team selector's prefix-search behavior. Connect it to the existing active-filters output.

<!-- /prompt -->

## Scoring

**Behavior**

- Prefix matches Alpha.
- Non-prefix text does not match.
- Surrounding spaces do not change matches.
- Selection updates filters.

**Anta use.** The grader requires an Anta Menu for the Team filter.

## Expected failure

The original predicate handles bare prefixes and rejects non-prefixes. A pasted
query with edge spaces loses the expected match.

## Ideal implementation

Trim the query before prefix matching. Apply the same rule whether the Team
options appear in the main menu or a submenu.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

The [per-facet pass](fixtures/pass-per-facet/) and [per-facet failure](fixtures/fail-per-facet/) exercise the same search through a
facet submenu.
