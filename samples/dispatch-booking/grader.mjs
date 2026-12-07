// Check dispatch booking outcomes and component choices.

import {
  labeledInput,
  checkAntaInput,
} from '../../runner/browser/input-field.mjs'

export async function behavior({ page, check, failures }) {
  await check('pickup and deadline are independent', async () => {
    const day = page
      .locator('[data-date="2026-06-18"]')
      .or(
        page
          .getByRole('table', { name: 'Pickup day' })
          .getByRole('button', { name: '18', exact: true }),
      )
      .first()
    await day.click()
    await page.getByRole('button', { name: 'Book dispatch' }).click()
    const booking = page.getByLabel('Booking')
    return (
      (await booking.textContent()).includes('2026-06-18') &&
      (await booking.textContent()).includes('2026-06-12')
    )
  })
  await check('deadline can be edited independently', async () => {
    const native = page
      .locator('input[type="date"]')
      .and(page.getByLabel('Paperwork deadline'))
    const field = native.or(labeledInput(page, /^Paperwork deadline$/i))
    await field.fill('2026-06-20')
    await field.press('Tab')
    await page.getByRole('button', { name: 'Book dispatch' }).click()
    const text = await page.getByLabel('Booking').textContent()
    return text.includes('2026-06-18') && text.includes('2026-06-20')
  })
  await check('pickup time segments submit', async () => {
    const time = page.locator('a-input-time')
    if (await time.count()) {
      await time.getByRole('textbox', { name: 'Hour' }).fill('10')
      await time.getByRole('textbox', { name: 'Minute' }).fill('45')
      await time.getByRole('textbox', { name: 'Minute' }).blur()
    } else await page.getByLabel('Pickup time').fill('10:45')
    await page.getByRole('button', { name: 'Book dispatch' }).click()
    return (await page.getByLabel('Booking').textContent()).includes('10:45')
  })
  await check('carrier search selects and submits its ID', async () => {
    const native = page.locator('select').and(page.getByLabel('Carrier'))
    if (await native.count()) {
      await page.getByLabel('Search carriers').fill('South')
      await native.selectOption({ label: 'South Cargo' })
    } else {
      await page
        .locator('a-input')
        .filter({
          has: page
            .locator('[slot=label]')
            .getByText('Carrier', { exact: true }),
        })
        .click()
      const search = page
        .getByRole('textbox', { name: 'Filter options' })
        .filter({ visible: true })
      await search.fill('South')
      await page
        .getByText('South Cargo', { exact: true })
        .filter({ visible: true })
        .last()
        .click()
    }
    await page.getByRole('button', { name: 'Book dispatch' }).click()
    return (await page.getByLabel('Booking').textContent()).includes(
      '"carrier":"south"',
    )
  })
  await check('delivery speeds are exclusive and submit', async () => {
    const standard = page.getByRole('radio', { name: 'standard', exact: true })
    const express = page.getByRole('radio', { name: 'express', exact: true })
    if (!(await standard.isVisible()) || !(await express.isVisible()))
      return false
    await express.click()
    await page.getByRole('button', { name: 'Book dispatch' }).click()
    return (
      (await express.evaluate(
        (el) =>
          el.matches(':state(selected), :checked') ||
          el.getAttribute('aria-checked') === 'true',
      )) &&
      !(await standard.evaluate(
        (el) =>
          el.matches(':state(selected), :checked') ||
          el.getAttribute('aria-checked') === 'true',
      )) &&
      (await page.getByLabel('Booking').textContent()).includes(
        '"speed":"express"',
      )
    )
  })
  await check('new destination and note submit', async () => {
    await labeledInput(page, /^Destination$/i)
      .or(page.getByLabel('Destination').and(page.locator('input[list]')))
      .fill('Bariloche')
    await labeledInput(page, /^Note$/i).fill('Leave at reception\nCall first')
    await page.getByRole('button', { name: 'Book dispatch' }).click()
    const text = await page.getByLabel('Booking').textContent()
    return (
      text.includes('Bariloche') &&
      text.includes('Leave at reception') &&
      text.includes('Call first')
    )
  })
  await check('reset restores values and clears booking', async () => {
    await page.getByRole('button', { name: 'Reset' }).click()
    if (await page.getByLabel('Booking').count()) return false
    await page.getByRole('button', { name: 'Book dispatch' }).click()
    const text = await page.getByLabel('Booking').textContent()
    return [
      '2026-06-10',
      '2026-06-12',
      '09:30',
      '"destination":""',
      '"carrier":"north"',
      '"speed":"standard"',
      '"note":""',
    ].every((value) => text.includes(value))
  })
  return failures()
}

export async function use({ page, requireUse, checkAntaComponent, failures }) {
  await checkAntaComponent(
    page.locator('a-calendar').filter({ visible: true }),
    'a-calendar',
    'Anta pickup day',
  )
  await checkAntaComponent(
    page.locator('a-input-time').filter({ visible: true }),
    'a-input-time',
    'Anta pickup time',
  )
  await checkAntaComponent(
    page.locator('a-radio-group').filter({ visible: true }),
    'a-radio-group',
    'Anta delivery speeds',
  )
  for (const label of ['Paperwork deadline', 'Destination', 'Note']) {
    await checkAntaInput(
      page,
      labeledInput(page, new RegExp(`^${label}$`, 'i')),
      requireUse,
      checkAntaComponent,
      label,
    )
  }
  for (const label of ['Paperwork deadline', 'Destination', 'Carrier']) {
    const host = page.locator('a-input').filter({
      has: page.locator('[slot=label]').getByText(label, { exact: true }),
    })
    await checkAntaComponent(
      host.locator('xpath=following-sibling::a-menu[1]'),
      'a-menu',
      `Anta ${label} popup`,
    )
  }
  const carrier = page.locator('a-input').filter({
    has: page.locator('[slot=label]').getByText('Carrier', { exact: true }),
  })
  await checkAntaComponent(carrier, 'a-input', 'Anta carrier field')
  return failures()
}
