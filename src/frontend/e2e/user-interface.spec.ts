import { test, expect } from '@playwright/test';

// Selector for the calculator display value (using role="status")
const DISPLAY_SELECTOR = '[role="status"]';

/**
 * E2E Tests for User Interface
 * Based on: .specify/features/UserInterface.feature
 */
test.describe('User Interface - Gherkin Scenarios', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test.describe('Calculator Display', () => {
    
    test('Scenario: Initial display shows 0', async ({ page }) => {
      // Given I open the calculator
      // Then the display should show 0
      await expect(page.locator(DISPLAY_SELECTOR)).toContainText('0');
    });

    test('Scenario: Display updates when entering digits', async ({ page }) => {
      // When I click digit buttons
      await page.click('button:text("1")');
      await page.click('button:text("2")');
      await page.click('button:text("3")');
      
      // Then the display should show the entered digits
      await expect(page.locator(DISPLAY_SELECTOR)).toContainText('123');
    });

    test('Scenario: Decimal point can be entered', async ({ page }) => {
      await page.click('button:text("3")');
      await page.click('button:text(".")');
      await page.click('button:text("1")');
      await page.click('button:text("4")');
      
      await expect(page.locator(DISPLAY_SELECTOR)).toContainText('3.14');
    });

    test('Scenario: Only one decimal point allowed', async ({ page }) => {
      await page.click('button:text("3")');
      await page.click('button:text(".")');
      await page.click('button:text("1")');
      await page.click('button:text(".")'); // Second decimal - should be ignored
      await page.click('button:text("4")');
      
      await expect(page.locator(DISPLAY_SELECTOR)).toContainText('3.14');
    });
  });

  test.describe('Mode Switching', () => {
    
    test('Scenario: Calculator starts in basic mode', async ({ page }) => {
      // The SCI button should be visible (to switch to scientific)
      await expect(page.locator('button:text("SCI")')).toBeVisible();
      
      // Scientific functions should not be visible
      await expect(page.locator('button:text("sin")')).not.toBeVisible();
    });

    test('Scenario: Switch to scientific mode', async ({ page }) => {
      // When I click SCI button
      await page.click('button:text("SCI")');
      
      // Then scientific functions should be visible
      await expect(page.locator('button:text("sin")')).toBeVisible();
      await expect(page.locator('button:text("cos")')).toBeVisible();
      await expect(page.locator('button:text("tan")')).toBeVisible();
      await expect(page.locator('button:text("ln")')).toBeVisible();
      await expect(page.locator('button:text("√")')).toBeVisible();
      
      // And BASIC button should be visible (to switch back)
      await expect(page.locator('button:text("BASIC")')).toBeVisible();
    });

    test('Scenario: Switch back to basic mode', async ({ page }) => {
      // Given I'm in scientific mode
      await page.click('button:text("SCI")');
      
      // When I click BASIC button
      await page.click('button:text("BASIC")');
      
      // Then scientific functions should not be visible
      await expect(page.locator('button:text("sin")')).not.toBeVisible();
      
      // And SCI button should be visible again
      await expect(page.locator('button:text("SCI")')).toBeVisible();
    });
  });

  test.describe('Calculator History', () => {
    
    test('Scenario: Calculations are saved to history', async ({ page }) => {
      // When I perform a calculation
      await page.click('button:text("5")');
      await page.click('button:text("+")');
      await page.click('button:text("3")');
      await page.click('button:text("=")');
      
      // Then the calculation should appear in history
      await expect(page.locator('[class*="history"]')).toContainText('5 + 3 = 8');
    });

    test('Scenario: Clear history button removes all entries', async ({ page }) => {
      // Given I have calculations in history
      await page.click('button:text("5")');
      await page.click('button:text("+")');
      await page.click('button:text("3")');
      await page.click('button:text("=")');
      
      // When I click clear history
      await page.click('button:text("Clear")');
      
      // Then history should be empty (not visible)
      await expect(page.locator('[class*="history"]')).not.toBeVisible();
    });
  });

  test.describe('Toggle Sign', () => {
    
    test('Scenario: Toggle sign changes positive to negative', async ({ page }) => {
      await page.click('button:text("5")');
      await page.click('button:text("±")');
      
      await expect(page.locator(DISPLAY_SELECTOR)).toContainText('-5');
    });

    test('Scenario: Toggle sign changes negative to positive', async ({ page }) => {
      await page.click('button:text("5")');
      await page.click('button:text("±")');
      await page.click('button:text("±")');
      
      await expect(page.locator(DISPLAY_SELECTOR)).toContainText('5');
      // Should not contain negative sign
      const displayText = await page.locator(DISPLAY_SELECTOR).textContent();
      expect(displayText).not.toContain('-');
    });
  });

  test.describe('Keyboard Accessibility', () => {
    
    test('Scenario: All buttons are focusable', async ({ page }) => {
      const buttons = page.locator('button');
      const count = await buttons.count();
      
      expect(count).toBeGreaterThan(10); // At least 10 buttons
      
      // Check that buttons can receive focus
      for (let i = 0; i < Math.min(count, 5); i++) {
        await buttons.nth(i).focus();
        await expect(buttons.nth(i)).toBeFocused();
      }
    });
  });
});
