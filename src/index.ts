import { merge } from './merge';

const collection_1 = [0, 3, 5, 10];
const collection_2 = [1, 2, 6, 8];
const collection_3 = [9, 7, 4, 0];

const merged = merge(collection_1, collection_2, collection_3);

console.log('collection_1 (asc): ', collection_1);
console.log('collection_2 (asc): ', collection_2);
console.log('collection_3 (desc):', collection_3);
console.log('merged (asc):       ', merged);
