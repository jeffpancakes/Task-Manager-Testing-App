import { test, expect } from '@playwright/test';
import { login } from '../utils/login.js';

test('Zobrazení profilu uživatele', async ({ page }) => {
    await login(page);
    await expect(page.getByRole('link', { name: 'Profil' })).toBeVisible();
    await page.getByRole('link', { name: 'Profil' }).click();
    await expect(page.getByText('Můj profilStránka pro')).toBeVisible();
});

test('Změna jména v profilu', async ({ page }) => {
    await login(page);
    await expect(page.getByRole('link', { name: 'Profil' })).toBeVisible();
    await page.getByRole('link', { name: 'Profil' }).click();
    await expect(page.getByText('Upravit jméno uživateleJmé')).toBeVisible();
    await expect(page.getByRole('textbox')).toBeVisible();
    await page.getByRole('textbox').click();
    await page.getByRole('textbox').fill('Upravený User');
    await page.getByRole('button', { name: 'Uložit profil' }).click();
    await expect(page.getByText('Profil byl úspěšně uložen.')).toBeVisible();
    await expect(page.getByRole('textbox')).toBeVisible();
});