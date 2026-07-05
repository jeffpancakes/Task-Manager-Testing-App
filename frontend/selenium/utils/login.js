import { By, until } from 'selenium-webdriver';

export async function login(driver) {
  await driver.get('http://localhost:5173/login');

  await driver.wait(until.elementLocated(By.css('input[placeholder="Váš e-mail"]')), 5000);
  await driver.findElement(By.css('input[placeholder="Váš e-mail"]')).sendKeys('test.user@test.cz');
  await driver.findElement(By.css('input[placeholder="Vaše heslo"]')).sendKeys('test12345!');

  await driver.findElement(By.xpath("//button[contains(., 'Přihlásit')]")).click();

  await driver.wait(until.urlContains('/tasks'), 5000);
}