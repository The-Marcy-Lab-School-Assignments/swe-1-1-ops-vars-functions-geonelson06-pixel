// Basic Variable & Expression Functions
  // TODO: Calculate and return the area of a rectangle
function calculateArea(width, height) {
  return width * height;
}


  // TODO: Return true if the number is even, false if odd
function isEven(number) {
  return number % 2 === 0;
}


  // TODO: Convert celsius to fahrenheit using the formula: (celsius * 9/5) + 32
function convertToFahrenheit(celsius) {
  return (celsius * 9 / 5) + 32;
}


// String & Variable Functions
  // TODO: Return a greeting string like "Hello, [name]!"
function createGreeting(name) {
  return `Hello, ${name}!`;
}


  // TODO: Return initials by taking first letter of each name
function getInitials(firstName, lastName) {
  return firstName[0].toUpperCase() + lastName[0].toUpperCase();
}


  // TODO: Return price formatted as "$[price].00" (e.g., "$5.00")
function formatPrice(price) {
  return `$${price}.00`;
}


// Function Logic Functions
  // TODO: Return the larger of the two numbers
function getLarger(num1, num2) {
  if (num1 > num2) {
    return num1;
  } else {
    return num2;
  }
}


  // TODO: Return true if age is between 0 and 120, false otherwise
function isValidAge(age) {
  return age >= 0 && age <= 120;
}


module.exports = {
  calculateArea,
  isEven,
  convertToFahrenheit,
  createGreeting,
  getInitials,
  formatPrice,
  getLarger,
  isValidAge,
};
