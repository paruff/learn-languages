import { test, expect } from './fixtures';

// Spec U4: the four grade buttons never leave an orphan on a second row.
for (const width of [320, 375, 1280]) {
  test(`grade buttons are even at ${width}px wide (U4)`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/learn-languages/en-GB/pt-PT/review/');
    await page.evaluate(() => window.localStorage.clear());
    await page.reload();
    await page.locator('#review-reveal').click();
    const boxes = await page.locator('#review-grades button').evaluateAll((els) =>
      els.map((el) => {
        const r = el.getBoundingClientRect();
        return { y: Math.round(r.top), w: Math.round(r.width) };
      })
    );
    expect(boxes).toHaveLength(4);
    const rows = new Set(boxes.map((b) => b.y)).size;
    // one row, or exactly 2x2: never 3+1
    expect(rows === 1 || rows === 2).toBe(true);
    if (rows === 2) expect(boxes.filter((b) => b.y === boxes[0].y)).toHaveLength(2);
    expect(
      Math.max(...boxes.map((b) => b.w)) - Math.min(...boxes.map((b) => b.w))
    ).toBeLessThanOrEqual(1);
  });
}

// #332: lesson progress ran past the card edge on phones.
for (const width of [320, 360, 390]) {
  test(`lesson cards stay inside the screen at ${width}px wide`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/learn-languages/en-GB/pt-PT/lessons/');
    await expect(page.locator('.lesson-index__progress-label').first()).toBeVisible();
    // Open every level: its lessons are laid out only when shown.
    await page
      .locator('.lesson-index__level')
      .evaluateAll((els) => els.forEach((el) => el.setAttribute('open', '')));

    const spilling = await page.locator('.lesson-index__item').evaluateAll((cards) =>
      cards.flatMap((card) => {
        const edge = card.getBoundingClientRect().right;
        return [...card.children]
          .filter((el) => el.getBoundingClientRect().right > edge)
          .map((el) => `${card.textContent?.trim().slice(0, 40)}: ${el.className}`);
      })
    );
    expect(spilling).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  });
}

// #335: the bar and its fill were 0px wide, so only the count showed.
test('a lesson card shows its progress bar, filled by the share mastered', async ({ page }) => {
  await page.goto('/learn-languages/en-GB/pt-PT/lessons/');
  const card = page.locator('.lesson-index__progress').first();
  const total = await card.evaluate((el) => {
    const { nodeItemIds } = JSON.parse(
      document.getElementById('lesson-progress-data')!.textContent!
    );
    const ids: string[] = nodeItemIds[(el as HTMLElement).dataset.nodeId!];
    window.localStorage.setItem(
      `srs:en-GB:pt-PT:forward:${ids[0]}`,
      JSON.stringify({ interval: 30, easeFactor: 2.5, repetitions: 3, dueDate: '2999-01-01' })
    );
    return ids.length;
  });
  await page.reload();
  await expect(card).toContainText(`1/${total}`);

  const size = (selector: string) =>
    card.locator(selector).evaluate((el) => {
      const { width, height } = el.getBoundingClientRect();
      return { width, height };
    });
  // Inside the outline (#337): the space the fill can take.
  const bar = await card
    .locator('.progress-bar')
    .evaluate((el) => ({ width: el.clientWidth, height: el.clientHeight }));
  const fill = await size('.progress-bar__fill');
  expect.soft(bar.width).toBeGreaterThan(0);
  expect.soft(fill.height).toBe(bar.height);
  expect(fill.width).toBeGreaterThan(0);
  expect(Math.abs(fill.width - bar.width / total)).toBeLessThan(1);
});

// #337: an empty bar nearly matched the card behind it, so it needs an outline.
for (const colorScheme of ['light', 'dark'] as const) {
  for (const path of ['lessons', 'progress']) {
    test(`an empty progress bar is outlined on ${path} in ${colorScheme} mode`, async ({
      page,
    }) => {
      await page.emulateMedia({ colorScheme });
      await page.goto(`/learn-languages/en-GB/pt-PT/${path}/`);
      const bar = page.locator('.progress-bar').first();
      await expect(bar).toBeVisible();
      await expect(bar).toHaveCSS('border-top-width', '1px');
      await expect(bar).toHaveCSS('border-top-style', 'solid');
      await expect(bar).toHaveCSS(
        'border-top-color',
        colorScheme === 'light' ? 'rgb(229, 231, 235)' : 'rgb(55, 65, 81)' // --color-border
      );
    });
  }
}
