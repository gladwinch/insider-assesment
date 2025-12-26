import { test, expect } from "@playwright/test"

test("smoke: generate program and start race", async ({ page }) => {
    await page.goto("/")

    await page.getByRole("button", { name: "GENERATE PROGRAM" }).click()

    const horseRows = page.locator("section.left tbody tr")
    await expect(horseRows).toHaveCount(20)

    await page.getByRole("button", { name: /START/i }).click()

    const firstHorse = page.locator(".horse").first()
    const before = await firstHorse.evaluate(el => getComputedStyle(el).transform)

    await page.waitForTimeout(400)

    const after = await firstHorse.evaluate(el => getComputedStyle(el).transform)
    expect(after).not.toBe(before)
})
