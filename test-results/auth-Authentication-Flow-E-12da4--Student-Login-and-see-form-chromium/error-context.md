# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: auth.spec.ts >> Authentication Flow E2E >> User can navigate to Student Login and see form
- Location: tests\e2e\auth.spec.ts:4:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('h2').filter({ hasText: 'Student Access' })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('h2').filter({ hasText: 'Student Access' })

```

```yaml
- text: "🚀 NEW: TCS NQT 2026 Preparation Track is now LIVE for SVSU Students! 🎓 SVSU EXCLUSIVE: Free Aptitude & Coding Resources for all 2026/2027 Batches. 💼 PLACEMENT ALERT: 15+ companies scheduled for SVSU campus drive next month. 🔥 TRENDING: 500+ students completed the DSA Mastery challenge this week. ✅ ANNOUNCEMENT: New Faculty Dashboard v2.0 with enhanced progress tracking. 🌟 PRO TIP: Daily streaks now earn double XP for SVSU Students! 🚀 NEW: TCS NQT 2026 Preparation Track is now LIVE for SVSU Students! 🎓 SVSU EXCLUSIVE: Free Aptitude & Coding Resources for all 2026/2027 Batches. 💼 PLACEMENT ALERT: 15+ companies scheduled for SVSU campus drive next month. 🔥 TRENDING: 500+ students completed the DSA Mastery challenge this week. ✅ ANNOUNCEMENT: New Faculty Dashboard v2.0 with enhanced progress tracking. 🌟 PRO TIP: Daily streaks now earn double XP for SVSU Students!"
- navigation:
  - link "PA PrepAI SVSU Exclusive":
    - /url: /
  - link "Home":
    - /url: /
  - link "Preparation":
    - /url: /preparation
  - button "Practice"
  - button "Opportunities"
  - button "Resources"
  - textbox "Search SVSU resources..."
  - button
  - button "Login Console"
- text: NotFoundPage Component
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('Authentication Flow E2E', () => {
  4  |   test('User can navigate to Student Login and see form', async ({ page }) => {
  5  |     await page.goto('/');
  6  |     
  7  |     // Navigate to Login (Assuming there is a 'Get Started' or similar button in Navbar/Hero)
  8  |     // Here we'll just navigate directly to the route for simplicity, or click a known link
  9  |     await page.goto('/student-login');
  10 |     
  11 |     // Expect the login form to be visible
> 12 |     await expect(page.locator('h2', { hasText: 'Student Access' })).toBeVisible();
     |                                                                     ^ Error: expect(locator).toBeVisible() failed
  13 |     await expect(page.locator('input[type="email"]')).toBeVisible();
  14 |     await expect(page.locator('input[type="password"]')).toBeVisible();
  15 |   });
  16 | 
  17 |   test('Invalid login shows error message', async ({ page }) => {
  18 |     await page.goto('/student-login');
  19 |     
  20 |     await page.fill('input[type="email"]', 'invalid@example.com');
  21 |     await page.fill('input[type="password"]', 'WrongPass123!');
  22 |     await page.click('button:has-text("Sign In")');
  23 | 
  24 |     // Wait for the Firebase mock or actual Firebase to return an error
  25 |     await expect(page.locator('text=failed')).toBeVisible({ timeout: 10000 });
  26 |   });
  27 | 
  28 |   // Note: We don't perform a REAL registration in E2E unless hitting an emulator
  29 |   // because creating real users against production Firebase in CI is dangerous.
  30 |   // In a fully mocked environment, we would intercept the network request.
  31 |   test('Network request interception (Mocked Auth)', async ({ page }) => {
  32 |     await page.route('**/identitytoolkit.googleapis.com/**', route => {
  33 |       route.fulfill({
  34 |         status: 200,
  35 |         contentType: 'application/json',
  36 |         body: JSON.stringify({
  37 |           idToken: 'mock-token',
  38 |           email: 'test@svsu.ac.in',
  39 |           refreshToken: 'mock-refresh',
  40 |           expiresIn: '3600',
  41 |           localId: 'mock-uid'
  42 |         })
  43 |       });
  44 |     });
  45 | 
  46 |     await page.goto('/student-login');
  47 |     await page.fill('input[type="email"]', 'test@svsu.ac.in');
  48 |     await page.fill('input[type="password"]', 'StrongPass123!');
  49 |     await page.click('button:has-text("Sign In")');
  50 |     
  51 |     // Test that the user gets redirected or UI updates
  52 |     // For now we just ensure no unhandled exceptions happen during the mocked flow
  53 |   });
  54 | });
  55 | 
```