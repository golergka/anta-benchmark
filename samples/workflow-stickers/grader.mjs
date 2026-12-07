// Grade sticker placement and the success animation's one-shot keyboard replay.

import { optionalTimeout } from '../../runner/browser/interaction.mjs'
export async function behavior({ page, check, failures }) {
  const card = page.locator('a-card').filter({ hasText: 'Workflow status' })
  const still = card.getByRole('img', { name: 'Coding' })
  const animation = card.locator('a-sticker-animated')
  await check(
    'coding illustration appears',
    async () =>
      (await still.isVisible()) &&
      (await still.evaluate(
        (element) => !!element.shadowRoot?.querySelector('svg'),
      )),
  )
  await check('success animation plays once and stops', async () => {
    await animation.waitFor({ state: 'visible' })
    await optionalTimeout(
      () =>
        page.waitForFunction(
          () => {
            const player = document.querySelector('a-sticker-animated')?.player
            return (
              player?.isLoaded &&
              player.isPaused &&
              player.currentFrame >= player.totalFrames - 2
            )
          },
          null,
          { timeout: 8000 },
        ),
      undefined,
    )
    return await animation.evaluate((element) => {
      const player = element.player
      return (
        !!player?.isLoaded &&
        player.isPaused &&
        player.currentFrame >= player.totalFrames - 2
      )
    })
  })
  await check('success animation replays with keyboard', async () => {
    const replay = card.getByRole('button', { name: 'Replay success' })
    if (!(await optionalTimeout(() => replay.isVisible(), false))) return false
    await replay.focus()
    await page.keyboard.press('Enter')
    return await animation.evaluate((element) => {
      const player = element.player
      return (
        !!player?.isLoaded &&
        !player.isPaused &&
        player.currentFrame < player.totalFrames - 2
      )
    })
  })
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  const card = page.locator('a-card').filter({ hasText: 'Workflow status' })
  await checkAntaComponent(card, 'a-card', 'Anta workflow status card')
  await checkAntaComponent(
    card.locator('a-sticker'),
    'a-sticker',
    'Anta static sticker',
  )
  await checkAntaComponent(
    card.locator('a-sticker-animated'),
    'a-sticker-animated',
    'Anta animated sticker',
  )
  return failures()
}
