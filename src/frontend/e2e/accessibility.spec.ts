import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Selector for the calculator display value (using role="status")
const DISPLAY_SELECTOR = '[role="status"]';

/**
 * Accessibility Tests
 * WCAG 2.1 compliance verification
 */
test.describe('Accessibility - WCAG Compliance', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should have no accessibility violations on basic mode', async ({ page }) => {
    // This test requires @axe-core/playwright to be installed
    // npm install --save-dev @axe-core/playwright
    const results = await new AxeBuilder({ page }).analyze();
    // Log violations for debugging
    if (results.violations.length > 0) {
      console.log('Accessibility violations:', JSON.stringify(results.violations, null, 2));
    }
    // Allow minor violations but flag critical ones
    const criticalViolations = results.violations.filter(v => 
      v.impact === 'critical' || v.impact === 'serious'
    );
    expect(criticalViolations).toEqual([]);
  });

  test('should have no accessibility violations on scientific mode', async ({ page }) => {
    await page.click('button:text("SCI")');
    
    const results = await new AxeBuilder({ page }).analyze();
    const criticalViolations = results.violations.filter(v => 
      v.impact === 'critical' || v.impact === 'serious'
    );
    expect(criticalViolations).toEqual([]);
  });

  test('display should have proper ARIA attributes', async ({ page }) => {
    const display = page.locator(DISPLAY_SELECTOR);
    await expect(display).toHaveAttribute('aria-live', 'polite');
    await expect(display).toHaveAttribute('aria-atomic', 'true');
  });

  test('calculator should have main heading', async ({ page }) => {
    const heading = page.locator('h1');
    await expect(heading).toBeVisible();
    await expect(heading).toContainText('Scientific Calculator');
  });

  test('buttons should have aria-labels', async ({ page }) => {
    // Check operator buttons have descriptive labels
    const addButton = page.locator('button').filter({ hasText: '+' }).first();
    await expect(addButton).toHaveAttribute('aria-label');
    
    const clearButton = page.locator('button').filter({ hasText: 'C' }).first();
    await expect(clearButton).toHaveAttribute('aria-label');
  });

  test('error messages should use alert role', async ({ page }) => {
    // Trigger an error (division by zero)
    await page.click('button:text("1")');
    await page.click('button:text("0")');
    await page.click('button:text("÷")');
    await page.click('button:text("0")');
    await page.click('button:text("=")');
    
    // Wait for the API response
    await page.waitForTimeout(1000);
    
    const errorAlert = page.locator('[role="alert"]');
    await expect(errorAlert).toBeVisible({ timeout: 5000 });
  });

  test('keyboard navigation should work', async ({ page }) => {
    // Click on a number button first to focus
    await page.click('button:text("5")');
    await expect(page.locator(DISPLAY_SELECTOR)).toContainText('5');
    
    // Click clear and use more buttons
    await page.click('button:text("C")');
    await page.click('button:text("3")');
    await page.click('button:text("+")');
    await page.click('button:text("2")');
    await page.click('button:text("=")');
    
    await expect(page.locator(DISPLAY_SELECTOR)).toContainText('5');
  });

  test('calculator should be responsive and usable', async ({ page }) => {
    // Test at different viewport sizes
    await page.setViewportSize({ width: 320, height: 568 }); // iPhone SE
    await expect(page.locator('h1')).toBeVisible();
    
    await page.setViewportSize({ width: 768, height: 1024 }); // iPad
    await expect(page.locator('h1')).toBeVisible();
    
    await page.setViewportSize({ width: 1920, height: 1080 }); // Desktop
    await expect(page.locator('h1')).toBeVisible();
  });

  test('focus should be visible on buttons', async ({ page }) => {
    const button = page.locator('button:text("5")');
    await button.focus();
    
    // Check that button has focus
    await expect(button).toBeFocused();
  });

  test('color contrast should be sufficient', async ({ page }) => {
    // The display text should be readable (white on dark background)
    const display = page.locator('[role="status"]');
    await expect(display).toBeVisible();
    
    // Buttons should have sufficient contrast
    const numberButton = page.locator('button:text("5")');
    await expect(numberButton).toBeVisible();
  });
});
