// <,>,<=,>= are comparison operators. They compare two values and return a boolean value (true or false) based on the comparison.
//!=called not equal to operator
console.log(3>2);
console.log(3<2);
console.log(3>=2);
console.log(3<=2);
console.log(3!=2);
console.log(3==2);


console.log(null<0);//null is converted to 0 for comparison with numbers, and 0 is not less than 0, so this returns false.
console.log(null>0);
console.log(null==0);  
console.log(null>=0);//only this is true because null is converted to 0 for comparison with numbers, and 0 is equal to 0.


console.log(undefined<0);//undefined is converted to NaN for comparison with numbers, and NaN is not less than 0, so this returns false.
console.log(undefined>0);
console.log(undefined==0);  
console.log(undefined>=0);//only this is false because undefined is converted to NaN for comparison with numbers, and NaN is not greater than or equal to 0.

console.log(undefined==null);//true because both are considered equal in non-strict comparison

console.log("2"==2);//==mein comparison hua means pehle string wale 2 ko convert kiya no. mein then check kiya
console.log("2"===2);//isme conversion nhi hoti balki data type ke basis pe bhi check hota ahai
