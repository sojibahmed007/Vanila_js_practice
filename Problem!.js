function inchToFeet(inches) {
let feet =parseInt (inches / 12);
let remainingInches = inches % 12;
return feet + " feet and " + remainingInches + " inches";
}
console.log(inchToFeet(25)); // Output: 2 feet and 1 inches
console.log(inchToFeet(100)); // Output: 8 feet and 4 inches