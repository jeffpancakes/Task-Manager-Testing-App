import { By, until } from 'selenium-webdriver';
import { createDriver } from './utils/driver.js';
import { login } from './utils/login.js';

const driver = await createDriver();

try {
  await login(driver);

  await driver.findElement(By.xpath("//a[contains(., 'Vytvořit úkol')]")).click();

  await driver.wait(until.elementLocated(By.css('input[placeholder*="Např. Připravit"]')), 5000);
  await driver.findElement(By.css('input[placeholder*="Např. Připravit"]')).sendKeys('Selenium testovací úkol');
  await driver.findElement(By.css('textarea')).sendKeys('Popis vytvořený pomocí Selenium testu');

  await driver.findElement(By.xpath("//button[contains(., 'Vytvořit úkol')]")).click();

  await driver.wait(until.urlContains('/tasks'), 5000);
  await driver.wait(
    until.elementLocated(By.xpath("//*[contains(., 'Selenium testovací úkol')]")),
    5000
  );

  console.log('✅ Selenium task create test prošel úspěšně');
} catch (error) {
  console.error('❌ Selenium task test selhal:', error);
  process.exit(1);
} finally {
  await driver.quit();
}