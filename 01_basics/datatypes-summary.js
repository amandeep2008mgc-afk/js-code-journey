//#Primitive 
/*
string
number
boolean
null
undefined/->variable declare kiya hai value nhi di
symbol->uniueness describe karne ke liye
bigint->jyadar bade number ko represent karne ke liye use hota hai
*/


//js is dynamically typed language means we dont have to specify the data type of variable while declaring it. 
// It automatically assign the data type based on the value assigned to it. 
// It is also called loosely typed language because we can change the data type of variable at any time by assigning a new value to it. 
// It is also called weakly typed language because it allows implicit type conversion or type coercion which means it automatically converts one data type to another data type based on the operation performed on it. 
// It is also called interpreted language because it is executed line by line by the interpreter and not compiled into machine code before execution. It is also called high level language because it is closer to human language and easier to understand and write than low level languages like assembly language and machine language.
//isme data ki type ko pehle se describe nhi karna padta

//false because symbol is unique and cannot be compared with another symbol even if they have the same description.
const bigNumber = 1234567890123456789012345678901234567890n;//bigint

//Reference data types
/* 
object
array
function
*/
//arrays
const numbers =[1,2,3,4,5];
//objects
const user ={
    name:"Amandeep",
    course:"btech"
}
 // function
 const myfunc = function(){
    console.log("aman");
    
 }

//null ka typeof object aata hai
console.log(typeof null); // object
no