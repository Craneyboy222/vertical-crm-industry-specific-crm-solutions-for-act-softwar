export const deepClone = <T>(obj: T): T => JSON.parse(JSON.stringify(obj));
export const mergeObjects = (obj1: any, obj2: any) => ({ ...obj1, ...obj2 });