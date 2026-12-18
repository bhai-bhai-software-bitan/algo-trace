import { test, expect } from '@playwright/test';
import { LEVELS } from '../../src/data/curriculum';
import { PROBLEMS } from '../../src/data/problems';

test('all public routes resolve', async ({ request }) => {
  for (const path of ['/', '/guide/', ...PROBLEMS.map((problem) => `/problems/${problem.slug}/`), ...LEVELS.flatMap((level) => [`/levels/${level.id}/`, `/levels/${level.id}/boss/`])]) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
  }
});
