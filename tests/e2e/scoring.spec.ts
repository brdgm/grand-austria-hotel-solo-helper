import { test, expect } from '@playwright/test'

test('preserves final scoring amounts after a reload', async ({ page }) => {
  await page.goto('/#/endOfGameAmounts', { waitUntil: 'domcontentloaded' })
  const scoringInputs = page.getByRole('row').filter({
    has: page.getByRole('rowheader', { name: 'Scoring Track: Victory Points' })
  }).locator('input')
  await scoringInputs.nth(0).fill('42')
  await scoringInputs.nth(1).fill('19')
  await page.getByRole('button', { name: 'Next' }).click()

  const scoringCells = page.getByRole('row').filter({
    has: page.getByRole('rowheader', { name: 'Scoring Track', exact: true })
  }).locator('td')
  await expect(scoringCells).toHaveText(['42 VP', '19 VP'])
  await page.reload({ waitUntil: 'domcontentloaded' })
  await expect(scoringCells).toHaveText(['42 VP', '19 VP'])
  await page.getByRole('link', { name: 'Back' }).click()
  await expect(scoringInputs.nth(0)).toHaveValue('42')
  await expect(scoringInputs.nth(1)).toHaveValue('19')
})
