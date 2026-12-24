import { test, expect } from './fixtures';

const REVIEW_URL = '/learn-languages/en-GB/pt-PT/review/';
const BREAD = 'pt-PT-A1-FOOD-001-002';

// Makes "pão" the only due card. Its en-GB counterpart has an unrelated example
// sentence, so a translation taken from the wrong side is visible (#327).
async function onlyBreadDue(
  page: import('@playwright/test').Page,
  direction: 'forward' | 'reverse',
  repetitions: number
) {
  await page.goto(REVIEW_URL);
  await page.evaluate(
    ({ bread, direction, repetitions }) => {
      window.localStorage.clear();
      const data = JSON.parse(document.getElementById('review-data')!.textContent!);
      for (const item of data.items) {
        const due = item.target.id === bread;
        window.localStorage.setItem(
          `srs:en-GB:pt-PT:${direction}:${item.target.id}`,
          JSON.stringify({
            interval: 6,
            easeFactor: 2.5,
            repetitions: due ? repetitions : 1,
            dueDate: due ? '2000-01-01T00:00:00.000Z' : '2099-01-01T00:00:00.000Z',
          })
        );
      }
      window.localStorage.setItem('srs-direction:en-GB:pt-PT', direction);
    },
    { bread: BREAD, direction, repetitions }
  );
  await page.reload();
}

test('the correction after Again translates the sentence it shows (L10)', async ({ page }) => {
  await onlyBreadDue(page, 'forward', 1);
  await page.locator('#review-reveal').click();
  await expect(page.locator('#review-back')).toHaveText('pão');
  await page.locator('#review-grades button[data-quality="1"]').click();

  await expect(page.locator('#review-correction-example')).toHaveText('Quero pão com manteiga.');
  await expect(page.locator('#review-correction-translation')).toHaveText(
    'I want bread with butter.'
  );
});

test('a reverse cloze is cued in the language being learned (L24)', async ({ page }) => {
  await onlyBreadDue(page, 'reverse', 2);

  await expect(page.locator('#review-front')).toHaveText('I want _____ with butter.');
  await expect(page.locator('#review-cloze-translation')).toHaveText('Quero pão com manteiga.');
});
