//console.log("js linked succ")

//******** */ String Manipulation Functions ***********

// Reverse a String
function reverseString(str) {
return str.split("").reverse().join("");
}

// Count Characters
function countCharacters(str) {
return str.length;
}

// Capitalize Words
function capitalizeWords(sentence) {
return sentence
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

//************************* */ Array Functions***********************

// Find Maximum Value
function findMax(arr) {
  return Math.max(...arr);
}

// Find Minimum Value
function findMin(arr) {
  return Math.min(...arr);
}

// Sum of Array (using for loop)
function sumArray(arr) {
  let total = 0;
  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
  }
  return total;
}

// Filter Array based on a condition
function filterArray(arr, condition) {
  return arr.filter(condition);
}

//************************** */ Mathematical Functions***************************

// Factorial
function factorial(n) {
  if (n === 0) return 1;
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}

// Prime Number Check
function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}
﻿
moemenmediouni
moemenmediouni
