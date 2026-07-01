//Lesson 1: Comparison Operators in JavaScript
//1. Equal to (==)   Checks if two values are equal after type conversion.

console.log(5 == 5); //true
console.log(10 = "10"); // true
console.log(10 == 20); //false

//2. Strict Equal (===) Checks both value and data type.
console.log(5 === 5); // true
console.log(5 === "5"); // false

//. Not Equal (!=)
console.log(5 != 10); // true
console.log(5 != "5"); // false

//4. Strict Not Equal (!==)
console.log(5 !== "5"); // true
console.log(5 !== 5); // false

//5. Greater Than (>)
console.log(10 > 5); // true
console.log(5 > 10); // false

//6. Less Than (<)
console.log(5 < 10); // true
console.log(10 < 5); // false

//7. Greater Than or Equal (>=)
console.log(10 >= 10); // true
console.log(15 >= 10); // true
console.log(5 >= 10); // false

//8. Less Than or Equal (<=)
console.log(5 <= 10); // true
console.log(10 <= 10); // true
console.log(15 <= 10); // false