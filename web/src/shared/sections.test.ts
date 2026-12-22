/**
 * @author eLeet Coderz (Team 3)
 * @description The section label above a page title matches the sidebar entry the page belongs to.
 * @traces SE-NFR-05
 */
import { describe, expect, it } from 'vitest';
import { NAV, sectionFor } from './sections';

describe('sectionFor', () => {
  it('finds a page, a page below it, and a single task under Tasks', () => {
    expect(sectionFor('/costs')?.label).toBe('Cost');
    expect(sectionFor('/projects/42')?.label).toBe('Projects');
    expect(sectionFor('/tasks/42')?.label).toBe('Tasks');
    expect(sectionFor('/settings')?.index).toBe('10');
  });
  it('ignores addresses that only start with the same letters, and unknown ones', () => {
    expect(sectionFor('/costsheet')).toBeUndefined();
    expect(sectionFor('/nowhere')).toBeUndefined();
  });
  it('numbers the sidebar in order', () => {
    expect(NAV.map((s) => Number(s.index))).toEqual(NAV.map((_, i) => i + 1));
  });
});
