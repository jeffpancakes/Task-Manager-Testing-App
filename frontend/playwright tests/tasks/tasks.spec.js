import { test, expect } from '@playwright/test';
import { login } from '../utils/login.js';

async function navigateToCreateTask(page) {
  await login(page);
  await expect(page.getByRole('link', { name: 'Vytvořit úkol' })).toBeVisible();
  await page.getByRole('link', { name: 'Vytvořit úkol' }).click();
  await expect(page.getByText('Vytvořit úkolNázev*')).toBeVisible();
}

test('Zobrazení seznamu úkolů', async ({ page }) => {
  await login(page);
  await expect(page.locator('section').filter({ hasText: 'Seznam úkolůCRUD operace,' })).toBeVisible();
});

test ('Vytvoření úkolu', async ({ page }) => {
  await navigateToCreateTask(page);
  await page.getByRole('textbox', { name: 'Např. Připravit testovací scé' }).click();
  await page.getByRole('textbox', { name: 'Např. Připravit testovací scé' }).fill('Testovací úkol');
  await page.getByRole('textbox', { name: 'Volitelný popis úkolu' }).click();
  await page.getByRole('textbox', { name: 'Volitelný popis úkolu' }).fill('Testovací popisek');
  await page.getByRole('button', { name: 'Vytvořit úkol' }).click();
  await expect(page.getByText('Testovací úkolProbíháTestovací popisekškolaNízkáUpravitOdstranit')).toBeVisible();
  await expect(page.getByText('Úkol byl vytvořen.')).toBeVisible();
});

test ('Příliš krátký název úkolu', async ({ page }) => {
  await navigateToCreateTask(page);
  await page.getByRole('textbox', { name: 'Např. Připravit testovací scé' }).click();
  await page.getByRole('textbox', { name: 'Např. Připravit testovací scé' }).fill('Kr');
  await page.getByRole('button', { name: 'Vytvořit úkol' }).click();
  await expect(page.getByText('Název úkolu musí mít alespoň 3 znaky')).toBeVisible();
});

test ('Příliš dlouhý název úkolu', async ({ page }) => {
  await navigateToCreateTask(page);
  await page.getByRole('textbox', { name: 'Např. Připravit testovací scé' }).click();
  await page.getByRole('textbox', { name: 'Např. Připravit testovací scé' }).fill('Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.');
  await page.getByRole('button', { name: 'Vytvořit úkol' }).click();
  await expect(page.getByText('Název úkolu může mít maximálně 100 znaků')).toBeVisible();
});

test('Úprava úkolu', async ({ page }) => {
  await login(page);
  await expect(page.getByText('Testovací úkolProbíháTestovací popisekškolaNízkáUpravitOdstranit')).toBeVisible();
  await page.getByRole('article').filter({ hasText: 'Testovací úkolProbíháTestovac' }).getByRole('link').click();
  await expect(page.getByText('Upravit úkolNázev*')).toBeVisible();
  await page.getByRole('textbox', { name: 'Např. Připravit testovací scé' }).click();
  await page.getByRole('textbox', { name: 'Např. Připravit testovací scé' }).fill('Upravený název úkolu');
  await page.getByRole('textbox', { name: 'Volitelný popis úkolu' }).click();
  await page.getByRole('textbox', { name: 'Volitelný popis úkolu' }).fill('Upravený popisek úkolu');
  await page.getByRole('combobox').first().selectOption('práce');
  await page.getByRole('combobox').nth(1).selectOption('medium');
  await page.locator('input[type="date"]').fill('2026-07-17');
  await page.getByRole('button', { name: 'Uložit změny' }).click();
  await expect(page.locator('div').filter({ hasText: 'Upravený název úkoluProbíhá' }).nth(2)).toBeVisible();
  await expect(page.getByText('Úkol byl upraven.')).toBeVisible();
});

test('Označení úkolu jako dokončený', async ({ page }) => {
  await login(page);
  await expect(page.locator('div').filter({ hasText: 'Upravený název úkoluProbíhá' }).nth(2)).toBeVisible();
  await expect(page.getByRole('checkbox', { name: 'Označit úkol Upravený název ú' })).toBeVisible();
  await page.getByRole('checkbox', { name: 'Označit úkol Upravený název ú' }).click();
  await expect(page.locator('div').filter({ hasText: 'Upravený název úkoluDokonč' }).nth(2)).toBeVisible();
  await expect(page.getByText('Dokončeno')).toBeVisible();
  await expect(page.getByText('Úkol byl označen jako dokončený')).toBeVisible();
});

test('Odstranění úkolu', async ({ page }) => {
  await login(page);
  await expect(page.locator('div').filter({ hasText: 'Upravený název úkoluDokonč' }).nth(2)).toBeVisible();
  await expect(page.getByRole('button', { name: 'Odstranit' })).toBeVisible();
  page.once('dialog', async (dialog) => {
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.accept().catch(() => {});
  });
  await page.getByRole('button', { name: 'Odstranit' }).click();
  await expect(page.getByText('Úkol byl odstraněn.')).toBeVisible();
  await expect(page.locator('div').filter({ hasText: 'Upravený název úkoluDokonč' }).nth(2)).not.toBeVisible();
});