import { test, expect } from '@playwright/test';
import { randomUUID } from 'node:crypto';
import { login } from '../utils/login.js';


// POMOCNÉ FUNKCE

function getFutureDate(days = 7) {
  const date = new Date();
  date.setDate(date.getDate() + days);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

function getUniqueTitle(prefix = 'Testovací úkol') {
  return `${prefix} ${randomUUID().slice(0, 8)}`;
}

function getTaskCard(page, title) {
  return page.getByRole('article').filter({
    has: page.getByText(title, { exact: true })
  });
}

async function navigateToCreateTask(page) {
  await login(page);

  await page.getByRole('link', {
    name: 'Vytvořit úkol'
  }).click();

  await expect(
    page.getByRole('heading', {
      name: 'Vytvořit úkol',
      level: 1,
      exact: true
    })
  ).toBeVisible();
}

async function createTask(page, title, description = 'Testovací popisek') {
  await navigateToCreateTask(page);

  await page.getByPlaceholder('Např. Připravit testovací scénáře')
    .fill(title);

  await page.getByPlaceholder('Volitelný popis úkolu')
    .fill(description);

  await page.getByRole('button', {
    name: 'Vytvořit úkol'
  }).click();

  await expect(
    page.getByText('Úkol byl vytvořen.', { exact: true })
  ).toBeVisible();

  await expect(getTaskCard(page, title)).toBeVisible();
}


// TEST 1 - ZOBRAZENÍ SEZNAMU ÚKOLŮ

test('Zobrazení seznamu úkolů', async ({ page }) => {
  await login(page);

  await expect(
    page.getByRole('heading', { name: 'Seznam úkolů' })
  ).toBeVisible();
});


// TEST 2 - VYTVOŘENÍ ÚKOLU

test('Vytvoření úkolu', async ({ page }) => {
  const title = getUniqueTitle();

  await createTask(page, title);

  const task = getTaskCard(page, title);

  await expect(task).toBeVisible();

  await expect(
    task.getByText('Probíhá', { exact: true })
  ).toBeVisible();

  await expect(
    task.getByText('Testovací popisek', { exact: true })
  ).toBeVisible();
});


// TEST 3 - PŘÍLIŠ KRÁTKÝ NÁZEV

test('Příliš krátký název úkolu', async ({ page }) => {
  await navigateToCreateTask(page);

  await page.getByPlaceholder('Např. Připravit testovací scénáře')
    .fill('Kr');

  await page.getByRole('button', {
    name: 'Vytvořit úkol'
  }).click();

  await expect(
    page.getByText('Název úkolu musí mít alespoň 3 znaky')
  ).toBeVisible();
});


// TEST 4 - PŘÍLIŠ DLOUHÝ NÁZEV

test('Příliš dlouhý název úkolu', async ({ page }) => {
  await navigateToCreateTask(page);

  await page.getByPlaceholder('Např. Připravit testovací scénáře')
    .fill('A'.repeat(101));

  await page.getByRole('button', {
    name: 'Vytvořit úkol'
  }).click();

  await expect(
    page.getByText('Název úkolu může mít maximálně 100 znaků')
  ).toBeVisible();
});


// TEST 5 - ÚPRAVA ÚKOLU

test('Úprava úkolu', async ({ page }) => {
  const originalTitle = getUniqueTitle();
  const updatedTitle = getUniqueTitle('Upravený úkol');
  const updatedDescription = 'Upravený popisek úkolu';
  const updatedCategory = 'práce';
  const updatedPriority = 'medium';
  const updatedDueDate = getFutureDate();

  // Příprava vlastního úkolu
  await createTask(page, originalTitle);

  // Otevření formuláře pro úpravu
  await getTaskCard(page, originalTitle)
    .getByRole('link', { name: 'Upravit' })
    .click();

  await expect(
    page.getByRole('heading', {
      name: 'Upravit úkol',
      exact: true
    })
  ).toBeVisible();

  // Úprava údajů
  await page.getByPlaceholder('Např. Připravit testovací scénáře')
    .fill(updatedTitle);

  await page.getByPlaceholder('Volitelný popis úkolu')
    .fill(updatedDescription);

  await page.getByRole('combobox').first()
    .selectOption(updatedCategory);

  await page.getByRole('combobox').nth(1)
    .selectOption(updatedPriority);

  await page.locator('input[type="date"]')
    .fill(updatedDueDate);

  // Zachycení HTTP odpovědi backendu
  const responsePromise = page.waitForResponse(
    response =>
      response.url().startsWith('http://localhost:3000/tasks/') &&
      response.request().method() === 'PUT'
  );

  // Uložení změn
  await page.getByRole('button', {
    name: 'Uložit změny'
  }).click();

  const response = await responsePromise;

  const requestData = response.request().postDataJSON();
  const data = await response.json();

  expect(response.status()).toBe(200);
  expect(requestData.title).toBe(updatedTitle);

  expect(data.task.title).toBe(updatedTitle);
  expect(data.task.description).toBe(updatedDescription);
  expect(data.task.category).toBe(updatedCategory);
  expect(data.task.priority).toBe(updatedPriority);
  expect(data.task.dueDate).toBe(updatedDueDate);

  // Ověření potvrzovací zprávy
  await expect(
    page.getByText('Úkol byl upraven.', { exact: true })
  ).toBeVisible();

  // Ověření návratu na seznam úkolů
  await expect(
    page.getByRole('heading', {
      name: 'Seznam úkolů',
      level: 1,
      exact: true
    })
  ).toBeVisible();

  // Ověření upraveného úkolu
  const updatedTask = getTaskCard(page, updatedTitle);

  await expect(updatedTask).toBeVisible();

  await expect(
    updatedTask.getByText(updatedDescription, {
      exact: true
    })
  ).toBeVisible();

  // Ověření, že původní název již není zobrazen
  await expect(
    getTaskCard(page, originalTitle)
  ).toHaveCount(0);
});


// TEST 6 - OZNAČENÍ ÚKOLU JAKO DOKONČENÉHO

test('Označení úkolu jako dokončený', async ({ page }) => {
  const title = getUniqueTitle();

  // Příprava vlastního úkolu
  await createTask(page, title);

  const task = getTaskCard(page, title);
  const checkbox = task.getByRole('checkbox');

  await expect(checkbox).not.toBeChecked();

  // Označení úkolu jako dokončeného
  await checkbox.click();

  // Ověření výsledku
  await expect(checkbox).toBeChecked();

  await expect(
    task.getByText('Dokončeno', { exact: true })
  ).toBeVisible();

  await expect(
    page.getByText('Úkol byl označen jako dokončený')
  ).toBeVisible();
});


// TEST 7 - ODSTRANĚNÍ ÚKOLU

test('Odstranění úkolu', async ({ page }) => {
  const title = getUniqueTitle();

  // Příprava vlastního úkolu
  await createTask(page, title);

  const task = getTaskCard(page, title);

  await expect(task).toBeVisible();

  // Potvrzení dialogového okna
  page.once('dialog', async (dialog) => {
    await dialog.accept();
  });

  // Odstranění konkrétního úkolu
  await task.getByRole('button', {
    name: 'Odstranit'
  }).click();

  // Ověření výsledku
  await expect(
    page.getByText('Úkol byl odstraněn.', { exact: true })
  ).toBeVisible();

  await expect(task).toHaveCount(0);
});