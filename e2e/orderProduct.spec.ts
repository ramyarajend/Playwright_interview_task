import { test } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';

test.describe('SauceDemo Product Order', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.expectLoaded();
  });

  test('Logged-in user can add one product, checkout, and finish the order', async () => {
    await inventoryPage.addProductToCart('sauce-labs-backpack');
    await inventoryPage.expectCartCount(1);

    await inventoryPage.openCart();
    await cartPage.expectLoaded();
    await cartPage.expectProductInCart('Sauce Labs Backpack');

    await cartPage.checkout();
    await checkoutPage.expectInformationStepLoaded();
    await checkoutPage.fillCustomerInformation('Ramya', 'Tester', '600001');

    await checkoutPage.expectOverviewStepLoaded();
    await checkoutPage.finishOrder();
    await checkoutPage.expectOrderComplete();
  });
});
