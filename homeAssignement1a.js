// 1. Declaration
var a = 10;
let b = 20;
const c = 30;
 
console.log(a, b, c);

// 2. Re-declaration
var x = 10;
var x = 20; // Allowed
 
console.log(x);

// 3. Re-assignment
let age = 25;
age = 30; // Allowed
 
console.log(age);

// 4. Block Scope
//{
//var p = 1;
//let q = 2;
//const r = 3;
//}
 
//console.log(p,q,r); // not Works

//4a. Using it inside the bracket.
{
var p = 1;
let q = 2;
const r = 3;
console.log(q,r);
}
console.log(p);

//5.Hoisting
console.log(testVar); // undefined
var testVar = 10;

// console.log(testLet); // ReferenceError
let testLet = 20;

//5a.Hoisting
var testVar = 88;
console.log(testVar);

//5b.trail and error
console.log("Using var:");
var testVar1 = 10;
console.log(testVar1); 


console.log("Value after declaration:", testVar1);


