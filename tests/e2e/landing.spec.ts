import { expect, test } from "@playwright/test";

test("landing exposes the approved flow and interactions", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Transforme o link da sua bio");
  await page.getByRole("button", { name: "Solicitar um orçamento" }).click();
  await expect(page.getByText("Conte o que você precisa")).toBeVisible();
  await page.getByRole("button", { name: "Serviços", exact: true }).click();
  await expect(page.getByText("Oportunidades com mais contexto antes do atendimento.")).toBeVisible();
  await page.getByRole("button", { name: "É igual a um Linktree?" }).click();
  await expect(page.getByText("Uma página tradicional organiza links.")).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  expect(overflow).toBe(false);
});
