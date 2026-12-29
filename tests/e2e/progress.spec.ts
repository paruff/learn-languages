import { test, expect } from './fixtures';

const REVIEW_URL = '/learn-languages/en-GB/pt-PT/review/';
const PROGRESS_URL = '/learn-languages/en-GB/pt-PT/progress/';

test.describe('progress page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(REVIEW_URL);
    await page.evaluate(() => window.localStorage.clear());
  });

  test('grading a card records calibration history (issue #46)', async ({ page }) => {
    await page.reload();
    await page.locator('#review-reveal').click();
    await page.locator('button[data-quality="3"]').click();

    const keys = await page.evaluate(() =>
      Object.keys(window.localStorage).filter((k) => k.startsWith('calibration-last-grade:'))
    );
    expect(keys).toHaveLength(1);

    const stored = await page.evaluate(
      (key) => JSON.parse(window.localStorage.getItem(key) ?? '{}'),
      keys[0]
    );
    expect(stored.quality).toBe(3);
  });

  test('"next up" picks an unmastered prerequisite, not its dependent (L12)', async ({ page }) => {
    await page.goto(PROGRESS_URL);
    // Master every card except A1-CAPAB-001 (needs A1-WANT-001) and A1-WANT-001 itself.
    await page.evaluate(() => {
      const data = JSON.parse(document.getElementById('progress-data')!.textContent!);
      const state = JSON.stringify({
        interval: 30,
        easeFactor: 2.5,
        repetitions: 3,
        dueDate: '2999-01-01',
      });
      for (const item of data.trackedItems as { itemId: string; nodeId: string }[]) {
        if (item.nodeId === 'A1-CAPAB-001' || item.nodeId === 'A1-WANT-001') continue;
        window.localStorage.setItem(`srs:en-GB:pt-PT:forward:${item.itemId}`, state);
      }
    });
    await page.reload();
    const canDo = (id: string) =>
      page.evaluate(
        (nodeId) =>
          JSON.parse(document.getElementById('progress-data')!.textContent!).trackedItems.find(
            (i: { nodeId: string }) => i.nodeId === nodeId
          ).canDo,
        id
      );
    const next = page.locator('#progress-next');
    await expect(next).toContainText(await canDo('A1-WANT-001'));
    await expect(next).not.toContainText(await canDo('A1-CAPAB-001'));
  });

  test('shows a calibration note when recent over-confidence breaks exist', async ({ page }) => {
    await page.evaluate(() => {
      window.localStorage.setItem(
        'calibration-breaks:en-GB:pt-PT',
        JSON.stringify([new Date().toISOString().slice(0, 10)])
      );
    });
    await page.goto(PROGRESS_URL);

    const calibration = page.locator('#progress-calibration');
    await expect(calibration).toBeVisible();
    await expect(calibration).toContainText('1 item you rated confidently needed a re-grade');
  });

  test('hides the calibration note when there are no recent breaks', async ({ page }) => {
    await page.goto(PROGRESS_URL);
    await expect(page.locator('#progress-calibration')).toBeHidden();
  });

  test('leads with the A1 Can-Do checklist, later levels collapsed (J3)', async ({ page }) => {
    await page.goto(PROGRESS_URL);
    const levels = page.locator('#progress-cando details');
    await expect(levels.first()).toHaveJSProperty('open', true);
    await expect(levels.first().locator('summary')).toContainText('A1');
    await expect(levels.first().locator('.cando__item').first()).toContainText('Studied');
    await expect(levels.nth(1)).toHaveJSProperty('open', false);
  });

  test('sets the Can-Do marks on their own line below the text (J3, #339)', async ({ page }) => {
    await page.goto(PROGRESS_URL);
    const item = page.locator('#progress-cando details[open] .cando__item').first();
    const text = (await item.locator(':scope > span').first().boundingBox())!;
    const marks = (await item.locator('.cando__marks').boundingBox())!;
    expect(marks.y).toBeGreaterThanOrEqual(text.y + text.height);
  });

  test('spreads each level bar label: badge left, count right (#339)', async ({ page }) => {
    await page.goto(PROGRESS_URL);
    const label = page.locator('#progress-levels .progress-level__label').first();
    const row = (await label.boundingBox())!;
    const count = (await label.locator('span').last().boundingBox())!;
    expect(count.x + count.width).toBeCloseTo(row.x + row.width, 0);
  });

  test('the Listen button plays the recorded pt-PT audio for the answer', async ({ page }) => {
    await page.goto(REVIEW_URL);
    await page.locator('#review-reveal').click();
    const button = page.locator('#review-pronounce');
    await expect(button).toContainText('Listen');
    const audio = page.waitForResponse((r) => r.url().includes('/audio/pt-PT/') && r.ok());
    await button.click();
    await audio;
  });
});
