// Question 1:
// Variable Declarations and Initialization
// Create three variables: productName (string with value "Laptop"), price (number with value 999.99), and inStock (boolean with value true). Console.log all three variables in a single statement.
var productName = "Laptop";
var productPrice = 999.99;
var inStock = true;
console.log(productName,productPrice,inStock);

// Question 2:
// Mathematical Operations
// Calculate and display:

// The remainder when 27 is divided by 4
// The square of 12 (using exponentiation operator **)
// The result of incrementing 8 by 1 using the ++ operator
// The result of decrementing 15 by 2 using the -= operator
var num = 27%4;
var multiply=12**2;
var increNum=8;
increNum++;
var decreNum=15;
decreNum-=2;
console.log(num,multiply,increNum,decreNum);

// Question 3:
// String Concatenation and Case Conversion
// Create two string variables: firstName = "alex" and lastName = "SMITH". Concatenate them with a space, then convert the result to proper case (first letter uppercase, rest lowercase). Also find the total length of the full name.
var firstName = "alex";
var lastName = "SMITH";
var fullName=firstName.slice(0,1).toUpperCase()+firstName.slice(1).toLowerCase()+" "+lastName.toLowerCase();
console.log(fullName);

// Question 4: 
// if-else Conditional Logic
// Write an if-else statement that checks a temperature variable. If temperature is above 30, console.log "Hot day". If between 20 and 30 (inclusive), console.log "Pleasant day". Otherwise, console.log "Cold day". Test with temperature = 25.
var temperature = 25;
if (temperature > 30) {
    console.log("It's a hot day");
}else if (temperature >= 20&& temperature <= 30) {
    console.log("pleasant day");
}
else{
    console.log("cold day");
}
// Question 5: 
// Comparison Operators
// Create three comparison operations:

// Check if 15 is strictly equal to "15"
// Check if 20 is greater than 15 AND less than 25
// Check if 10 is not equal to 10 OR 5 is greater than 3
var num1 = 15;
var num2 = "15";
console.log(num1===num2);
var andoperation =(20>15&&25>20);
console.log(andoperation);
var andNotoper=(10!=10||5>3);
console.log(andNotoper);


// Question 6:
//  Array Manipulation - Basics
// Create an array colors with values ["red", "green", "blue"]. Then:

// Add "yellow" to the end
// Remove the first element
// Insert "purple" at index 1
// Console.log the final array and its length
var colors = ["red", "green", "blue"];
colors.push("yellow");
colors.shift();
colors.splice(1,1,"purple");
console.log(colors);
console.log(colors.length);


// Question 7: 
// Array Manipulation - splice()
// Start with array fruits = ["apple", "banana", "cherry", "date", "elderberry"]. Use splice() to:
// Remove "cherry"
// Replace "date" with "dragonfruit"
// Extract the middle 3 elements into a new array
var fruits = ["apple", "banana", "cherry", "date", "elderberry"];
console.log(fruits);
fruits.splice(2,1);
fruits.splice(2,1,"dragonfruit");
var newfruits=fruits.slice(1,4);
console.log(newfruits);
console.log(fruits);


// Question 8:
// for Loop - Number Sequence
// Write a for loop that prints numbers from 1 to 10, but skips number 5 using continue, and stops at 8 using break. Also calculate the sum of all printed numbers.
var sum=0;
for (let i = 1; i <=10; i++) {
    //  console.log(i);
     if(i==5){
        continue;
     }
     if(i==8){
        break;
     }
     sum += i;
     console.log(sum);
}

// Question 9: 
// Nested for Loop - Pattern
// Write nested for loops to create this pattern:
// *
// **
// ***
// ****
// *****
for (var i = 1; i <= 5; i++) {
    var pattern = "";
    for (var j = 1; j <= i; j++) {
        pattern += "*";
    }
    console.log(pattern);
}

// Question 10: 
// String Methods - Search and Extract
// Given text = "The quick brown fox jumps over the lazy dog":

// Find the position of "fox"
// Extract "brown fox" using substring/slice
// Check if the text contains "dog"
// Get the character at position 10
var text = "The quick brown fox jumps over the lazy dog";
var foxIndex = text.indexOf("fox");
console.log(foxIndex);
var extractedText = text.slice(10, 19);
console.log(extractedText);
var exists = text.includes("dog");
console.log(exists);
var char=text.charAt(10);
console.log(char);


// Question 11: 
// String Replacement
// Given sentence = "I love JavaScript and JavaScript is awesome":

// Replace the first "JavaScript" with "coding"
// Replace ALL "JavaScript" with "JS"
// Replace "awesome" with uppercase "AWESOME"
var sentence = "I love JavaScript and JavaScript is awesome";
var replace=sentence.replace("JavaScript", "coding");
console.log(replace);
var replaceAll=sentence.replaceAll("JavaScript", "js");
console.log(replaceAll);
var upper=sentence.replace("awesome", "AWESOME");
console.log(upper);

// Question 12: 
// Number Rounding and Formatting
// Given num = 123.456789:

// Round to 2 decimal places
// Round to nearest integer
// Get the floor value
// Get the ceiling value
// Format to show exactly 4 decimal places
var num1 = 123.456789;
console.log(num1);
num = num1.toFixed(2);
console.log(num);
var roundedNum = Math.round(123.456789);
console.log(roundedNum);
var floorNum = Math.floor(123.456789);
console.log(floorNum);
var ceilNum = Math.ceil(123.456789);
console.log(ceilNum);
var digits= num1.toFixed(4);
console.log(digits);


// Question 13: 
// Random Number Generation
// Generate:
// A random integer between 1 and 100 (inclusive)
// A random decimal between 0 and 1 with 3 decimal places
// A random number between 50 and 75 (inclusive)
var randomNum = Math.round(Math.random() * 100);
console.log(randomNum);
var ran=Math.random().toFixed(3);
console.log(ran);
var randomInRange = Math.random()*(75-50+1)+50
console.log(Math.round(randomInRange));


// Question 14: 
// Type Conversion
// Perform these conversions:

// Convert string "123" to number
// Convert string "45.67" to decimal (float)
// Convert number 789 to string
// Check the type of "true" after converting to boolean
var strNum = "123";
var convertedNum = Number(strNum);
console.log(convertedNum);
var numValue = 45.67;
var numToFloat = parseFloat(numValue);
console.log(numToFloat);
var intValue = 789;
var numTostring=intValue.toString();
console.log(numTostring);
var boolValue = "true";
var boolToNum = Boolean(boolValue);
console.log(boolToNum);

// Question 15: Date and Time Operations
// Create a Date object for the current time and:

// Extract the year, month (0-11), and day
// Get the hours in 24-hour format
// Format it as "YYYY-MM-DD"
// Create a specific date for December 25, 2024
var currentDate = new Date();
console.log(currentDate);
var currentYear = currentDate.getFullYear();
console.log(currentYear);
var currentMonth = currentDate.getMonth() + 1; 
console.log(currentMonth);
var currentDay = currentDate.getDate();
console.log(currentDay);
var currentHour = currentDate.getHours();
console.log(currentHour);
var year = currentDate.getFullYear();
var month = currentDate.getMonth() + 1; 
var day = currentDate.getDate();
console.log(year,month,day);
var defultdate = new Date("December 25, 2024");
console.log(defultdate);


// Question 16: 
// Function - Basic Calculator
// Write a function calculate that takes two numbers and an operator (+, -, *, /) as parameters and returns the result. Handle division by zero by returning "Error: Division by zero".
var num1=+prompt('first number')
var num2=+prompt('second number')
var operator=prompt('opertor')

function calculate(num1, num2, operator) {
  if (operator === "+") {
    return num1 + num2;
  } 
  else if (operator === "-") {
    return num1 - num2;
  } 
  else if (operator === "*") {
    return num1 * num2;
  } 
  else if (operator === "/") {
    if (num2 === 0) {
      return "Error: Division by zero";
    }
    return num1 / num2;
  } 
  else {
    return "Invalid operator";
  }
}
console.log(calculate(num1,num2,operator));

// Question 17: 
// Function - Local vs Global Variables
// Create a global variable globalCounter = 0. Write a function incrementCounter that declares a local variable with the same name and increments it, while also incrementing the global variable. Show the difference after calling the function twice.
var globalCounter = 0;
function incrementCounter() {
  var localCounter = 0;
  localCounter++;
  globalCounter++;
  console.log("Local Counter:", localCounter);
  console.log("Global Counter:", globalCounter);

}
incrementCounter();
incrementCounter();


// // Question 18: switch Statement - Day of Week
// Write a switch statement that takes a number (0-6) and returns the corresponding day name (0=Sunday, 1=Monday, etc.). Include a default case for invalid numbers.
var dayNumber = 0;
switch (dayNumber) {
  case 0:
    console.log("Sunday");
    break;
    case 1:
    console.log("Monday");
    break;
    case 2:
    console.log("Tuesday");
    break;
    case 3:
    console.log("Wednesday");
    break;
    case 4:
    console.log("Thursday");
    break;
    case 5:
    console.log("Friday");
    break;
    case 6:
    console.log("Saturday");
    break;
    default:
    console.log("Invalid day number");
    break;
}


// Question 19: while Loop - Countdown
// Write a while loop that starts at 10 and counts down to 1, printing each number. Then print "Blast off!". Also calculate the factorial of 5 using a while loop.
let count = 10;

while (count >= 1) {
  console.log(count);
  count--;
}

console.log("Blast off!");

let num3 = 5;
let factorial = 1;

while (num3 > 0) {
  factorial = factorial * num3;
  num3--;
}

console.log("Factorial of 5 is:", factorial);

// Question 20: do...while Loop - User Input Simulation
// Create a do...while loop that simulates asking for a password. Start with enteredPassword = "" and keep "asking" (incrementing a counter) until enteredPassword === "secret123" or 5 attempts are made.
let enteredPassword = "";
let attempts = 0;

do {
  attempts++;

  // Simulating password entry
  if (attempts === 3) {
    enteredPassword = "secret123";
  } else {
    enteredPassword = "wrong";
  }

  console.log("Attempt:", attempts);

} while (enteredPassword !== "secret123" && attempts < 5);

if (enteredPassword === "secret123") {
  console.log("Access granted");
} else {
  console.log("Access denied");
}

// // Question 21: Array Methods with for Loop
// Given numbers = [12, 45, 78, 23, 56, 89, 34]:

// Use a for loop to find the maximum value
// Use a for loop to calculate the average
// Create a new array with only numbers greater than 50
// Reverse the array without using reverse() method
var numbers = [12, 45, 78, 23, 56, 89, 34]

// // Part 1: Find maximum
let max = numbers[0];

for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] > max) {
    max = numbers[i];
  }
}
console.log("Maximum value:", max);

// // Part 2: Calculate average
let sum1 = 0;

for (let i = 0; i < numbers.length; i++) {
  sum1 += numbers[i];
}

let average = sum1 / numbers.length;
console.log("Average:", average);

// // // Part 3: Numbers greater than 50
let greaterThan50 = [];

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] > 50) {
    greaterThan50.push(numbers[i]);
  }
}
console.log("Numbers greater than 50:", greaterThan50);

// // // Part 4: Reverse array without reverse()
let reversedArray = [];

for (let i = numbers.length - 1; i >= 0; i--) {
  reversedArray.push(numbers[i]);
}
console.log("Reversed array:", reversedArray);

// Question 22: Event Handling Simulation
// Create a function handleClick that:

// Gets a value from an input field with id "username"
// Checks if it's empty and shows an alert if so
// Otherwise, displays "Welcome, [username]!" in a paragraph with id "greeting"
// Resets the input field after greeting
 function handleClick() {
    let username = document.getElementById("username").value;

    if (username === "") {
      alert("Please enter your username");
    } else {
      document.getElementById("greeting").innerText =
        "Welcome, " + username + "!";

      // reset input field
      document.getElementById("username").value = "";
    }
  }

// // Question 23: Form Validation Function
// Write a function validateForm that:

// Takes email and password as parameters
// Returns true if email contains "@" and password length ≥ 8
// Otherwise returns false with specific error messages
// Test with multiple test case
function validateForm(email, password) {
  if (!email.includes("@")) {
    console.log("Error: Email must contain '@'");
    return false;
  }

  if (password.length < 8) {
    console.log("Error: Password must be at least 8 characters");
    return false;
  }

  // Both valid
  return true;
}

// Test cases
console.log(validateForm("userexample.com", "mypassword")); 
// Output: Error: Email must contain '@', returns false

console.log(validateForm("user@example.com", "pass")); 
// Output: Error: Password must be at least 8 characters, returns false

console.log(validateForm("user@example.com", "mypassword")); 
// Output: true

// Question 24: Temperature Converter
// Create a function convertTemperature that:

// Takes a temperature and a unit ("C" or "F") as parameters
// Converts Celsius to Fahrenheit: (C × 9/5) + 32
// Converts Fahrenheit to Celsius: (F - 32) × 5/9
// Returns the converted value with 1 decimal place

function convertTemperature(temp, unit) {
  let result;

  if (unit === "C") {
    // Celsius to Fahrenheit
    result = (temp * 9/5) + 32;
  } else if (unit === "F") {
    // Fahrenheit to Celsius
    result = (temp - 32) * 5/9;
  } else {
    return "Invalid unit. Use 'C' or 'F'.";
  }

  // Round to 1 decimal place and convert back to number
  return Number(result.toFixed(1));
}

//  Test cases
console.log(convertTemperature(0, "C"));   // 32.0
console.log(convertTemperature(100, "C")); // 212.0
console.log(convertTemperature(32, "F"));  // 0.0
console.log(convertTemperature(212, "F")); // 100.0
console.log(convertTemperature(25, "X"));  // Invalid unit. Use 'C' or 'F'.

// // Question 25: Shopping Cart Array Operations
// Create an array cart = [] and write these functions:

// addItem(name, price): Adds item object to cart
// removeItem(name): Removes item by name
// calculateTotal(): Returns sum of all item prices
// applyDiscount(percent): Applies discount to total
// listItems(): Returns array of just item names
let cart = [];

//  Add item
function addItem(name, price) {
    cart.push({ name: name, price: price });
}

//  Remove item
function removeItem(name) {
    cart = cart.filter(item => item.name !== name);
}

// 3 Calculate total
function calculateTotal() {
    let total = 0;
    for (let item of cart) {
        total += item.price;
    }
    return total;
}

// 4 Apply discount
function applyDiscount(percent) {
    let total = calculateTotal();
    let discounted = total * (1 - percent / 100);
    return Number(discounted.toFixed(2));
}

// 5 List item names
function listItems() {
    return cart.map(item => item.name);
}

// Test
addItem("Apple", 50);
addItem("Banana", 30);
addItem("Orange", 20);

console.log("Cart items:", listItems()); // ["Apple", "Banana", "Orange"]
console.log("Total:", calculateTotal()); // 100
console.log("Total after 10% discount:", applyDiscount(10)); // 90

removeItem("Banana");
console.log("Cart items after removal:", listItems()); // ["Apple", "Orange"]
console.log("Total:", calculateTotal()); // 70
