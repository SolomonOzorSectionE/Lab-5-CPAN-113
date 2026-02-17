// app.js
import multiply, { add, subtract, addAndLogUpper } from './mathModule.js';
import { toUpperCase, toLowerCase } from './stringModule.js';
import { findMax, reverseArray } from './arrayModule.js';


console.log('Add:', add(5, 3));
console.log('Subtract:', subtract(6, 7));
console.log('Multiply:', multiply(4, 5)); // Test the default export

console.log('Uppercase:', toUpperCase('hello'));
console.log('Lowercase:', toLowerCase('HELLO'));

console.log('Max:', findMax([1, 2, 3, 4, 5])); //Test findMax
console.log('Reversed:', reverseArray([1, 2, 3])); //Test reverseArray

addAndLogUpper(10, 20);  // Test the new function



const numbers = [1, 2, 3, 4, 5];
const maxNumber = findMax(numbers);
const multipliedResult = multiply(maxNumber, 3);
const upperResult = toUpperCase(multipliedResult.toString());

console.log('Final Challenge Result:', upperResult);