import { test, expect } from '@playwright/test';

// Selector for the calculator display value (using role="status")
const DISPLAY_SELECTOR = '[role="status"]';

/**
 * E2E Tests for Basic Operations
 * Based on: .specify/features/BasicOperations.feature
 */
test.describe('Basic Operations - Gherkin Scenarios', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('Scientific Calculator');
  });

  test.describe('Scenario Outline: Perform addition', () => {
    const additionCases = [
      { a: '5', b: '3', result: '8' },
      { a: '10', b: '20', result: '30' },
      { a: '0', b: '0', result: '0' },
      { a: '100', b: '200', result: '300' },
    ];

    for (const { a, b, result } of additionCases) {
      test(`Given ${a} When I add ${b} Then result should be ${result}`, async ({ page }) => {
        // Given I enter the first number
        for (const digit of a) {
          await page.click(`button:text("${digit}")`);
        }
        
        // When I click add
        await page.click('button:text("+")');
        
        // And I enter the second number
        for (const digit of b) {
          await page.click(`button:text("${digit}")`);
        }
        
        // And I click equals
        await page.click('button:text("=")');
        
        // Then the result should be displayed
        await expect(page.locator(DISPLAY_SELECTOR)).toContainText(result);
      });
    }
  });

  test.describe('Scenario Outline: Perform subtraction', () => {
    const subtractionCases = [
      { a: '10', b: '4', result: '6' },
      { a: '100', b: '50', result: '50' },
    ];

    for (const { a, b, result } of subtractionCases) {
      test(`Given ${a} When I subtract ${b} Then result should be ${result}`, async ({ page }) => {
        for (const digit of a) {
          await page.click(`button:text("${digit}")`);
        }
        await page.click('button:text("-")');
        for (const digit of b) {
          await page.click(`button:text("${digit}")`);
        }
        await page.click('button:text("=")');
        await expect(page.locator(DISPLAY_SELECTOR)).toContainText(result);
      });
    }
  });

  test.describe('Scenario Outline: Perform multiplication', () => {
    const multiplicationCases = [
      { a: '7', b: '6', result: '42' },
      { a: '10', b: '10', result: '100' },
    ];

    for (const { a, b, result } of multiplicationCases) {
      test(`Given ${a} When I multiply by ${b} Then result should be ${result}`, async ({ page }) => {
        for (const digit of a) {
          await page.click(`button:text("${digit}")`);
        }
        await page.click('button:text("×")');
        for (const digit of b) {
          await page.click(`button:text("${digit}")`);
        }
        await page.click('button:text("=")');
        await expect(page.locator(DISPLAY_SELECTOR)).toContainText(result);
      });
    }
  });

  test.describe('Scenario Outline: Perform division', () => {
    const divisionCases = [
      { a: '20', b: '5', result: '4' },
      { a: '100', b: '4', result: '25' },
    ];

    for (const { a, b, result } of divisionCases) {
      test(`Given ${a} When I divide by ${b} Then result should be ${result}`, async ({ page }) => {
        for (const digit of a) {
          await page.click(`button:text("${digit}")`);
        }
        await page.click('button:text("÷")');
        for (const digit of b) {
          await page.click(`button:text("${digit}")`);
        }
        await page.click('button:text("=")');
        await expect(page.locator(DISPLAY_SELECTOR)).toContainText(result);
      });
    }
  });

  test('Scenario: Division by zero should show error', async ({ page }) => {
    // Given I enter 10
    await page.click('button:text("1")');
    await page.click('button:text("0")');
    
    // When I divide by 0
    await page.click('button:text("÷")');
    await page.click('button:text("0")');
    await page.click('button:text("=")');
    
    // Then an error message should be displayed
    await expect(page.locator('[role="alert"]')).toBeVisible();
  });

  test('Scenario: Clear resets the calculator', async ({ page }) => {
    // Given I have performed a calculation
    await page.locator('button[aria-label="5"]').click();
    await page.locator('button[aria-label="Add"]').click();
    await page.locator('button[aria-label="3"]').click();
    await page.locator('button[aria-label="Equals"]').click();
    
    // Wait for calculation to complete
    await expect(page.locator(DISPLAY_SELECTOR)).toContainText('8');
    
    // When I click clear (the C button, not the history Clear)
    await page.locator('button[aria-label="Clear"]').first().click();
    
    // Then the display should show 0
    await expect(page.locator(DISPLAY_SELECTOR)).toHaveText('0');
  });
});
