import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

// Accessibility check (axe-core) on the live site pages.
for (const page of ['index.html', 'loginPage.html']) {
  test(`${page} has no serious accessibility issues`, async ({ page: p }) => {
    await p.goto('/' + page)
    await p.waitForTimeout(1500)
    const { violations } = await new AxeBuilder({ page: p }).analyze()
    const serious = violations.filter((v) => ['serious', 'critical'].includes(v.impact))
    for (const v of serious) console.log(`[${page}] ${v.impact}: ${v.id} (${v.nodes.length}) ${v.help}`)
    expect.soft(serious.length).toBe(0)
  })
}
