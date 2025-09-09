// A single project folder containing all files.

//==================================================
// 🎯 Part 1: Mastering JavaScript Basics
//==================================================

// Variable declarations
let myAge = 28;
let legalDrinkingAge = 21;
const part1Output = document.getElementById('part-1-output');

// Conditionals (if/else)
// This logic demonstrates a simple age check.
if (myAge >= legalDrinkingAge) {
    // If the condition is true, execute this block.
    part1Output.textContent = `You are ${myAge}. You are old enough to drink alcohol in the U.S.`;
    console.log("Access Granted: You meet the age requirement.");
} else {
    // If the condition is false, execute this block.
    part1Output.textContent = `You are ${myAge}. You are NOT old enough to drink alcohol in the U.S.`;
    console.log("Access Denied: You are too young.");
}

//==================================================
// ❤️ Part 2: JavaScript Functions
//==================================================

/**
 * Custom Function 1: Greets a user by their name.
 * It takes one parameter, 'name', and updates the DOM with a personalized greeting.
 * This function is reusable and encapsulates a specific task.
 * @param {string} name - The name of the user.
 */
function greetUser(name) {
    const greetingOutput = document.getElementById('greeting-output');
    if (name.trim() !== '') {
        greetingOutput.textContent = `Hello, ${name}! Welcome to the assignment.`;
    } else {
        greetingOutput.textContent = 'Please enter your name to be greeted.';
    }
}

// Custom Function 2: Calculates the total cost with a discount.
/**
 * Calculates the total cost of an item after applying a discount.
 * @param {number} price - The original price of the item.
 * @param {number} discountPercent - The discount percentage (e.g., 15 for 15%).
 * @returns {number} The final price after the discount.
 */
function calculateDiscountedPrice(price, discountPercent) {
    // Input validation for a cleaner function
    if (price < 0 || discountPercent < 0 || discountPercent > 100) {
        console.error("Invalid price or discount percentage.");
        return 0;
    }
    const discountAmount = price * (discountPercent / 100);
    return price - discountAmount;
}

// Example usage of the functions
const greetButton = document.getElementById('greetButton');
const nameInput = document.getElementById('nameInput');
greetButton.addEventListener('click', () => {
    greetUser(nameInput.value);
});

const originalPrice = 100;
const discount = 20;
const finalPrice = calculateDiscountedPrice(originalPrice, discount);
console.log(`Original Price: $${originalPrice}, Discount: ${discount}%, Final Price: $${finalPrice}`);

//==================================================
// 🔁 Part 3: JavaScript Loops
//==================================================

// Loop Example 1: `for` loop
// Generates a list of fruit items and adds them to the DOM.
const fruits = ['Apple', 'Banana', 'Cherry', 'Dates', 'Elderberry'];
const fruitList = document.getElementById('fruit-list');

for (let i = 0; i < fruits.length; i++) {
    const fruitItem = document.createElement('li'); // Create a new list item
    fruitItem.textContent = fruits[i];
    fruitList.appendChild(fruitItem); // Add the new item to the list
}

// Loop Example 2: `while` loop
// Creates a simple countdown and logs it to the console.
let count = 5;
const countdownOutput = document.getElementById('countdown-output');
let countdownText = 'Starting countdown...';

while (count > 0) {
    countdownText += ` ${count}...`;
    count--; // Decrement the counter
}
countdownText += ' Liftoff!';
countdownOutput.textContent = countdownText;
console.log(countdownText);

//==================================================
// 🌐 Part 4: Mastering the DOM with JavaScript
//==================================================

// DOM Interaction 1: Select an element and change its content and class
// We select an element and modify its properties on a button click.
const domText = document.getElementById('dom-text');
const domButton = document.getElementById('dom-button');

domButton.addEventListener('click', () => {
    // The `classList.toggle()` method is a clean way to add/remove a class.
    domText.classList.toggle('highlight');
    if (domText.classList.contains('highlight')) {
        domText.textContent = 'Wow! The text and style have changed!';
    } else {
        domText.textContent = 'Click the button to change this text and toggle its style!';
    }
});

// DOM Interaction 2: Dynamic Element Creation
// This creates new list items and appends them to a list on each button click.
const addItemButton = document.getElementById('addItemButton');
const dynamicList = document.getElementById('dynamic-list');
let itemCounter = 1;

addItemButton.addEventListener('click', () => {
    const newItem = document.createElement('li'); // Create a new `<li>` element
    newItem.textContent = `Dynamically created item #${itemCounter}`;
    dynamicList.appendChild(newItem); // Add the new element to the parent `<ul>`
    itemCounter++;
});

// DOM Interaction 3: Event Listeners and form-like interaction
// This example is handled by the greetUser function and its button listener in Part 2.
// It demonstrates listening for a click event, getting a value from an input field,
// and using that value to update a specific part of the page.