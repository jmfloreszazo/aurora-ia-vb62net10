import { test, expect } from '@playwright/test';

// Selector for the calculator display value (using role="status")
const DISPLAY_SELECTOR = '[role="status"]';

/**
 * E2E Tests for Scientific Operations
 * Based on: .specify/features/TrigonometricOperations.feature
 *           .specify/features/AdvancedOperations.feature
 */
test.describe('Scientific Operations - Gherkin Scenarios', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Switch to scientific mode
    await page.click('button:text("SCI")');
  });

  test.describe('Trigonometric Operations', () => {
    
    test('Scenario: Calculate sine of 0', async ({ page }) => {
      // Given I enter 0
      await page.click('button:text("0")');
      
      // When I click sin
      await page.click('button:text("sin")');
      
      // Then the result should be 0
      await expect(page.locator(DISPLAY_SELECTOR)).toContainText('0');
    });

    test('Scenario: Calculate cosine of 0', async ({ page }) => {
      // Given I enter 0
      await page.click('button:text("0")');
      
      // When I click cos
      await page.click('button:text("cos")');
      
      // Then the result should be 1
      await expect(page.locator(DISPLAY_SELECTOR)).toContainText('1');
    });

    test('Scenario: Calculate tangent of 0', async ({ page }) => {
      // Given I enter 0
      await page.click('button:text("0")');
      
      // When I click tan
      await page.click('button:text("tan")');
      
      // Then the result should be 0
      await expect(page.locator(DISPLAY_SELECTOR)).toContainText('0');
    });
  });

  test.describe('Advanced Operations', () => {
    
    test('Scenario: Calculate square root of 16', async ({ page }) => {
      // Given I enter 16
      await page.click('button:text("1")');
      await page.click('button:text("6")');
      
      // When I click sqrt
      await page.click('button:text("√")');
      
      // Then the result should be 4
      await expect(page.locator(DISPLAY_SELECTOR)).toContainText('4');
    });

    test('Scenario: Calculate square root of 25', async ({ page }) => {
      await page.click('button:text("2")');
      await page.click('button:text("5")');
      await page.click('button:text("√")');
      await expect(page.locator(DISPLAY_SELECTOR)).toContainText('5');
    });

    test('Scenario: Calculate factorial of 5', async ({ page }) => {
      // Given I enter 5
      await page.click('button:text("5")');
      
      // When I click factorial
      await page.click('button:text("n!")');
      
      // Then the result should be 120
      await expect(page.locator(DISPLAY_SELECTOR)).toContainText('120');
    });

    test('Scenario: Calculate reciprocal of 4', async ({ page }) => {
      // Given I enter 4
      await page.click('button:text("4")');
      
      // When I click reciprocal
      await page.click('button:text("1/x")');
      
      // Then the result should be 0.25
      await expect(page.locator(DISPLAY_SELECTOR)).toContainText('0.25');
    });

    test('Scenario: Calculate exponential of 0', async ({ page }) => {
      // Given I enter 0
      await page.click('button:text("0")');
      
      // When I click exp
      await page.click('button:text("exp")');
      
      // Then the result should be 1
      await expect(page.locator(DISPLAY_SELECTOR)).toContainText('1');
    });

    test('Scenario: Calculate natural log of 1', async ({ page }) => {
      // Given I enter 1 - use specific selector
      await page.locator('button[aria-label="1"]').click();
      
      // Verify 1 is displayed
      await expect(page.locator(DISPLAY_SELECTOR)).toHaveText('1');
      
      // When I click ln
      await page.locator('button:has-text("ln")').click();
      
      // Then the result should be 0 (or very close to 0)
      // ln(1) = 0, but floating point may give tiny value like 2.2e-16
      await page.waitForTimeout(500);
      const displayText = await page.locator(DISPLAY_SELECTOR).textContent();
      const value = parseFloat(displayText || '999');
      expect(Math.abs(value)).toBeLessThan(0.0001);
    });

    test('Scenario: Calculate percentage of 50', async ({ page }) => {
      // Given I enter 50
      await page.click('button:text("5")');
      await page.click('button:text("0")');
      
      // When I click percentage
      await page.click('button:text("%")');
      
      // Then the result should be 0.5
      await expect(page.locator(DISPLAY_SELECTOR)).toContainText('0.5');
    });

    test('Scenario: Calculate power 2^10', async ({ page }) => {
      // Given I enter 2
      await page.locator('button[aria-label="2"]').click();
      
      // When I click power
      await page.locator('button:has-text("xʸ")').click();
      
      // And I enter 10 (using aria-label for exact match)
      await page.locator('button[aria-label="1"]').click();
      await page.locator('button[aria-label="0"]').click();
      
      // And I click equals
      await page.locator('button:has-text("=")').click();
      
      // Wait for API response with longer timeout
      await expect(page.locator(DISPLAY_SELECTOR)).toContainText('1024', { timeout: 10000 });
    });

    test('Scenario: Square root of negative number shows error', async ({ page }) => {
      // Given I enter -16 (toggle sign)
      await page.click('button:text("1")');
      await page.click('button:text("6")');
      await page.click('button:text("±")');
      
      // When I click sqrt
      await page.click('button:text("√")');
      
      // Then an error should be displayed
      await expect(page.locator('[role="alert"]')).toBeVisible();
    });
  });
});
