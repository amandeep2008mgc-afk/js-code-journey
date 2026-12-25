const accountId = 2444588
//accountId = 2444589 // This will throw an error because accountId is a constant and cannot be reassigned
let accountEmail = "amandeep2008mgc@gmail.com"
 accountEmail = "Amandeep Singh"
var accountPassword = "12345678"
accountPassword = "456"//yhe bilkul use nhi karna chahiye.
accountCity = "New Delhi"
 let accountState;//sirf declare kiya hai value assign nhi kiya hai toh yhe undefined hoga.
console.table([accountId,accountEmail,accountPassword,accountCity,accountState])
//previously js dont understand the concept of block scope but now it understand the concept of block scope and it is used to declare variables that are limited in scope to the block, statement, or expression on which it is used. let and const are block scoped while var is function scoped.
//we mainy use let and const to declare variables because they are block scoped and provide better control over variable scope, reducing the chances of unintended side effects in the code.
/* 
prefer not to use var to declare variables because it is function scoped and can lead to unexpected behavior in certain situations. Instead, use let and const for better control over variable scope and to avoid potential issues with variable hoisting.
*/
//const cant be redeclared and cant be redefined.
//let can be redefined but cant be redeclared in the same scope.
//var can be redeclared and redefined in the same scope.
const  name = 34;
const nam =34;
console.log(name);
console.log(nam);
let aman=20;
let ama=20;
console.log(aman);
console.log(ama);
