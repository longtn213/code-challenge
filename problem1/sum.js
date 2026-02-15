/**
 * Validate input
 * @param {number} n
 */
function validateInput(n) {
    if (!Number.isInteger(n) || n < 0) {
        throw new Error("Input must be a non-negative integer");
    }
}

/**
 * Implementation A — Iterative (Loop)
 * Time: O(n)
 * Space: O(1)
 */
var sum_to_n_a = function(n) {
    validateInput(n);
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += i;
    }
    return sum;
};

/**
 * Implementation B — Gauss Formula
 * Time: O(1)
 * Space: O(1)
 */
var sum_to_n_b = function(n) {
    validateInput(n);
    return n * (n + 1) / 2;
};

/**
 * Implementation C — Recursion
 * Time: O(n)
 * Space: O(n) (call stack)
 */
var sum_to_n_c = function(n) {
    validateInput(n);

    if (n <= 1) return n;
    return n + sum_to_n_c(n - 1);
};


/**
 * Implementation D — Functional (Array +reduce)
 * Time: O(n)
 * Space: O(n)
 */

var sum_to_n_d = function(n) {
    validateInput(n);
    return Array.from({ length: n }, (_, i) => i + 1)
        .reduce((acc, curr) => acc + curr, 0);
};

const testValues = [0, 1, 5, 10];
testValues.forEach((n) => {
    console.log(`n = ${n}`);
    console.log("A:", sum_to_n_a(n));
    console.log("B:", sum_to_n_b(n));
    console.log("C:", sum_to_n_c(n));
    console.log("D:", sum_to_n_d(n));
    console.log("--------------");
});

const testExceptionValuesCase = [-10];
testExceptionValuesCase.forEach((n) => {
    console.log(`n = ${n}`);
    console.log("A:", sum_to_n_a(n));
    console.log("B:", sum_to_n_b(n));
    console.log("C:", sum_to_n_c(n));
    console.log("D:", sum_to_n_d(n));
    console.log("--------------");
});

// cd problem1 && node sum.js
// n = 0
// A: 0
// B: 0
// C: 0
// D: 0
// --------------
//     n = 1
// A: 1
// B: 1
// C: 1
// D: 1
// --------------
//     n = 5
// A: 15
// B: 15
// C: 15
// D: 15
// --------------
//     n = 10
// A: 55
// B: 55
// C: 55
// D: 55
// --------------
//     n = -10
// D:\code-challenge\problem1\sum.js:7
// throw new Error("Input must be a non-negative integer");
// ^
//
// Error: Input must be a non-negative integer
// at validateInput (D:\code-challenge\problem1\sum.js:7:15)
// at sum_to_n_a (D:\code-challenge\problem1\sum.js:17:5)
// at D:\code-challenge\problem1\sum.js:99:23
// at Array.forEach (<anonymous>)
//     at Object.<anonymous> (D:\code-challenge\problem1\sum.js:97:25)
//         at Module._compile (node:internal/modules/cjs/loader:1730:14)
//         at Object..js (node:internal/modules/cjs/loader:1895:10)
//         at Module.load (node:internal/modules/cjs/loader:1465:32)
//         at Function._load (node:internal/modules/cjs/loader:1282:12)
//         at TracingChannel.traceSync (node:diagnostics_channel:322:14)
//
//         Node.js v22.15.0