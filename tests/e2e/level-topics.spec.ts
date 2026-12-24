import { test, expect } from './fixtures';

// Spec J4 (#267): B2–C2 are labelled as topics, not as levels reached.
const PAIR = '/learn-languages/en-GB/pt-PT';

test('Lessons labels B2 to C2 as topics', async ({ page }) => {
  await page.goto(`${PAIR}/lessons/`);
  await expect(page.locator('.lesson-index__level .badge')).toHaveText([
    'A1',
    'A2',
    'B1',
    'B2 topics',
    'C1 topics',
    'C2 topics',
  ]);
});

test('Progress labels B2 to C2 as topics in both lists', async ({ page }) => {
  await page.goto(`${PAIR}/progress/`);
  await expect(page.locator('#progress-levels .badge')).toHaveText([
    'A1',
    'A2',
    'B1',
    'B2 topics',
    'C1 topics',
    'C2 topics',
  ]);
  await expect(page.locator('#progress-cando summary').last()).toContainText('C2 topics:');
});

test('a B2 lesson carries the topics label', async ({ page }) => {
  await page.goto(`${PAIR}/lessons/B2-ARGUE-001/`);
  await expect(page.locator('main .badge').first()).toHaveText('B2 topics');
});
