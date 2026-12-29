import { test, expect } from './fixtures';

const REVIEW_URL = '/learn-languages/en-GB/pt-PT/review/';

test.describe('review session', () => {
  test.beforeEach(async ({ page }) => {
    // Start every run from a clean slate — SRS state is localStorage-only,
    // so a prior run's due-card state would otherwise leak between tests.
    await page.goto(REVIEW_URL);
    await page.evaluate(() => window.localStorage.clear());
    await page.reload();
  });

  test('a failed progress write shows the save-failed notice with a backup link (S9)', async ({
    page,
  }) => {
    await expect(page.locator('#save-failed')).toBeHidden();
    await page.evaluate(() => {
      Storage.prototype.setItem = () => {
        throw new DOMException('full', 'QuotaExceededError');
      };
    });
    await page.locator('#review-reveal').click();
    await page.locator('#review-grades button[data-quality="3"]').click();
    const notice = page.locator('#save-failed');
    await expect(notice).toBeVisible();
    await expect(notice).toHaveAttribute('role', 'alert');
    await expect(notice.getByRole('link')).toHaveAttribute('href', /progress\/#backup$/);
  });

  test('two tabs grading the same card both count (S10)', async ({ page, context }) => {
    const other = await context.newPage();
    await other.goto(REVIEW_URL);
    const grade = async (p: typeof page) => {
      await p.locator('#review-reveal').click();
      await p.locator('#review-grades button[data-quality="3"]').click();
    };
    // Both tabs loaded the same first card before either graded it.
    await grade(page);
    await grade(other);
    const reps = await page.evaluate(() => {
      const key = Object.keys(window.localStorage).find((k) => k.startsWith('srs:en-GB:pt-PT:'))!;
      return JSON.parse(window.localStorage.getItem(key)!).repetitions;
    });
    expect(reps).toBe(2);
  });

  test('SM-2 progress from before FSRS is migrated in place, with nothing lost (L22, S11)', async ({
    page,
  }) => {
    const sm2 = {
      interval: 38,
      easeFactor: 2.36,
      repetitions: 4,
      dueDate: '2099-01-01T00:00:00.000Z',
      lastReviewed: '2026-10-01T09:00:00.000Z',
    };
    const log = [
      { item: 'old-item', dir: 'forward', q: 3, d: '2026-09-01' },
      { item: 'old-item', dir: 'forward', q: 3, d: '2026-10-01' },
    ];
    await page.evaluate(
      ([card, entries]) => {
        window.localStorage.setItem('schema-version', '1');
        window.localStorage.setItem('srs:en-GB:pt-PT:forward:old-item', JSON.stringify(card));
        window.localStorage.setItem('grade-log:en-GB:pt-PT', JSON.stringify(entries));
      },
      [sm2, log] as const
    );
    await page.reload();
    await page.locator('#review-reveal').click();
    await page.locator('#review-grades button[data-quality="3"]').click();

    const stored = await page.evaluate(() => ({
      version: window.localStorage.getItem('schema-version'),
      card: JSON.parse(window.localStorage.getItem('srs:en-GB:pt-PT:forward:old-item')!),
      log: JSON.parse(window.localStorage.getItem('grade-log:en-GB:pt-PT')!),
    }));
    expect(stored.version).toBe('2');
    // Every SM-2 field is still there; FSRS fields were added beside them.
    expect(stored.card).toMatchObject(sm2);
    expect(stored.card.stability).toBe(38);
    expect(stored.card.difficulty).toBeGreaterThanOrEqual(1);
    // Both old reviews are kept, followed by the new one, logged under FSRS.
    expect(stored.log.slice(0, 2)).toEqual(log);
    expect(stored.log).toHaveLength(3);
    expect(stored.log[2].s).toBe('fsrs6');
  });

  test('network voices are opt-in and the choice persists (Q10)', async ({ page }) => {
    const box = page.locator('#review-tts-network');
    await page.locator('#review-reveal').click();
    await expect(box).not.toBeChecked();
    await box.check();
    await page.reload();
    await page.locator('#review-reveal').click();
    await expect(box).toBeChecked();
  });

  test('reveal shows the answer and grading persists SRS state', async ({ page }) => {
    const progress = page.locator('#review-progress');
    const front = page.locator('#review-front');
    const back = page.locator('#review-back');
    const reveal = page.locator('#review-reveal');
    const grades = page.locator('#review-grades');
    const easy = grades.locator('button[data-quality="4"]');

    // Extract the session size dynamically — it equals the total due items,
    // which grows as new content is added. Hardcoding would break on every
    // content PR.
    const progressText = await progress.textContent();
    const totalMatch = progressText?.match(/of (\d+)$/);
    const totalCount = Number(totalMatch?.[1]);

    await expect(progress).toHaveText(`1 of ${totalCount}`);
    await expect(front).not.toBeEmpty();
    await expect(back).toBeHidden();
    await expect(grades).toBeHidden();

    await reveal.click();

    await expect(back).toBeVisible();
    await expect(back).not.toBeEmpty();
    await expect(grades).toBeVisible();

    await easy.click();

    // A new word is counted once it has been recalled on its return visit (L23),
    // so the counter holds at 1 while the next card is shown; the total
    // (denominator) is the session size, not the remaining due count.
    await expect(progress).toHaveText(`1 of ${totalCount}`);

    // The scheduler state actually landed in localStorage, not just the UI.
    const savedKeys = await page.evaluate(() =>
      Object.keys(window.localStorage).filter((key) => key.startsWith('srs:en-GB:pt-PT:forward:'))
    );
    expect(savedKeys).toHaveLength(1);

    const savedState = await page.evaluate(
      (key) => JSON.parse(window.localStorage.getItem(key) ?? '{}'),
      savedKeys[0]
    );
    expect(savedState.repetitions).toBe(1);
    // FSRS (L22): a new word graded Easy starts 8 days out.
    expect(savedState.interval).toBe(8);
    expect(savedState.stability).toBeGreaterThan(0);

    // Reloading re-filters by due date — the graded card (due in 8 days)
    // should no longer appear in today's queue. This is the real proof
    // that SRS state persists across page loads, not just within one.
    //
    // The denominator drops by exactly 1 once the due pool is below the
    // session cap; while the pool is still at/above the cap, removing one
    // due card doesn't move the (capped) session size at all. Assert the
    // range rather than an exact value so this doesn't hardcode either the
    // content count or the cap constant.
    await page.reload();
    const newProgressText = await progress.textContent();
    const newTotal = Number(newProgressText?.match(/of (\d+)$/)?.[1]);
    expect(newTotal).toBeGreaterThanOrEqual(totalCount - 1);
    expect(newTotal).toBeLessThanOrEqual(totalCount);
    await expect(progress).toHaveText(`1 of ${newTotal}`);
  });

  test('a new word that comes back says why; a first showing says nothing (L23c)', async ({
    page,
  }) => {
    const why = page.locator('#review-repeat');
    const back = page.locator('#review-back');
    const grade = async (quality: number) => {
      await page.locator('#review-reveal').click();
      await page.locator(`#review-grades button[data-quality="${quality}"]`).click();
    };
    const first = await back.textContent();

    // The first card returns after three others; none of those first showings has the line.
    for (let i = 0; i < 4; i++) {
      await expect(why).toBeHidden();
      await grade(4);
    }

    await expect(back).toHaveText(first!);
    await expect(why).toHaveText('New word: back to check you remember it.');
  });

  test('a known word graded Again says why when it comes back (L23c)', async ({ page }) => {
    const why = page.locator('#review-repeat');
    const back = page.locator('#review-back');
    const grade = async (quality: number) => {
      await page.locator('#review-reveal').click();
      await page.locator(`#review-grades button[data-quality="${quality}"]`).click();
    };
    // Make the first card a known one that is due again.
    const first = await back.textContent();
    await grade(3);
    await page.evaluate(() => {
      const key = Object.keys(window.localStorage).find((k) => k.startsWith('srs:en-GB:pt-PT:'))!;
      const card = JSON.parse(window.localStorage.getItem(key)!);
      card.dueDate = '2000-01-01T00:00:00.000Z';
      window.localStorage.setItem(key, JSON.stringify(card));
    });
    await page.reload();

    await expect(back).toHaveText(first!);
    await expect(why).toBeHidden();
    await grade(1);
    await page.locator('#review-correction-continue').click();
    for (let i = 0; i < 3; i++) {
      await expect(why).toBeHidden();
      await grade(4);
    }

    await expect(back).toHaveText(first!);
    await expect(why).toHaveText('Back once more: you chose Again.');
  });

  test('states the Can-Do learning intention before the first card (L11)', async ({ page }) => {
    const intention = page.locator('#review-intention');
    await expect(intention).toBeVisible();
    await expect(intention.locator('li').first()).not.toBeEmpty();
    const [intentionBox, cardBox] = await Promise.all([
      intention.boundingBox(),
      page.locator('#review-card').boundingBox(),
    ]);
    expect(intentionBox!.y).toBeLessThan(cardBox!.y);
  });

  test('grading Again shows the example and translation before the next card (L10)', async ({
    page,
  }) => {
    const correction = page.locator('#review-correction');
    await page.locator('#review-reveal').click();
    await page.locator('#review-grades button[data-quality="1"]').click();

    await expect(correction).toBeVisible();
    await expect(page.locator('#review-correction-example')).not.toBeEmpty();
    await expect(page.locator('#review-correction-translation')).not.toBeEmpty();
    await expect(page.locator('#review-card')).toBeHidden();

    await page.locator('#review-correction-continue').click();
    await expect(correction).toBeHidden();
    await expect(page.locator('#review-card')).toBeVisible();
  });

  test('session-complete summary shows first-try accuracy and mastery delta', async ({ page }) => {
    const progress = page.locator('#review-progress');
    const reveal = page.locator('#review-reveal');
    const grades = page.locator('#review-grades');
    const summary = page.locator('#review-summary');
    const easy = grades.locator('button[data-quality="4"]');

    const progressText = await progress.textContent();
    const totalCount = Number(progressText?.match(/of (\d+)$/)?.[1]);

    // Grade every card "Easy" (first try, correct) until the session ends.
    for (let i = 0; i < totalCount * 2 && (await page.locator('#review-card').isVisible()); i++) {
      await reveal.click();
      await easy.click();
    }

    await expect(summary).toBeVisible();
    await expect(summary).toContainText(`${totalCount}/${totalCount} correct first try`);
    await expect(summary).toContainText('Mastery');
    // Session end must lead somewhere, not dead-end (user feedback).
    const next = page.locator('#review-next');
    await expect(next).toBeVisible();
    await expect(next.getByRole('link', { name: 'Lessons' })).toBeVisible();
    await expect(next.getByRole('link', { name: 'Progress' })).toBeVisible();
    await expect(page.locator('#review-practice-more')).toBeVisible();
  });

  test('type mode: switching mode shows a text input, and checks the typed answer', async ({
    page,
  }) => {
    const modeToggle = page.locator('#review-recall-mode-toggle');
    const typeForm = page.locator('#review-type-form');
    const typeInput = page.locator('#review-type-input');
    const typeFeedback = page.locator('#review-type-feedback');
    const back = page.locator('#review-back');
    const grades = page.locator('#review-grades');

    await expect(modeToggle).toHaveText('Tap to reveal');
    await modeToggle.click();
    await expect(modeToggle).toHaveText('Type the answer');
    await expect(typeForm).toBeVisible();

    await typeInput.fill('definitely-wrong-answer');
    await typeForm.locator('button[type="submit"]').click();

    await expect(typeFeedback).toContainText('Not quite');
    await expect(back).toBeVisible();
    await expect(grades).toBeVisible();

    // The typed-vs-correct check is a hint, not an auto-grade — self-grading
    // still works normally after a wrong typed answer (issue #45).
    await grades.locator('button[data-quality="4"]').click();
    await expect(page.locator('#review-progress')).toHaveText(/^1 of /);

    // Mode persists across reload.
    await page.reload();
    await expect(modeToggle).toHaveText('Type the answer');
  });

  test('type mode: a typed miss highlights the difference and pre-selects Again (L26)', async ({
    page,
  }) => {
    await page.locator('#review-recall-mode-toggle').click();
    await page.locator('#review-type-input').fill('12345');
    await page.locator('#review-type-form button[type="submit"]').click();

    await expect(page.locator('#review-back mark.review-card__diff').first()).toBeVisible();
    const grades = page.locator('#review-grades');
    await expect(grades.locator('button[data-suggested]')).toHaveCount(1);
    await expect(grades.locator('button[data-quality="1"]')).toHaveAttribute('data-suggested', '');

    // Still the learner's call: a different grade button is clickable.
    await expect(grades.locator('button[data-quality="3"]')).toBeEnabled();
  });

  test('picture mode shows only the image when a card has one', async ({ page }) => {
    const modeToggle = page.locator('#review-recall-mode-toggle');
    const image = page.locator('#review-image');
    const front = page.locator('#review-front');
    const reveal = page.locator('#review-reveal');
    const input = page.locator('#review-type-input');
    const grades = page.locator('#review-grades');

    await expect(modeToggle).toHaveText('Tap to reveal');
    await modeToggle.click();
    await expect(modeToggle).toHaveText('Type the answer');
    await modeToggle.click();
    await expect(modeToggle).toHaveText('Picture prompt');

    let imageSeen = false;
    for (let i = 0; i < 12; i++) {
      if (await image.isVisible()) {
        imageSeen = true;
        break;
      }
      await expect(grades.locator('button[data-quality="4"]')).toBeVisible();
      await grades.locator('button[data-quality="4"]').click();
    }

    expect(imageSeen).toBe(true);
    await expect(image).toBeVisible();
    await expect(front).toBeHidden();
    await expect(reveal).toBeHidden();
    await expect(input).toBeVisible();

    await page.reload();
    await expect(modeToggle).toHaveText('Picture prompt');
    await expect(page.locator('#review-card')).toBeVisible();
  });

  test('reflection prompt appears at session end, persists across reload, skip saves nothing', async ({
    page,
  }) => {
    const reveal = page.locator('#review-reveal');
    const grades = page.locator('#review-grades');
    const summary = page.locator('#review-summary');
    const reflection = page.locator('#review-reflection');
    const thanks = page.locator('#review-reflection-thanks');
    const easy = grades.locator('button[data-quality="4"]');

    const progress = page.locator('#review-progress');
    const progressText = await progress.textContent();
    const totalCount = Number(progressText?.match(/of (\d+)$/)?.[1]);

    for (let i = 0; i < totalCount * 2 && (await page.locator('#review-card').isVisible()); i++) {
      await reveal.click();
      await easy.click();
    }

    await expect(summary).toBeVisible();
    await expect(reflection).toBeVisible();

    await reflection.locator('button[data-response="had-to-think"]').click();

    await expect(reflection).toBeHidden();
    await expect(thanks).toContainText('took some thought');

    const stored = await page.evaluate(() => {
      const today = new Date().toISOString().slice(0, 10);
      return window.localStorage.getItem(`reflection:en-GB:pt-PT:${today}`);
    });
    expect(stored).toBe('had-to-think');
  });

  test('a failed card reappears later in the same session', async ({ page }) => {
    const progress = page.locator('#review-progress');
    const reveal = page.locator('#review-reveal');
    const grades = page.locator('#review-grades');
    const again = grades.locator('button[data-quality="1"]');

    const progressText = await progress.textContent();
    const totalCount = Number(progressText?.match(/of (\d+)$/)?.[1]);

    await reveal.click();
    await again.click();

    // The failed card is spliced back into the queue instead of dropped, so
    // the session's total (denominator) doesn't shrink...
    await expect(progress).toHaveText(`1 of ${totalCount}`);

    // ...and the state is still persisted as a real failure (due tomorrow).
    const savedKeys = await page.evaluate(() =>
      Object.keys(window.localStorage).filter((key) => key.startsWith('srs:en-GB:pt-PT:forward:'))
    );
    expect(savedKeys).toHaveLength(1);
    const savedState = await page.evaluate(
      (key) => JSON.parse(window.localStorage.getItem(key) ?? '{}'),
      savedKeys[0]
    );
    expect(savedState.repetitions).toBe(0);
    expect(savedState.interval).toBe(1);
  });

  test('a new card graded Again returns until graded Good (L23)', async ({ page }) => {
    const front = page.locator('#review-front');
    const grade = async (q: number) => {
      await page.locator('#review-reveal').click();
      await page.locator(`#review-grades button[data-quality="${q}"]`).click();
      const cont = page.locator('#review-correction-continue');
      if (await cont.isVisible()) await cont.click();
    };

    const target = await front.textContent();
    await grade(1);
    // Fail it again on its first return: a one-retry cap would drop it now.
    let returns = 0;
    for (let n = 0; n < 30 && returns < 2; n++) {
      if ((await front.textContent()) === target) {
        returns += 1;
        if (returns === 1) await grade(1);
        else break;
      } else {
        await grade(3);
      }
    }
    expect(returns).toBe(2);
    await grade(3);
    // Session continues without the card coming back again.
    for (let n = 0; n < 30 && (await page.locator('#review-card').isVisible()); n++) {
      expect(await front.textContent()).not.toBe(target);
      await grade(3);
    }
    await expect(page.locator('#review-summary')).toBeVisible();
  });
});
