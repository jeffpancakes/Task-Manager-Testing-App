import { test, expect } from '@playwright/test';
import { randomUUID } from 'node:crypto';

test('Registrace - nový uživatel', async ({ page }) => {
  const email = `test-${randomUUID()}@test.cz`;

  await page.goto('http://localhost:5173/register');

  await expect(
    page.getByRole('heading', { name: 'Registrace' })
  ).toBeVisible();

  await page.getByPlaceholder('Jan Novák').fill('Test User');
  await page.getByPlaceholder('jan@example.cz').fill(email);
  await page.getByPlaceholder('Vaše heslo').fill('test12345!');
  await page.getByPlaceholder('Potvrzení hesla').fill('test12345!');

  await page.getByRole('button', {
    name: 'Zaregistrovat se'
  }).click();

  await expect(
    page.getByRole('heading', { name: 'Seznam úkolů' })
  ).toBeVisible();
});

test('Registrace - existující e-mail', async ({ page, browser }) => {
  const email = `test-${randomUUID()}@test.cz`;

  // Příprava testovacích dat - vytvoření účtu
  await page.goto('http://localhost:5173/register');

  await page.getByPlaceholder('Jan Novák').fill('Test User');
  await page.getByPlaceholder('jan@example.cz').fill(email);
  await page.getByPlaceholder('Vaše heslo').fill('test12345!');
  await page.getByPlaceholder('Potvrzení hesla').fill('test12345!');

  await page.getByRole('button', {
    name: 'Zaregistrovat se'
  }).click();

  await expect(
    page.getByRole('heading', { name: 'Seznam úkolů' })
  ).toBeVisible();

  // Nová nezávislá relace prohlížeče
  const context = await browser.newContext();

  try {
    const duplicatePage = await context.newPage();

    await duplicatePage.goto('http://localhost:5173/register');

    await duplicatePage.getByPlaceholder('Jan Novák')
      .fill('Duplicate User');

    await duplicatePage.getByPlaceholder('jan@example.cz')
      .fill(email);

    await duplicatePage.getByPlaceholder('Vaše heslo')
      .fill('test12345!');

    await duplicatePage.getByPlaceholder('Potvrzení hesla')
      .fill('test12345!');

    const responsePromise = duplicatePage.waitForResponse(
      response =>
        response.url().endsWith('/register') &&
        response.request().method() === 'POST'
    );

    await duplicatePage.getByRole('button', {
      name: 'Zaregistrovat se'
    }).click();

    const response = await responsePromise;

    expect(response.status()).toBe(409);

    await expect(
      duplicatePage.locator('.alert.error')
    ).toBeVisible();

    await expect(
      duplicatePage.getByRole('heading', { name: 'Registrace' })
    ).toBeVisible();

  } finally {
    await context.close();
  }
});

test('Registrace - prázdný formulář', async ({ page }) => {
  await page.goto('http://localhost:5173/register');
  await expect(page.getByText('RegistraceVytvořte si nový úč')).toBeVisible();
  await page.getByRole('button', { name: 'Zaregistrovat se' }).click();
  await expect(page.getByText('Jméno musí mít alespoň 2')).toBeVisible();
  await expect(page.getByText('E-mail je povinný')).toBeVisible();
  await expect(page.getByText('Heslo musí mít alespoň 8 znaků')).toBeVisible();
});

test('Registrace - příliš dlouhé jméno', async ({ page }) => {
  await page.goto('http://localhost:5173/register');
  await expect(page.getByText('RegistraceVytvořte si nový úč')).toBeVisible();
  await page.getByRole('textbox', { name: 'Jan Novák' }).fill('Příliš dlouhé jméno, které přesahuje limit 30 znaků');
  await page.getByRole('button', { name: 'Zaregistrovat se' }).click();
  await expect(page.getByText('Jméno nesmí být delší než 30 znaků')).toBeVisible();
});

test('Registrace - neplatný e-mail', async ({ page }) => {
  await page.goto('http://localhost:5173/register');
  await expect(page.getByText('RegistraceVytvořte si nový úč')).toBeVisible();
  await page.getByRole('textbox', { name: 'jan@example.cz' }).fill('notane-mail');
  await page.getByRole('button', { name: 'Zaregistrovat se' }).click();
  await expect(page.getByText('E-mail není ve správném formátu.')).toBeVisible();
});

test('Registrace - krátké heslo', async ({ page }) => {
  await page.goto('http://localhost:5173/register');
  await expect(page.getByText('RegistraceVytvořte si nový úč')).toBeVisible();
  await page.getByRole('textbox', { name: 'Vaše heslo' }).fill('short');
  await page.getByRole('button', { name: 'Zaregistrovat se' }).click();
  await expect(page.getByText('Heslo musí mít alespoň 8 znaků.')).toBeVisible();
});

test('Registrace - neshodující se hesla', async ({ page }) => {
  await page.goto('http://localhost:5173/register');
  await expect(page.getByText('RegistraceVytvořte si nový úč')).toBeVisible();
  await page.getByRole('textbox', { name: 'Vaše heslo' }).fill('firstpassword');
  await page.getByRole('textbox', { name: 'Potvrzení hesla' }).fill('differentpassword');
  await page.getByRole('button', { name: 'Zaregistrovat se' }).click();
  await expect(page.getByText('Hesla se neshodují.')).toBeVisible();
});