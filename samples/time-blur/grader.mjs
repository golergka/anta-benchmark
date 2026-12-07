// Grade the reminder field's incomplete edit, accessible error, and correction.

import {
  checkAntaInput,
  labeledInput,
} from '../../runner/browser/input-field.mjs'
import {
  attachedAndPainted,
  visibleText,
} from '../../runner/browser/locators.mjs'

const errorText = 'Enter a complete time'
const clockTime = /\b(?:[01]?\d|2[0-3]):[0-5]\d\b/
const initialTime = /\b0?9:30\b/

function segment(scope, name) {
  return scope
    .getByRole('textbox', { name })
    .or(scope.getByRole('spinbutton', { name }))
}

async function reminderField(page) {
  const heading = page.getByRole('heading', {
    name: 'Reminder time',
    exact: true,
  })
  const hourName = /^Hours?$/i
  const minuteName = /^Minutes?$/i
  const nestedGroups = page
    .getByRole('group')
    .filter({ has: segment(page, hourName) })
    .filter({ has: segment(page, minuteName) })
  const groups = nestedGroups.filter({ hasNot: nestedGroups })
  const textboxes = page.getByRole('textbox')
  const initialized = await textboxes.evaluateAll((elements) =>
    elements.flatMap((element, index) =>
      /^0?9:30$/.test(element.value ?? '') ? [index] : [],
    ),
  )
  const inputs = labeledInput(page, /time|reminder/i)
    .or(page.locator('input[type="time"]'))
    .or(
      textboxes.nth(
        initialized.length === 1 ? initialized[0] : await textboxes.count(),
      ),
    )
  const candidates = groups.or(inputs).filter({ visible: true })
  const containers = page
    .locator('body, body *')
    .filter({ has: heading })
    .filter({ has: candidates })
  const enclosingField = containers.filter({ hasNot: containers }).first()
  const fields = candidates.and(enclosingField.locator('*'))
  const fieldCount = await fields.count()
  if (!fieldCount) return null

  let field = fields.first()
  if (fieldCount > 1) {
    const initial = await fields.evaluateAll((elements) =>
      elements.flatMap((element, index) => {
        if (/^0?9:30$/.test(element.value ?? '')) return [index]
        const [hour, minute] = element.querySelectorAll('input')
        return /^0?9$/.test(hour?.value ?? '') && minute?.value === '30'
          ? [index]
          : []
      }),
    )
    if (initial.length !== 1) return null
    field = fields.nth(initial[0])
  }

  const segmented = (await groups.and(field).count()) === 1
  const containingSummary = containers.filter({
    has: visibleText(page, initialTime),
  })
  const scope = containingSummary.filter({ hasNot: containingSummary }).first()
  let panel = enclosingField
  if (await scope.count()) {
    const node = await scope.elementHandle()
    try {
      const index = await containers.evaluateAll(
        (elements, node) => elements.indexOf(node),
        node,
      )
      if (index >= 0) panel = containers.nth(index)
    } finally {
      await node.dispose()
    }
  }
  return {
    panel,
    field,
    hour: segmented ? segment(field, hourName) : null,
    minute: segmented ? segment(field, minuteName) : null,
  }
}

async function editTime({ field, hour, minute }, correction) {
  if (minute) {
    if (correction) await hour.fill('10')
    await minute.fill(correction ? '45' : '')
    await minute.blur()
  } else {
    await field.fill(correction ? '10:45' : '')
    await field.blur()
  }
}

function summaryTimes(panel) {
  return visibleText(panel, clockTime).evaluateAll(
    (elements, pattern) =>
      elements.flatMap((element) =>
        getComputedStyle(element).opacity === '0'
          ? []
          : Array.from(
              element.innerText.matchAll(new RegExp(pattern, 'g')),
              ([time]) => time.padStart(5, '0'),
            ),
      ),
    clockTime.source,
  )
}

async function describesError(locator) {
  return locator.evaluateAll(
    (elements, message) =>
      elements.some((element) => {
        const mentionsError = (text) => text?.includes(message)
        return (
          mentionsError(element.getAttribute('aria-description')) ||
          (element.ariaDescribedByElements ?? []).some((node) =>
            mentionsError(node.textContent),
          ) ||
          (element.getAttribute('aria-invalid') === 'true' &&
            (element.ariaErrorMessageElements ?? []).some((node) =>
              mentionsError(node.textContent),
            ))
        )
      }),
    errorText,
  )
}

export async function behavior({ page, check, failures }) {
  const reminder = await reminderField(page)
  await check('incomplete blur shows error without false time', async () => {
    if (!reminder) return false
    const { panel, field, hour, minute } = reminder
    const before = await summaryTimes(panel)
    await editTime(reminder, false)
    const error = visibleText(panel, errorText)
    const announced = panel
      .getByRole('alert')
      .or(panel.getByRole('status'))
      .or(panel.locator('[aria-live="polite"], [aria-live="assertive"]'))
      .filter({ hasText: errorText })
    if (!(await attachedAndPainted(error))) return false
    const described = await describesError(
      minute ? field.or(hour).or(minute) : field,
    )
    const after = await summaryTimes(panel)
    return (
      ((await attachedAndPainted(announced)) || described) &&
      before.includes('09:30') &&
      before.join() === after.join()
    )
  })
  await check('correction clears error and updates summary', async () => {
    if (!reminder) return false
    const { panel } = reminder
    const before = await summaryTimes(panel)
    await editTime(reminder, true)
    const after = await summaryTimes(panel)
    const occurrences = (times, match) =>
      times.filter((time) => time === match).length
    const previous = before.includes('09:30')
      ? ['09:30']
      : before.filter((time) => time !== '10:45')
    return (
      !(await attachedAndPainted(visibleText(panel, errorText))) &&
      occurrences(after, '10:45') > occurrences(before, '10:45') &&
      (!previous.length ||
        previous.some(
          (time) => occurrences(after, time) < occurrences(before, time),
        ))
    )
  })
  return failures()
}

export async function use({ page, requireUse, checkAntaComponent, failures }) {
  const reminder = await reminderField(page)
  if (!reminder) {
    await requireUse(
      'Could not locate a time control in the reminder panel.',
      () => false,
    )
  } else if (reminder.minute) {
    const hosts = page.locator('a-input-time')
    const group = await reminder.field.elementHandle()
    try {
      const index = await hosts.evaluateAll(
        (elements, control) => elements.indexOf(control.getRootNode().host),
        group,
      )
      await checkAntaComponent(
        hosts.nth(index < 0 ? await hosts.count() : index),
        'a-input-time',
        'Anta input for the reminder time field',
      )
    } finally {
      await group.dispose()
    }
  } else {
    await checkAntaInput(
      page,
      reminder.field,
      requireUse,
      checkAntaComponent,
      'reminder time field',
    )
  }
  return failures()
}
