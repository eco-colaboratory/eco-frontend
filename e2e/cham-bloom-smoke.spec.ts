import { test, expect } from '@playwright/test'
import path from 'path'

test.describe('CHẠM Flora landing', () => {
  test('opens a book page from its link', async ({ page }) => {
    await page.goto('/#journey')
    await expect(page.getByRole('heading', { name: 'Bốn chặng tới vườn thật' })).toBeVisible()
  })

  test('asks to sign in before topping up', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('banner').getByRole('button', { name: 'Nạp coin' }).click()
    await expect(page.getByRole('dialog', { name: 'Đăng nhập' })).toBeVisible()
  })

  test('renders sponsor page sections', async ({ page }) => {
    await page.goto('/')

    await expect(page).toHaveTitle(/CHẠM Flora/)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

    const tabs = page.getByRole('navigation', { name: 'Các trang trong sách' })

    await page.getByRole('link', { name: 'Mở sách' }).click()
    await tabs.getByRole('button', { name: 'Tài trợ' }).click()
    await expect(page.getByRole('heading', { name: 'Chọn bông hoa bạn muốn tài trợ' })).toBeVisible()
    for (const name of ['Đồng', 'Bạc', 'Vàng', 'Kim Cương']) {
      await expect(page.getByRole('button', { name: new RegExp(`^Gói ${name}`) })).toBeVisible()
    }
    await page.getByRole('button', { name: 'So sánh quyền lợi' }).click()
    await expect(page.getByRole('dialog', { name: 'Quyền lợi tài trợ' })).toBeVisible()
    await page.keyboard.press('Escape')

    await tabs.getByRole('button', { name: 'Liên hệ' }).click()
    await expect(page.getByRole('link', { name: 'Gửi email' })).toHaveAttribute('href', /^mailto:/)

    const scrollWidth = await page.evaluate(() => document.body.scrollWidth)
    const viewportWidth = await page.evaluate(() => window.innerWidth)
    expect(scrollWidth).toBeLessThanOrEqual(viewportWidth + 1)

    const screenshotDir = path.join('e2e', 'screenshots')
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.screenshot({ path: path.join(screenshotDir, 'cham-bloom-desktop.png'), fullPage: true })

    await page.setViewportSize({ width: 390, height: 844 })
    await page.screenshot({ path: path.join(screenshotDir, 'cham-bloom-mobile.png'), fullPage: true })
  })
})
