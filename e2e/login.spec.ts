import { test } from '@playwright/test';
import { InventoryPage } from '../pages/InventoryPage';
import {LoginPage} from '../pages/LoginPage'

test.describe('SauceDemo Login Scenarios', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    await loginPage.goto();
  });

  test('Login with valid credentials', async () => {
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.expectLoaded();
  });

  test('Login with locked out user', async () => {
    await loginPage.login('locked_out_user', 'secret_sauce');
    await loginPage.expectErrorToContain('Sorry, this user has been locked out.');
  });

  test('Login with invalid username', async () => {
    await loginPage.login('invalid_user', 'secret_sauce');
    await loginPage.expectErrorToContain('Username and password do not match');
  });

  test('Login with invalid password', async () => {
    await loginPage.login('standard_user', 'wrong_password');
    await loginPage.expectErrorToContain('Username and password do not match');
  });

  test('Login with empty username', async () => {
    await loginPage.login(undefined, 'secret_sauce');
    await loginPage.expectErrorToHaveText('Epic sadface: Username is required');
  });

  test('Login with empty password', async () => {
    await loginPage.login('standard_user');
    await loginPage.expectErrorToHaveText('Epic sadface: Password is required');
  });

  test('Login with empty username and password', async () => {
    await loginPage.login();
    await loginPage.expectErrorToHaveText('Epic sadface: Username is required');
  });

  test('Login with problem user', async () => {
    await loginPage.login('problem_user', 'secret_sauce');
    await inventoryPage.expectLoaded();
  });

  test('Login with performance glitch user', async () => {
    await loginPage.login('performance_glitch_user', 'secret_sauce');
    await inventoryPage.expectLoaded();
  });

  test('Login with error user', async () => {
    await loginPage.login('error_user', 'secret_sauce');
    await inventoryPage.expectLoaded();
  });

  test('Login with visual user', async () => {
    await loginPage.login('visual_user', 'secret_sauce');
    await inventoryPage.expectLoaded();
  });
});
