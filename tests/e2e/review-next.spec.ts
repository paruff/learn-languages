import { test, expect } from '@playwright/test';
import { test as seeded } from './fixtures';

const HOME = '/learn-languages/';
const PAIR = '/learn-languages/en-GB/pt-PT';

async function finishSession(page: import('@playwright/test').Page): Promise<void> {
  const reveal = page.locator('#review-reveal');
  await expect(reveal).toBeVisible();
  while (await reveal.isVisible()) {
    await reveal.click();
    await page.locator('#review-grades button[data-quality="4"]').click();
  }
  await expect(page.locator('#review-summary')).toBeVisible();
}

// Spec J1 (#354): after a session the main action is the next unstudied lesson.
test.describe('next step after a session (J1)', () => {
  test('after a first session the main button opens the lesson Home shows', async ({
    page,
    context,
  }) => {
    await page.goto(HOME);
    await page.getByRole('link', { name: 'Continue' }).click();
    await expect(page).toHaveURL(/\/lessons\/A1-GREET-001\/$/);
    await page.getByRole('link', { name: /Practice these words/ }).click();
    await finishSession(page);

    const main = page.locator('#review-next .btn--primary:visible');
    await expect(main).toHaveCount(1);
    await expect(main).toHaveText('Continue');
    const href = await main.getAttribute('href');
    await expect(page.getByRole('button', { name: 'Practise more' })).toHaveClass(/btn--secondary/);

    // Home in a second tab: same storage, and the finished session stays open.
    const tab = await context.newPage();
    await tab.goto(HOME);
    const home = tab.locator('[data-continue] [data-btn]');
    await expect(home).toHaveAttribute('href', /A1-INTRO-001\/$/);
    expect(href).toBe(await home.getAttribute('href'));
    await tab.close();

    await main.click();
    await expect(page).toHaveURL(/\/lessons\/A1-INTRO-001\/$/);
  });

  test('before any lesson, "start here" and the main button open the first lesson', async ({
    page,
  }) => {
    await page.goto(`${PAIR}/review/`);
    await expect(page.locator('#review-first-lesson')).toHaveAttribute('href', /A1-GREET-001\/$/);
    await expect(page.locator('#review-next .btn--primary:visible')).toHaveAttribute(
      'href',
      /A1-GREET-001\/$/
    );
  });
});

seeded('with no lesson left, Practise more stays the main button (J1)', async ({ page }) => {
  await page.goto(`${PAIR}/review/?lesson=A1-GREET-001`);
  await finishSession(page);

  const main = page.locator('#review-next .btn--primary:visible');
  await expect(main).toHaveCount(1);
  await expect(main).toHaveText('Practise more');
});
