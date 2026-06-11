//Q-1
// const student={
//     name:"Ram",
//     age:23,
//     city:"Panipat"
// }

//Q-2
// const student={
//     name:"Ram",
//     age:23,
//     city:"Panipat"
// }
// console.log(student.name)

//Q-3
// const person = {
//   greet() {
//     console.log("Hello I am Ram");
//   }
// };

// person.greet();

//Q-4
// const person = {
//   age: 18,

//   isAdult() {
//     console.log(this.age >= 18);
//   }
// };

// person.isAdult();

//Q-5
// for(let i in student){
//     console.log(i);
// }

//Q-6
// for(let i in student){
//     console.log(student[i]);
// }

//Q-7
//  console.log("email" in student)

//Q-8
// student.course = "MERN";
// console.log(student);

//Q-9
// delete student.age;
// console.log(student);

//Q-10
// const student1 = {...student};
// console.log(student1)

//Q-11
//  const student = {
//     name: "Ram",
//     age: 20,
//     city: "Panipat",
//     showName: function () {
//         console.log(this.name);
//     }
// };
// student.showName(); 

// Q-12.
// const obj = {
//     name : "Ram",
//     upper : function(){
//         console.log(this.name.toUpperCase())
//     }
// }
// obj.upper()

// Q-13.
// const Bank = {
//     money: 0,
//     withdraw: function(value) {
//         if (this.money <= 0) {
//             console.log("No Money");
//         } else {
//             this.money -= value;
//             console.log(`Withdrawn: ${value}, Balance: ${this.money}`);
//         }
//     },
//     deposit: function(value) {
//         this.money += value;
//         console.log(`Deposited: ${value}, Balance: ${this.money}`);
//     }
// };

// Bank.deposit(1000);   
// Bank.withdraw(400);   
// Bank.withdraw(700);   


// Q-14.
// "Ram"

//  Q-15.
// "Ram"

// Q-16.
// function Student(name,age){
//     this.name = name
//     this.age = age
// }
// const s1 = new Student("Priya",20)
// console.log(s1)

// Q-17.
// s1 = new student("Vivek",21)
// s2 = new student("Tripti",20)
// s3 = new student("Lovely",19)

// 18.
// student.prototype.greet = function(){
//     console.log("Hello ",this.name)
// }

// // 19.
// "Ram"

// // 20.
// function Car(brand,price){
//     this.brand = brand
//     this.price = price
// }

// const c1 = Car("Maruti",200000)

// 21.
// function Student(name,age){
//     this.name = name
//     this.age = age
// }

// Student.prototype.greet = function(){
//     console.log("Hello",this.name)
// }

// const s1 = new Student("Ram",20)
// s1.greet()

// // 22.
// console.log(s1._proto_===student.prototype)

// 23.
//  Student.prototype.isAdult = function(){
//     if(this.age>=18)
//         console.log(this.name,"is adult")
//     else
//         console.log(this.name,"is not adult")
// }

// 24.
// Hi

// 25.
// Student.prototype.course = "MERN";

// 26.
// console.log(s1.hasOwnProperty("course")) false

// 27.
// console.log("course" in u1); true

// 28.
// arr → Array.prototype → Object.prototype → null

// 29.
// const animal = {
//     eat() {
//         console.log("Animal eating...");
//     }
// };


// 30.
// const dog = Object.create(animal);

// dog.eat(); // Animal speaking...

// 31.
// dog.bark = function () {
//     console.log("Barking...");
// };

// dog.bark();  

// 32.
// Eating

// 33.
// class Student{
//     constructor(name,age){
//         this.name = name
//         this.age = age
//     }
// }

// 34.
//  class Student {
//   constructor(name, age) {
//     this.name = name;
//     this.age = age;
//   }

//   greet() {
//     console.log(`Hello I am ${this.name}`);
//   }
// }

// 35.
// class Student {
//   constructor(name, age) {
//     this.name = name;
//     this.age = age;
//   }

//   isAdult() {
//     return this.age >= 18;
//   }
// }

// 36.
// class Student {
//   constructor(name, age) {
//     this.name = name;
//     this.age = age;
//   }
// }

// const s1 = new Student("Ram", 20);
// const s2 = new Student("Shyam", 17);
// const s3 = new Student("Mohan", 18);

// console.log(s1);
// console.log(s2);
// console.log(s3);

// 37.
//  const animal = {
//      eat() {
//          console.log("Animal eating...");
//     }
// // };

// 38.
// class Dog extends Animal {
// }

// 39.

// Dog.prototype.bark = function () {
//         console.log(${this.name} is barking);
// }

// 40.
// const d = new Dog();

// d.eat();    Eating...
// d.bark();   Barking...

