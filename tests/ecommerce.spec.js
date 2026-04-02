import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { ProductPage } from '../pages/ProductPage.js';
import { CartPage } from '../pages/CartPage.js';

test("E2E Flow: Login → Add to Cart → Checkout", async ({ page }) => {
  const login = new LoginPage(page);
  const product = new ProductPage(page);
  const cart = new CartPage(page);

  await login.open();

  // Dummy credentials (update if needed)
  await login.login("testuser", "password123");

  await product.addFirstProduct();

  await cart.openCart();
  await cart.checkout();

  await expect(page).toHaveURL(/checkout/);
});