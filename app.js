const foods = ['pizza', 'cheeseburger'];  

console.log('Exercise 1 & 2 result:', foods);

const firstFood = foods[0];

console.log(foods.length);

const lastFood = foods[foods.length - 1];

foods[0] = 'pizza'

console.log(foods[0])

foods.unshift('taco');

console.log('Exercise 3 result:', foods);

const favFood = foods[1];

console.log('Exercise 4 result:', favFood);

foods.splice(2, 0, "tofu");

console.log('Exercise 5 result:', foods);

foods.splice(1, 1, "sushi", "cupcake");

console.log('Exercise 6 result:', foods);

const yummy = foods.slice(1, 3);

console.log('Exercise 7 result:', yummy);

console.log(foods.indexOf("tofu"));

const soyIdx = foods.indexOf("tofu");

console.log('Exercise 8 result:', soyIdx);

const allFoods = foods.join(' -> ');

console.log('Exercise 9 result:', allFoods);

const hasSoup = foods.includes('soup');

console.log('Exercise 10 result:', hasSoup);

const nums = [100, 5, 23, 15, 21, 72, 9, 45, 66, 7, 81, 90];

const odds = [];

nums.forEach(num => {
  if (num % 2 !== 0) {
    odds.push(num);
  }
});

console.log('Exercise 11 result:', odds);

let fizz = [];
let buzz = [];
let fizzbuzz = [];

nums.forEach(num => {
  if (num % 3 === 0) {
    fizz.push(num);
  }
  if (num % 5 === 0) {
    buzz.push(num);
  }
  if (num % 3 === 0 && num % 5 === 0) {
    fizzbuzz.push(num);
  }
});

console.log('Exercise 12 Results:');
console.log('  fizz:', fizz);
console.log('  buzz:', buzz);
console.log('  fizzbuzz:', fizzbuzz);

const numArrays = [
	[100, 5, 23],
	[15, 21, 72, 9],
	[45, 66],
	[7, 81, 90]
];

let numList;

numArrays.forEach(arr => {

});

console.log('Exercise 13 result:', numList);

let num;

numArrays.forEach(innerArray => {
  innerArray.forEach(value => {
    if (value === 66) {
      num = value;
    }
  });
});

console.log('Exercise 14 result:', num);

let total = 0;

numArrays.forEach(innerArray => {
  innerArray.forEach(num => {
    total += num;
  });
});

console.log('Exercise 15 result:\n', total);