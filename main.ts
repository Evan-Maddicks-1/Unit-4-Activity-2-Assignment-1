/**
* @author Evan Maddicks
* @version 1.0.0
* @date 2025-12-1
* @fileoverview this program Write prompts the user for the starting and ending integers in a range of integers.
*/

//Prompt user for the start and end of the range
let start: number = parseInt(prompt("Enter an integer for the start of the range:") as string);
let end: number = parseInt(prompt("Enter an integer for the end of the range:") as string);

//Variables
let insideSum: number = 0;
let outsideSum: number = 0;

let num: number;

do {
  //Ask the user for an integer
  num = parseInt(prompt("Enter an integer or zero (0) to end:") as string);

  if (num !== 0) {
    if (num >= start && num <= end) {
      insideSum += num;   //Number is inside range
    } else {
      outsideSum += num;  //Number is outside range
    }
  }

} while (num !== 0);

//Output result
console.log("The sum of the integers inside the range is " + insideSum);
console.log("The sum of the integers outside the range is " + outsideSum);
