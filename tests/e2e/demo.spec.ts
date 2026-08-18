import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
  });
});

test("owner can inspect the connected editor and analytics", async ({ page }) => {
  await page.goto("/app/demo/casa-de-sucos-mix");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Personalize o caminho até o pedido");
  await expect(page.locator(".demo-step-select").filter({ hasText: "Produtos" })).toBeVisible();

  const modeTab = page.getByRole("button", { name: "Conversões" });
  if (await modeTab.isVisible()) await modeTab.click();
  else await page.locator(".demo-analytics-summary").click();
  await expect(page.getByRole("heading", { name: "Eventos recentes" })).toBeVisible();

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  expect(overflow).toBe(false);
});

test("public bio completes a simulated order and updates conversions", async ({ page }) => {
  await page.goto("/demo/casa-de-sucos-mix");
  await page.getByRole("button", { name: "Fazer um pedido" }).click();
  await page.getByRole("button", { name: "Continuar" }).click();
  await page.getByRole("button", { name: "Naturais" }).click();
  await page.getByRole("button", { name: "Continuar" }).click();
  await page.getByRole("button", { name: /Suco Verde/ }).click();
  await page.getByRole("button", { name: "Continuar" }).click();
  await page.getByRole("button", { name: "Continuar" }).click();
  await page.getByLabel("Seu nome").fill("Ana");
  await page.getByLabel("WhatsApp").fill("11999999999");
  await page.getByRole("button", { name: "Continuar" }).click();
  await page.getByRole("button", { name: "Simular envio" }).click();
  await expect(page.getByRole("heading", { name: "Pedido preparado." })).toBeVisible();

  await page.goto("/app/demo/casa-de-sucos-mix");
  const conversionsTab = page.getByRole("button", { name: "Conversões" });
  if (await conversionsTab.isVisible()) await conversionsTab.click();
  await expect(page.getByText("19", { exact: true })).toBeVisible();
});
