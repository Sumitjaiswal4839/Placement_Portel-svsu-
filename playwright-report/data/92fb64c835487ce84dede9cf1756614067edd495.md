# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: auth.spec.ts >> Authentication Flow E2E >> Network request interception (Mocked Auth)
- Location: tests\e2e\auth.spec.ts:31:3

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('input[type="email"]')

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - generic [ref=e5]:
    - generic [ref=e8]: "🚀 NEW: TCS NQT 2026 Preparation Track is now LIVE for SVSU Students!"
    - generic [ref=e11]: "🎓 SVSU EXCLUSIVE: Free Aptitude & Coding Resources for all 2026/2027 Batches."
    - generic [ref=e14]: "💼 PLACEMENT ALERT: 15+ companies scheduled for SVSU campus drive next month."
    - generic [ref=e17]: "🔥 TRENDING: 500+ students completed the DSA Mastery challenge this week."
    - generic [ref=e20]: "✅ ANNOUNCEMENT: New Faculty Dashboard v2.0 with enhanced progress tracking."
    - generic [ref=e23]: "🌟 PRO TIP: Daily streaks now earn double XP for SVSU Students!"
    - generic [ref=e26]: "🚀 NEW: TCS NQT 2026 Preparation Track is now LIVE for SVSU Students!"
    - generic [ref=e29]: "🎓 SVSU EXCLUSIVE: Free Aptitude & Coding Resources for all 2026/2027 Batches."
    - generic [ref=e32]: "💼 PLACEMENT ALERT: 15+ companies scheduled for SVSU campus drive next month."
    - generic [ref=e35]: "🔥 TRENDING: 500+ students completed the DSA Mastery challenge this week."
    - generic [ref=e38]: "✅ ANNOUNCEMENT: New Faculty Dashboard v2.0 with enhanced progress tracking."
    - generic [ref=e41]: "🌟 PRO TIP: Daily streaks now earn double XP for SVSU Students!"
  - navigation [ref=e42]:
    - generic [ref=e43]:
      - link "PA PrepAI SVSU Exclusive" [ref=e44] [cursor=pointer]:
        - /url: /
        - generic [ref=e45]: PA
        - generic [ref=e46]:
          - generic [ref=e47]: PrepAI
          - generic [ref=e48]: SVSU Exclusive
      - generic [ref=e49]:
        - link "Home" [ref=e51] [cursor=pointer]:
          - /url: /
          - img [ref=e52]
          - text: Home
        - link "Preparation" [ref=e56] [cursor=pointer]:
          - /url: /preparation
          - img [ref=e57]
          - text: Preparation
        - button "Practice" [ref=e64]:
          - img [ref=e65]
          - text: Practice
          - img [ref=e69]
        - button "Opportunities" [ref=e73]:
          - img [ref=e74]
          - text: Opportunities
          - img [ref=e77]
        - button "Resources" [ref=e81]:
          - img [ref=e82]
          - text: Resources
          - img [ref=e84]
      - generic [ref=e86]:
        - generic [ref=e87]:
          - img [ref=e88]
          - textbox "Search SVSU resources..." [ref=e91]
        - button [ref=e92]:
          - img [ref=e93]
        - button "Login Console" [ref=e100]:
          - img [ref=e102]
          - generic [ref=e105]:
            - generic [ref=e106]: Login
            - generic [ref=e107]: Console
  - generic [ref=e108]: NotFoundPage Component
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
  12 |     await expect(page.locator('h2', { hasText: 'Student Access' })).toBeVisible();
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
> 47 |     await page.fill('input[type="email"]', 'test@svsu.ac.in');
     |                ^ Error: page.fill: Test timeout of 30000ms exceeded.
  48 |     await page.fill('input[type="password"]', 'StrongPass123!');
  49 |     await page.click('button:has-text("Sign In")');
  50 |     
  51 |     // Test that the user gets redirected or UI updates
  52 |     // For now we just ensure no unhandled exceptions happen during the mocked flow
  53 |   });
  54 | });
  55 | 
```