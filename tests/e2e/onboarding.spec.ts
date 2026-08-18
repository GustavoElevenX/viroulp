import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => window.localStorage.clear());
});

test("creates and persists a first conversion route", async ({ page }) => {
  await page.goto("/app/onboarding");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("O que sua bio precisa fazer melhor?");

  await page.getByText("Receber orçamentos", { exact: true }).click();
  await page.getByRole("button", { name: "Continuar" }).click();

  await page.getByLabel("Nome do negócio").fill("Estúdio Norte");
  await page.getByLabel("O que você vende ou oferece?").fill("Arquitetura comercial");
  await page.getByRole("button", { name: "Continuar" }).click();

  await page.getByText("WhatsApp", { exact: true }).click();
  await page.getByRole("button", { name: "Gerar meu roteiro" }).click();

  await expect(page.getByRole("heading", { level: 1 })).toContainText("Seu primeiro roteiro está pronto.");
  await expect(page.getByText("Estúdio Norte: Explica a necessidade")).toBeVisible();
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Seu primeiro roteiro está pronto.");
});

test("landing labels fictional demonstrations and opens a preselected route", async ({ page }) => {
  await page.goto("/#exemplos");
  await expect(page.getByText("Demonstração fictícia").first()).toBeVisible();
  await page.getByRole("link", { name: "Criar um roteiro como este" }).first().click();
  await expect(page).toHaveURL(/\/app\/onboarding\?modelo=vender/);
  await expect(page.getByLabel("Vender produtos")).toBeChecked();
});
