import { Builder } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';
import 'chromedriver';

export async function createDriver() {
  const options = new chrome.Options();
  options.addArguments('--start-maximized');
  
  options.addArguments('--log-level=3');
  options.addArguments('--silent');
  options.excludeSwitches('enable-logging');

  options.setUserPreferences({
    'profile.password_manager_leak_detection': false,
    'credentials_enable_service': false,
    'password_manager_enabled': false
  });

  return new Builder()
    .forBrowser('chrome')
    .setChromeOptions(options)
    .build();
}