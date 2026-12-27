# Merge Sorted Collections (TypeScript)

TypeScript implementation of the `merge` function without using any built-in `sort` function, complete with Jest unit tests.

## Problem Statement

Implement:

```ts
merge(collection_1: number[], collection_2: number[], collection_3: number[]): number[]
```

Given:
- `collection_1` and `collection_2` are already sorted ascending (`min(0)` to `max`)
- `collection_3` is already sorted descending (`max` to `min(0)`)

Return a single array sorted in ascending order **without using any sort function**.

## Approach

This solution uses a **three-pointer merge**:
- Pointer `i` scans `collection_1` from start to end (`0` -> `length - 1`)
- Pointer `j` scans `collection_2` from start to end (`0` -> `length - 1`)
- Pointer `k` scans `collection_3` from end to start (`length - 1` -> `0`), reading it in ascending order without reversing or mutating it

At each step, the smallest current element among the three pointers is appended to `result` and its pointer advances.

- **Time complexity:** `O(n1 + n2 + n3)`
- **Space complexity:** `O(n1 + n2 + n3)`
- No `sort()` or `reverse()` calls, and input arrays are never mutated.

## Project Structure

```text
.
├── src/
│   ├── merge.ts       # Core merge implementation
│   └── index.ts       # Example runnable entrypoint
├── tests/
│   └── merge.test.ts  # Jest unit tests
├── jest.config.js
├── package.json
└── tsconfig.json
```

## Prerequisites

- [Node.js](https://nodejs.org/) v18+ (tested on v20)
- npm v9+

## Setup Dependencies

```bash
npm install
```

## Execute Code

Compile TypeScript and run the example script (`src/index.ts`):

```bash
npm start
```

Or build and run separately:

```bash
npm run build
node dist/index.js
```

## Run Unit Tests

```bash
npm test
```

To run with a coverage report:

```bash
npm run test:coverage
```
