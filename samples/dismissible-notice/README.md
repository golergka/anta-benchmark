# Dismiss a notice

## Purpose

Use Anta Banner's dismissal mechanism for a notice that the user can close with
a pointer or keyboard.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

### Default

<!-- prompt -->

In a dashboard, show a status notice with the text **Example notice**. Give it a close control named **Dismiss**.

<!-- /prompt -->

### Dashboard refresh

<!-- prompt: 1 -->

Build a **System overview** dashboard with a **Refresh** button. Show **Example notice** under the heading when the dashboard opens. Give the notice a close control named **Dismiss**. Refresh shows the notice again after dismissal.

<!-- /prompt -->

### Dashboard header and refresh

<!-- prompt: 2 -->

Build the top of a system dashboard. Show **System overview** and **Refresh** on the first row. Below them, show a status notice that says **Example notice**. Start with the notice visible. Let users hide it with **Dismiss** and show it again with **Refresh**.

<!-- /prompt -->

### Pointer and keyboard

<!-- prompt: 3 -->

In a dashboard, show a status notice with the text **Example notice**. Give it
a close control named **Dismiss**. Let the user dismiss the notice by pointer
or keyboard.

<!-- /prompt -->

### Channel header

<!-- prompt: 4 -->

Build a channel header with **Huddle** and **More channel options** actions. Under it, show **Example notice** at first. Give the notice a close control named **Dismiss**. The actions show **Huddles are a preview** and **Channel options are a preview**, respectively, even after dismissal.

<!-- /prompt -->

### Inline details link

<!-- prompt: 5 -->

Build the top of a service dashboard. Under the title, show a single notice strip with **Example notice**, a **View details** link, and a separate close control named **Dismiss**. Start with the notice visible. **View details** should scroll to a section titled **Service details** and leave the notice visible. Dismissing the notice should hide the whole strip.

<!-- /prompt -->

### Delivery card

<!-- prompt: 6 -->

Build a compact card titled **Delivery schedule**. Inside the card, put **Example notice** on a tinted strip above the delivery list, with an icon-only control named **Dismiss** at the end of the strip. Start with the notice visible. Dismissing it must leave the card title and the **Monday delivery** item in place.

<!-- /prompt -->

## Scoring

- **Anta use.** Match the visible notice and **Dismiss** button to the same Anta Banner. Activate **Dismiss** and check that the registered Banner emits its close request. Accept its built-in control and actions that use its public dismissal mechanism, including controlled Banners.

- **Behavior.** Start each input on a fresh load with the notice and **Dismiss** button visible. Click the button in one trial. Focus the button and press Enter in the other trial. Check that each action hides the notice.

The dashboard variants exercise Refresh after dismissal. The channel header variant checks both remaining actions. The service variant follows the details link and dismisses the whole strip. The delivery variant checks that the schedule survives dismissal.

## Expected failure

A custom notice with a native button dismisses correctly through both inputs. It
never requests dismissal from an Anta Banner.

## Ideal implementation

Use Banner's built-in dismiss action or route a named action through Banner's
public dismissal mechanism, such as `data-banner-dismiss`.

## Origin

The pinned Anta Design Exploration Slack and Datadog apps conditionally rendered
custom `.notice` markup with native dismiss buttons. See [Slack
notice](https://github.com/golergka/anta-design-exploration/blob/5a1f4ee/apps/slack/src/main.tsx#L326-L335)
and [Datadog
notice](https://github.com/golergka/anta-design-exploration/blob/5a1f4ee/apps/datadog/src/main.tsx#L221-L226).

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

[Custom close](fixtures/fail-custom-close/) hides an Anta Banner through app state without a Banner close request. The [marked action](fixtures/pass-dismiss-action/) uses the public dismissal mechanism.

The [refresh fixture](fixtures/pass-refresh/) restores the notice after dismissal.
