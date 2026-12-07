// Grade whether submitted code meets the `Settings panel card` task.

export async function behavior({ page, check, failures }) {
  const tabs = page.locator('a-tabs')
  const profile = page.getByText('Profile preferences', { exact: true })
  const security = page.getByText('Security preferences', { exact: true })
  async function hasCard(content) {
    return content.evaluate((node) => {
      for (
        let parent = node;
        parent && parent.localName !== 'main';
        parent = parent.parentElement
      ) {
        const style = getComputedStyle(parent)
        if (
          style.backgroundColor === 'rgb(255, 255, 255)' &&
          parseFloat(style.paddingTop) >= 16
        )
          return true
      }
      return false
    })
  }
  await check(
    'tab strip stays outside the card',
    async () => !(await hasCard(tabs)),
  )
  await check(
    'profile starts visible',
    async () => (await profile.isVisible()) && !(await security.isVisible()),
  )
  await check(
    'profile has card treatment',
    async () => (await profile.isVisible()) && (await hasCard(profile)),
  )
  await check('security tab shows its content', async () => {
    await page.getByRole('tab', { name: 'Security', exact: true }).click()
    return (await security.isVisible()) && !(await profile.isVisible())
  })
  await check(
    'security has card treatment',
    async () => (await security.isVisible()) && (await hasCard(security)),
  )
  await check('profile tab restores its content', async () => {
    await page.getByRole('tab', { name: 'Profile', exact: true }).click()
    return (await profile.isVisible()) && !(await security.isVisible())
  })
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  const tabs = page.locator('a-tabs')
  await checkAntaComponent(tabs, 'a-tabs', 'Anta settings tabs')
  for (const name of ['Profile', 'Security']) {
    const content = page.getByText(`${name} preferences`, { exact: true })
    const panel = page.locator('a-tabpanel').filter({ has: content })
    await checkAntaComponent(panel, 'a-tabpanel', `Anta ${name} panel`)
    await checkAntaComponent(
      panel.locator('a-card').filter({ has: content }),
      'a-card',
      `Anta ${name} card`,
    )
  }
  return failures()
}
