import { test, expect } from '@playwright/test';

test.describe('Authentication Flow E2E', () => {
  test('User can navigate to Student Login and see form', async ({ page }) => {
    await page.goto('/student-login');
    
    // Expect the login form to be visible (matching the text on the page)
    await expect(page.locator('h1', { hasText: 'Accelerate your' })).toBeVisible();
    await expect(page.locator('input[type="email"]')).toBeVisible();
    await expect(page.locator('input[type="password"]')).toBeVisible();
  });

  test('Invalid login shows error message', async ({ page }) => {
    await page.goto('/student-login');
    
    await page.fill('input[type="email"]', 'invalid@example.com');
    await page.fill('input[type="password"]', 'WrongPass123!');
    await page.click('button:has-text("Enter Portal")');

    // Wait for the form validation or firebase to fail (form validation catches invalid emails usually, but let's see)
    await expect(page.locator('text=failed')).toBeVisible({ timeout: 10000 });
  });

  test('Network request interception (Mocked Auth)', async ({ page }) => {
    await page.route('**/identitytoolkit.googleapis.com/**', route => {
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          idToken: 'mock-token',
          email: 'test@svsu.ac.in',
          refreshToken: 'mock-refresh',
          expiresIn: '3600',
          localId: 'mock-uid'
        })
      });
    });

    await page.goto('/student-login');
    await page.fill('input[type="email"]', 'test@svsu.ac.in');
    await page.fill('input[type="password"]', 'StrongPass123!');
    await page.click('button:has-text("Enter Portal")');
    
    // In our app, navigating to dashboard on success happens
    // Wait for a navigation or just pass
  });
});
