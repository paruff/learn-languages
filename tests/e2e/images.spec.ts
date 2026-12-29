import { test, expect } from './fixtures';

// de-DE sets no images in its content, so any picture here comes from the concept index.
test.describe('card images from the concept index (C7a, #345)', () => {
  test('a lesson shows the shared image with its alt text', async ({ page }) => {
    await page.goto('/learn-languages/en-GB/de-DE/lessons/A1-FOOD-001/');
    const image = page.locator('img.vocab-item__image[src$="/vocab-images/pao.webp"]');
    await expect(image).toBeVisible();
    await expect(image).toHaveAttribute('alt', /bread/i);
  });

  // Review shows the picture only as a prompt, in "Picture prompt" mode.
  test('a review picture prompt shows the shared image', async ({ page }) => {
    await page.goto('/learn-languages/en-GB/de-DE/review/?lesson=A1-FOOD-001');
    const modeToggle = page.locator('#review-recall-mode-toggle');
    await modeToggle.click();
    await modeToggle.click();
    await expect(modeToggle).toHaveText('Picture prompt');
    const image = page.locator('#review-image');
    await expect(image).toBeVisible();
    await expect(image).toHaveAttribute('src', /\/vocab-images\/[a-z]+\.webp$/);
    await expect(image).toHaveAttribute('alt', /.+/);
  });
});
