//Reverse a String: Write a function that reverses a given string.
function reverseString(str1){
    let reversedS ="";
    for (let i=str1.length-1; i>=0; i--){
        reversedS += str1[i]; 
    }
return reversedS;
}
//Count Characters: Create a function that counts the number of characters in a string.

function countcharacters(str2){
    return str2.length;

}
//Count Characters:  methode 2
function countcharecters(str2){
 let count=0;
 
 while (str2[count] !== undefined){
    count++;
 }

return count;
}
//Count Characters:  methode 3
function countcharacters(str2){
    let i=0;
    for (; str2[i]!== undefined ; i++) {}
    return i;
}

//Capitalize Words: Implement a function that capitalizes the first letter of each word in a sentence.
function capital(sentence) {
    let result="";
result += sentence[0].toUpperCase();
for (let i=1; i<sentence.length; i++){
    if (sentence[i-1] === " "){
result += sentence[i].toUpperCase();}
else result+= sentence[i];
}
return result;
}


//Array Functions:

// Find Maximum and Minimum: Write functions to find the maximum and minimum values in an array of numbers.

function findMaxMin (arr){
let max=arr[0];
let min=arr[0];
for (let i=1; i<arr.length; i++) {
if (max<arr[i]) { max=arr[i]; }
else if (min>arr[i]) { min=arr[i]; }
}
return {max, min};
}
         // min max function 2eme methode
function findMaxMin(arr) {
  return {
    max: Math.max(...arr),
    min: Math.min(...arr)
  };
}



//Sum of Array: Create a function that calculates the sum of all elements in an array.

function somme (arr){
let sum=0;
 
for (let i=0; i<arr.length; i++)
sum+=arr[i];
return sum;
}

// Filter Array: Implement a function that filters out elements from an array based on a given condition.
function filterArr(arr){
    arr= arr.filter((value) => typeof value === "number");
    return arr;
}


//Mathematical Functions:

//Factorial: Write a function to calculate the factorial of a given number.
function factorial(n){
let fact=1; 
for (let i=0; i<n ; i++)
fact=fact*(n-i);
return fact;

}
// chat methode 
function factorial(n) {
  let fact = 1;

  for (let i = n; i > 0; i--) {
    fact *= i;
  }

  return fact;
}

//Fibonacci Sequence: Implement a function to generate the Fibonacci sequence up to a given number of terms. (search on the net )

function fibonacci(n){
    if (n === 0) return 0;
    if (n === 1) return 1;

    let a = 0;
    let b = 1;
    let c;

    for (let i = 2; i <= n; i++){
        c = a + b;
        a = b;
        b = c;
    }

    return b;
}


