// function manageCounter() {
//     let count = 0;

//     function increment() {
//         count++;
//         console.log(count);
//     }
//     function decrement() {
//         count--;
//         console.log(count);
//     }
//     return {increment, decrement};
// }

// let counter = manageCounter();
// counter.increment(); 
// counter.increment();
// counter.decrement();

// currying 

// function a(x){
//     return function b(y){
//         return function c(z){
//             return x + y + z;
//         }
//     }
// }
// console.log(a(1)(2)(3)); 

// memoization

// function memoize(fn) {
//     const cache = {};
//     return function(x,y) {
//         const key = `${x},${y}`;
//         if(key in cache) {
//             console.log('Fetching from cache');
//             return cache[key];
//         }
//         const result = fn(x,y);
//         cache[key] = result;
//         return result;
//     }
// }
// const add = memoize(function(x,y) {
//     return x + y;
// });
// console.log(add(1,2)); 
// console.log(add(1,2));
// console.log(add(2,3));
// console.log(add(2,3));

// memoization of factorial

// function memoizeFactorial(fn) {
//     const cache = {};
//     return function(n) {
//         if(n in cache) {
//             console.log('Fetching from cache');
//             return cache[n];
//         }
//         const result = fn(n);
//         cache[n] = result;
//         return result;
//     }
// }

// const factorial = memoizeFactorial(function(n) {
//     if(n === 0 || n === 1) {
//         return 1;
//     }
//     return n * factorial(n - 1);
// });

// console.log(factorial(5)); 
// console.log(factorial(6)); 

// memoization of fibonacci

// function memoizeFibonacci(fn) {
//     const cache = {};
//     return function(n) {
//         if(n in cache) {
//             console.log('Fetching from cache');
//             return cache[n];
//         }
//         const result = fn(n);
//         cache[n] = result;
//         return result;
//     }
// }

// const fib = memoizeFibonacci(function(n) {
//     if(n === 0 || n === 1) {
//         return n;
//     }
//     return fib(n - 1) + fib(n - 2);
// });

// console.log(fib(3)); 

let a ={name: "Alice"};
console.log(a.__proto__);