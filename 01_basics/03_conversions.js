let score = null 
console.log(typeof(score));//as a method using parantheis

let valueInNumber = Number(score)
console.log(typeof(valueInNumber));

/*
"33" can be converted into 33
"33abc" can be converted into NaN i.e not an number
true can be converted into 1
false can be converted into 0

*/
let isLoggedIn = 1

let aman = Boolean(isLoggedIn)
console.log(aman);

//*****************operations ************* *//


let value =3
let negValue =-value
console.log(negValue);

/*
console.log(2+2);
console.log(2-2);
console.log(2*2);
console.log(2/2);
console.log(2%2); //remainder or modulus ke liye
console.log(2**3);//exponential operator or power jaise 2 ki power 3 hai
*/

/*let str1 ="hello"
let str2 = "  aman"
let str3 =str1 + str2//it is called concatenation of strings
console.log(str3);*/

console.log(1 + "2");
console.log("1"+2);
console.log("1" + "2");
console.log(1 + 2 + "3");//first 1+2=3 then 3+"3"=33
   


let num1,num2,num3

let marks = 100
marks++;//it inc the no. by one
console.log(marks++);
++marks;
console.log(++marks);



let mark=20;
console.log(typeof mark);

let booleanmark = Boolean(mark);
console.log(typeof booleanmark);

let studentA=1;
let studentB=2;
let studentC="3";

console.log(1+"2"+"3");
