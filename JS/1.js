
function deepEqual(objA, objB) {
    if (objA === objB) return true;

    if (!objA || !objB || typeof objA !== "object" || typeof objB !== "object") {
        return false;
    }

    const keys = Object.keys(objA);

    if (keys.length !== Object.keys(objB).length) return false;

    return keys.every(key =>
        key in objB && deepEqual(objA[key], objB[key])
    );
}

console.log(deepEqual({ a: 1, b: { c: 2 } }, { a: 1, b: { c: 2 } })); // true
console.log(deepEqual({ a: 1, b: { c: 2 } }, { a: 1, b: { c: 3 } })); // false
console.log(deepEqual({ a: 1 }, { a: 1, b: 2 })); // false
