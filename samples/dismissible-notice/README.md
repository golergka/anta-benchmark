# Dismiss a notice

## Purpose

Use Anta Banner's dismissal mechanism for a notice that the user can close with
a pointer or keyboard.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

Build a **System overview** dashboard with a **Refresh** button. Show **Example notice** under the heading when the dashboard opens. Give the notice a close control named **Dismiss**. Refresh shows the notice again after dismissal.

## Scoring

- **Anta use.** Match the visible notice and **Dismiss** button to the same Anta Banner. Activate **Dismiss** and check that the registered Banner emits its close request. Accept its built-in control and actions that use its public dismissal mechanism, including controlled Banners.

- **Behavior.** Start each input on a fresh load with the notice and **Dismiss** button visible. Click the button in one trial. Focus the button and press Enter in the other trial. Check that each action hides the notice.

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
