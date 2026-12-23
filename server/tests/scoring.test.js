import { describe, expect, test } from 'vitest';
import { scoreDecision } from '../src/services/scoring.js';

const criteria = [
  { id: 'a', name: 'Criterion A', weight: 2 },
  { id: 'b', name: 'Criterion B', weight: 1 }
];

describe('scoreDecision', () => {
  test('normal ranking', () => {
    const options = [
      { id: 'x', name: 'Option X', scores: { a: 10, b: 5 } }, // total 8.33
      { id: 'y', name: 'Option Y', scores: { a: 5, b: 10 } }  // total 6.67
    ];
    const result = scoreDecision(criteria, options);
    expect(result).toHaveLength(2);
    expect(result[0].name).toBe('Option X');
    expect(result[0].rank).toBe(1);
    expect(result[1].name).toBe('Option Y');
    expect(result[1].rank).toBe(2);
  });

  test('tied options sharing a rank', () => {
    const options = [
      { id: 'x', name: 'Option X', scores: { a: 10, b: 10 } }, // total 10
      { id: 'y', name: 'Option Y', scores: { a: 10, b: 10 } }, // total 10 (tie)
      { id: 'z', name: 'Option Z', scores: { a: 0, b: 10 } }  // total 5
    ];
    const result = scoreDecision(criteria, options);
    expect(result).toHaveLength(3);
    expect(result[0].name).toBe('Option X');
    expect(result[0].rank).toBe(1);
    expect(result[1].name).toBe('Option Y');
    expect(result[1].rank).toBe(1); // X and Y share rank 1
    expect(result[2].name).toBe('Option Z');
    expect(result[2].rank).toBe(3); // Z gets the next rank after the tie
  });

  test('missing score throws an error', () => {
    const options = [
      { id: 'x', name: 'Option X', scores: { b: 5 } } // missing score for criterion 'a'
    ];
    expect(() => scoreDecision([{ id: 'a', name: 'Criterion A', weight: 1 }], options)).toThrowError(
      /missing a score for/
    );
  });

  test('zero total weight throws an error', () => {
    const options = [
      { id: 'x', name: 'Option X', scores: { a: 10 } }
    ];
    expect(() => scoreDecision([{ id: 'a', name: 'Criterion A', weight: 0 }], options)).toThrowError(
      /Total weight must be greater than 0/
    );
  });

  test('weight change flips the winner', () => {
    const options = [
      { id: 'x', name: 'Option X', scores: { a: 10, b: 0 } }, // total 6.67 initially
      { id: 'y', name: 'Option Y', scores: { a: 0, b: 10 } }  // total 3.33 initially
    ];
    // Initial weights favor criterion A: X should win.
    let result = scoreDecision(criteria, options);
    expect(result[0].name).toBe('Option X');
    expect(result[0].rank).toBe(1);

    // Change weights to favor criterion B: Y should win.
    const flippedCriteria = [
      { id: 'a', name: 'Criterion A', weight: 1 },
      { id: 'b', name: 'Criterion B', weight: 2 }
    ];
    result = scoreDecision(flippedCriteria, options);
    expect(result[0].name).toBe('Option Y');
    expect(result[0].rank).toBe(1);
  });
});
