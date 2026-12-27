import { merge } from '../src/merge';

describe('merge', () => {
  it('merges two ascending arrays and one descending array into ascending order', () => {
    const collection_1 = [1, 3, 5];
    const collection_2 = [2, 4, 6];
    const collection_3 = [9, 7, 0];

    expect(merge(collection_1, collection_2, collection_3)).toEqual([
      0, 1, 2, 3, 4, 5, 6, 7, 9,
    ]);
  });

  it('returns an empty array when all collections are empty', () => {
    expect(merge([], [], [])).toEqual([]);
  });

  it('handles when one or two collections are empty', () => {
    expect(merge([1, 2, 3], [], [])).toEqual([1, 2, 3]);
    expect(merge([], [0, 4, 8], [])).toEqual([0, 4, 8]);
    expect(merge([], [], [10, 5, 0])).toEqual([0, 5, 10]);
    expect(merge([1, 5], [], [4, 2])).toEqual([1, 2, 4, 5]);
  });

  it('handles duplicate values across all collections including zeros', () => {
    const collection_1 = [0, 2, 2, 5];
    const collection_2 = [0, 2, 3, 5];
    const collection_3 = [5, 3, 2, 0];

    expect(merge(collection_1, collection_2, collection_3)).toEqual([
      0, 0, 0, 2, 2, 2, 2, 3, 3, 5, 5, 5,
    ]);
  });

  it('handles collections with different lengths', () => {
    const collection_1 = [0, 100];
    const collection_2 = [1, 2, 3, 4, 5, 6];
    const collection_3 = [50];

    expect(merge(collection_1, collection_2, collection_3)).toEqual([
      0, 1, 2, 3, 4, 5, 6, 50, 100,
    ]);
  });

  it('handles single-element collections', () => {
    expect(merge([3], [1], [2])).toEqual([1, 2, 3]);
  });

  it('handles negative integers as well as zero and positive integers', () => {
    const collection_1 = [-10, -2, 0, 4];
    const collection_2 = [-5, 1, 3];
    const collection_3 = [6, 0, -3, -8];

    expect(merge(collection_1, collection_2, collection_3)).toEqual([
      -10, -8, -5, -3, -2, 0, 0, 1, 3, 4, 6,
    ]);
  });

  it('does not mutate the input arrays', () => {
    const collection_1 = [1, 4, 7];
    const collection_2 = [2, 5, 8];
    const collection_3 = [9, 6, 3];

    const result = merge(collection_1, collection_2, collection_3);

    expect(result).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    expect(collection_1).toEqual([1, 4, 7]);
    expect(collection_2).toEqual([2, 5, 8]);
    expect(collection_3).toEqual([9, 6, 3]);
  });

  it('handles large arrays in ascending order', () => {
    const size = 1000;
    const collection_1: number[] = [];
    const collection_2: number[] = [];
    const collection_3: number[] = [];
    const expected: number[] = [];

    for (let i = 0; i < size; i++) {
      collection_1.push(i * 3);
      collection_2.push(i * 3 + 1);
      collection_3.push((size - 1 - i) * 3 + 2);
      expected.push(i * 3, i * 3 + 1, i * 3 + 2);
    }

    expect(merge(collection_1, collection_2, collection_3)).toEqual(expected);
  });
});
