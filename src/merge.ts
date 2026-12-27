/**
 * Merges three sorted integer arrays into a single ascending sorted array
 * without using any built-in sort function.
 *
 * - collection_1: already sorted ascending (min -> max)
 * - collection_2: already sorted ascending (min -> max)
 * - collection_3: already sorted descending (max -> min)
 *
 * Time Complexity:  O(n1 + n2 + n3)
 * Space Complexity: O(n1 + n2 + n3)
 */
export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[] {
  const result: number[] = [];

  let i = 0; // Left-to-right pointer for collection_1 (ascending)
  let j = 0; // Left-to-right pointer for collection_2 (ascending)
  let k = collection_3.length - 1; // Right-to-left pointer for collection_3 (descending)

  while (i < collection_1.length || j < collection_2.length || k >= 0) {
    const val1 = i < collection_1.length ? collection_1[i] : Infinity;
    const val2 = j < collection_2.length ? collection_2[j] : Infinity;
    const val3 = k >= 0 ? collection_3[k] : Infinity;

    if (val1 <= val2 && val1 <= val3) {
      result.push(val1);
      i++;
    } else if (val2 <= val1 && val2 <= val3) {
      result.push(val2);
      j++;
    } else {
      result.push(val3);
      k--;
    }
  }

  return result;
}
