export const removeDuplicates = (arr: any[]) => Array.from(new Set(arr));
export const flattenArray = (arr: any[][]) => arr.reduce((acc, val) => acc.concat(val), []);