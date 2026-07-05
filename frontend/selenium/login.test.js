import { By, until } from 'selenium-webdriver';
import { createDriver } from './utils/driver.js';

const driver = await createDriver();

try {
  await driver.get('http://localhost:5173/login');

  await driver.wait(
    until.elementLocated(By.css('input[placeholder="Váš e-mail"]')),
    5000
  );

  await driver
    .findElement(By.css('input[placeholder="Váš e-mail"]'))
    .sendKeys('test.user@test.cz');

  await driver
    .findElement(By.css('input[placeholder="Vaše heslo"]'))
    .sendKeys('test12345!');

  await driver
    .findElement(By.xpath("//button[contains(., 'Přihlásit')]"))
    .click();

  await driver.sleep(1000);

  const currentUrl = await driver.getCurrentUrl();
  console.log('Aktuální URL:', currentUrl);

  const bodyText = await driver.findElement(By.css('body')).getText();
  console.log('Text stránky:', bodyText);

  await driver.wait(until.urlContains('/tasks'), 8000);

  console.log('✅ Selenium login test prošel úspěšně');
} catch (error) {
  console.error('❌ Selenium login test selhal:', error);
  process.exit(1);
} finally {
  await driver.quit();
}