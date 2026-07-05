import { By, until } from 'selenium-webdriver';
import { createDriver } from './utils/driver.js';
import { login } from './utils/login.js';

const driver = await createDriver();

try {
  await login(driver);

  await driver.findElement(By.xpath("//a[contains(., 'Profil')]")).click();

  await driver.wait(until.elementLocated(By.xpath("//h1[contains(., 'Můj profil')]")), 5000);

  const input = await driver.findElement(By.css('input'));
  await input.clear();
  await input.sendKeys('Selenium User');

  await driver.findElement(By.xpath("//button[contains(., 'Uložit profil')]")).click();

  await driver.wait(
    until.elementLocated(By.xpath("//*[contains(., 'Selenium User')]")),
    8000
  );

  console.log('✅ Selenium profile test prošel úspěšně');
} catch (error) {
  console.error('❌ Selenium profile test selhal:', error);
  process.exit(1);
} finally {
  await driver.quit();
}