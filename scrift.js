// 1. შექმენით რიცხვების მასივი და თითოეული რიცხვისთვის foreach ციკლით დაბეჭდეთ მათი კვადრატი.

let number = [2, 5, 7, 10, 12];

number.forEach(function (num) {
  console.log(num * num);
});

// 2. შექმენით ხილის სახელების მასივი და foreach ციკლით დაბეჭდეთ თითოეული ხილის სახელი.
let words = ["ვაშლი", "მსხალი", "ბანანი", "კივი", "ატამი"];

words.forEach(function (words) {
  console.log(words);
});

// 3. მასივში არსებული რიცხვების ჯამი გამოიანგარიშეთ foreach ციკლით.
let number1 = [5, 10, 3, 7, 2];
let sum = 2;
number1.forEach(function (num) {
  sum += num;
});

console.log("ჯამი არის", sum);

// 4. შექმენით მასივი სტუდენტების სახელებით და foreach ციკლით დაბეჭდეთ, რომელი სტუდენტი რომელ ადგილზეა.
let student = ["ნიკი", "გიორგი", "ანდრია", "სოსო"];

student.forEach(function (student, index) {
  console.log(student + +(index + 1) + "-ე ადგილზე");
});

// 5. შექმენით მასივი და მასში ჩაწერეთ მთელი რიცხვები. foreach ციკლით მხოლოდ ლუწი რიცხვები დაბეჭდეთ.
let number2 = [4, 5, 6, 7, 8, 9];

number2.forEach(function (num) {
  if (num % 2 === 0) {
    console.log(num);
  }
});

// 7. მასივში ჩაწერეთ სახელები და map მეთოდის გამოყენებით ყოველი სახელი ყველა ასოს პატარა ასოზე გადააკეთეთ.
let number3 = [2, 3, 4, 5, 6, 7];

let squares = number3.map(function (num) {
  return num * num;
});
console.log(squares);

// 8. შექმენით რიცხვების მასივი და map მეთოდით მიიღეთ მასივი, სადაც ყველა რიცხვი 10-ზე გაიზარდა.
let number4 = [2, 3, 4, 5, 6, 7];

let increased = number4.map(function (num) {
  return num + 10;
});
console.log(increased);

// 9. შექმენით ობიექტების მასივი, სადაც თითოეულ ობიექტში არის სტუდენტის სახელი და ქულა. map მეთოდით მიიღეთ ახალი მასივი მხოლოდ სტუდენტების სახელებით.
let students = [
  { name: "ანა", score: 95 },
  { name: "გიორგი", score: 88 },
  { name: "სოსო", score: 76 },
  { name: "მარიამი", score: 90 },
];
let names = students.map(function (student) {
  return student.name;
});
console.log(names);

// 10. შექმენით რიცხვების მასივი და map მეთოდით მიიღეთ მასივი, რომელშიც ყველა ლუწი რიცხვი გაორმაგებულია, ხოლო კენტი არ შეცვლილა.

let number5 = [2, 3, 5, 6, 9, 10];

let number6 = number5.map((num) => {
  if (num % 2 === 0) {
    return num * 2;
  } else {
    return num;
  }
});

// 11. შექმენით რიცხვების მასივი და filter მეთოდით მიიღეთ მხოლოდ ლუწი რიცხვების მასივი.

let number7 = [1, 3, 4, 6, 7, 9];

let num1 = number7.filter(function (number7) {
  return number7 % 2 === 0;
});

console.log(num1);

// 12. შექმენით სახელების მასივი და filter მეთოდით მხოლოდ ის სახელები ამოიღეთ, რომლებიც 5-ზე მეტ სიმბოლოს შეიცავს.
let words2 = ["ვახუნხულა", "ვახტანგი", "ნუუგო", "მე"];

let longnames = words2.filter(function (words2) {
  return words2.length > 5;
});
console.log(longnames);

// 13. შექმენით რიცხვების მასივი და filter მეთოდით მხოლოდ დადებითი რიცხვები მიიღეთ.
let numbers = [-5, 3, 0, 7, -2, 10];

let positiveNumbers = numbers.filter(function (num) {
  return num > 0;
});

console.log(positiveNumbers);

// 14. შექმენით ობიექტების მასივი, სადაც თითოეულ ობიექტში არის პროდუქტების სახელები და ფასები. filter მეთოდით მიიღეთ მხოლოდ ის პროდუქტები, რომელთა ფასი 100-ზე მეტია.

let products = [
  { name: "ტელევიზორი", price: 350 },
  { name: "მობილური", price: 80 },
  { name: "ლეპტოპი", price: 1200 },
  { name: "ყავა", price: 15 },
  { name: "ფორთოხალი", price: 2 },
];

let expensive = products.filter(function (product) {
  return product.price > 100;
});

console.log(expensive);

// 15. შექმენით რიცხვების მასივი და filter მეთოდით მიიღეთ ყველა რიცხვი, რომელიც 50-ს აღემატება.

let numbers8 = [10, 55, 32, 70, 48, 90, 25];

let overFifty = numbers.filter(function (num) {
  return num > 50;
});

console.log(overFifty);

// 16. დაწერეთ კოდი, რომელიც while ციკლით 1-დან 10-მდე რიცხვებს დაბეჭდავს.

let index = 1;
while (index <= 10) {
  console.log(index);
  index++;
}

// 17. დაწერეთ პროგრამა, რომელიც while ციკლით მასივში არსებული რიცხვების ჯამს გამოიანგარიშებს.

// let number10 = [5, 8, 12, 3, 7];

// let sum1 = 0;

// let index1 = 0;

// while (i < number10.length) {
//   sum1 += number10[index1];
//   index++;
// }
// console.log("ჯამი არის:", sum);

// 18. შექმენით ცვლადი რიცხვით 1 და while ციკლით იმატეთ 2-ით, სანამ რიცხვი არ მიაღწევს 20-ს.

let num = 1;

while (num <= 20) {
  console.log(num);
  num += 2;
}

// 19. დაწერეთ პროგრამა, რომელიც while ციკლით რიცხვებს დაბეჭდავს 20-დან 10-მდე დაღმავალი თანმიმდევრობით.

// let number12 = 20;

// while ((number12) => 10) {
//   console.log(number12);
//   number12--;
// }

let students20 = [
  { name: "ანა", age: 20 },
  { name: "გიორგი", age: 22 },
  { name: "სოსო", age: 19 },
  { name: "მარიამი", age: 21 },
];

let index1 = 0;

while (i < students.length) {
  console.log(students[index].name);
  i++;
}
