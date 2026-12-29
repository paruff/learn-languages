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

  test('names one next lesson, the same as Home and Lessons (J1, #353)', async ({ page }) => {
    // Runs after the fixture's seed, so exactly one lesson counts as studied.
    await page.addInitScript(() =>
      window.localStorage.setItem('studied:en-GB:pt-PT', JSON.stringify(['A1-GREET-001']))
    );

    const card = async (url: string) => {
      await page.goto(url);
      const next = page.locator('[data-continue]');
      await expect(next).toHaveCount(1);
      return {
        canDo: (await next.locator('[data-next]').textContent())!.trim(),
        href: await next.locator('[data-btn]').getAttribute('href'),
      };
    };
    const home = await card('/learn-languages/');
    const lessons = await card('/learn-languages/en-GB/pt-PT/lessons/');
    const progress = await card(PROGRESS_URL);
    expect(home.href).toMatch(/\/lessons\/A1-INTRO-001\/$/);
    expect(lessons).toEqual(home);
    expect(progress).toEqual(home);

    // Outside the Can-Do checklist (which lists them all), Progress names no other lesson.
    const named = await page.evaluate(() => {
      const data = JSON.parse(document.getElementById('progress-data')!.textContent!);
      const main = document.querySelector('main')!.cloneNode(true) as HTMLElement;
      main.querySelectorAll('#progress-cando, script').forEach((el) => el.remove());
      const canDos = (data.trackedItems as { canDo: string }[]).map((i) => i.canDo);
      return [...new Set(canDos)].filter((canDo) => main.textContent!.includes(canDo));
    });
    expect(named).toEqual([home.canDo]);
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
