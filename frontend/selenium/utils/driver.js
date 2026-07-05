import { Builder } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';
import 'chromedriver';

export async function createDriver() {
  const options = new chrome.Options();
  options.addArguments('--start-maximized');

  return new Builder()
    .forBrowser('chrome')
    .setChromeOptions(options)
    .build();
}