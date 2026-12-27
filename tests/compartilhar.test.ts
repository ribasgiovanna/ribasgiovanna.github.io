import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { stories } from '../src/lib/project-stories';

describe('cartões de compartilhamento', () => {
  it.each(['inicio', ...Object.keys(stories)].flatMap((n) => [`${n}-pt`, `${n}-en`]))('%s existe e é JPEG', (n) => {
    const f = `public/images/compartilhar/${n}.jpg`;
    expect(existsSync(f), f).toBe(true);
    expect(readFileSync(f).subarray(0, 2).toString('hex')).toBe('ffd8');
  });
});
