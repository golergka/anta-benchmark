# Narrow the support queue

## Purpose

Exercise SelectFaceted across single, multiple, text, and custom values, Tag for removable individual selections, and InputDate for an independent date range. [Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Migrate this UI to Anta. Preserve its existing behavior.

<!-- /prompt -->

## Scoring

Behavior checks cross-category search, status and multiple-owner selection, removal of one owner, and the subject and received fields. Anta use checks the composed filter menu, selected owner tags, and both date inputs. Date entry and selection must preserve the other boundary.

## Expected failure

The native starter retains filtering and independent owner removal but uses native controls. The partial fixture uses Anta for the menu and date fields but leaves owner labels native.

## Ideal implementation

Use searchable SelectFaceted with single, multiple, text and custom facets. Render removable Tag controls for each selected owner and two InputDate fields in the custom editor, updating only the changed boundary.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/) · [Partial use](fixtures/fail-partial/).
