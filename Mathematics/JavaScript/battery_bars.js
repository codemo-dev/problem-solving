// Description: 

// Write a function battery_bars(percent) that returns the battery as a string: # for a lit bar, . for an empty one, all wrapped in square brackets.

// Link: 

// https://www.codewars.com/kata/6ad649de715eb5f5359a7e62

// Solution: 

function batteryBars(percent) {
  // your code here
  const full = Math.floor(percent / 20);
  const empty = 5 - full;
  return "[" + "#".repeat(full) + ".".repeat(empty) + "]";
}