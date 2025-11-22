// let num1 = '123'
// let num2 = Number(num1)
// let sum = num2 + 7
//  console.log(sum);
 
/*=======================1============================*/ 


// let input = 0

// function check() {

//     let funInput = Boolean(input)

// if (funInput) {

//     console.log('True');
    
// } else {
//     console.log('False');
// }
    
// }

// console.log(check());


/*=======================2============================*/ 

// for (let index = 0; index < 10; index++) {

// if (index % 2 === 0) {
    
//     continue
// } else {
//     console.log(index);
    
// }
    
// }


/*=======================3============================*/


// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
// let newArr = arr.filter(function (numb) {
//     return numb % 2 === 0
// })
// console.log(newArr);



/*=======================4============================*/




// let arr1 = [1, 2, 3]
// let arr2 = [4, 5, 6]
// let newArr = arr1.concat(arr2)
// console.log(newArr);

/*=======================5============================*/

// function theWeekDay(num) {
    
//     switch (num) {
//         case 1:return "Saturday";

//         case 2: return "Sunday";

//         case 3:return "Monday";

//         case 4:return "Tuesday";

//         case 5:return "Wednesday";

//         case 6:return "Thursday";

//         case 7:return "Friday";

//         default: return'put a number'

//     }

// }

// console.log(theWeekDay(6));



/*=======================6============================*/



// const arr = ["a", "ab", "abc"]

// const ar = arr.map((x) => (x.length));

// console.log(ar);

/*=======================7============================*/


// function divi(num) {
    
// if (num %3 === 0 && num %5 === 0 ) {
//     console.log('Divisible by both');
    
// }
//  else if (num %3 === 0) {
//     console.log('Divisible by 3 ');
    
//  }
//   else if (num %5 === 0) {
//     console.log('Divisible by 5 ');
    
//  }
// else {
//     console.log('Not divisible by 3 or 5');
// }

// }

// divi(15)


/*=======================8============================*/


// const squ = (Num) => {  console.log(Num**2);  }

// squ(5)


/*=======================9============================*/




// function format(pers) {
//     console.log(`${pers.name} is ${pers.age} years old`);
    
// }

// const person = {name: 'John', age: 25}

// format(person)


/*=======================10============================*/


// function NumPara(...nums) {
    
//     let sum = 0;

//     for (let i of nums) {
//        sum += i;
//     }
// return sum
// }

// console.log(NumPara(19,1,2,3));

/*=======================11============================*/

// const timeOut = setTimeout(

//     function name() {
//         console.log('“Success”');
        
//     },3000

// )


/*=======================12============================*/


// let numbers = [1, 3, 7, 2, 4]
// let Largestnumber = Math.max(...numbers)
// console.log(Largestnumber);


/*=======================13============================*/




// let obj = {
//     name:'adam', 
//    age: 20
// }
// function ArrChan(objict) {
    
//     let ob = Object.keys(objict)

// console.log(ob);

// }

// ArrChan(obj)


/*=======================14============================*/




// function splite(str) {
//     return str.split(" ")
// }
// console.log(splite(("The quick brown fox")));


/*=======================15============================*/




// ================================================Essay Questions================================================


/* 

For Each is a array method to perform action on each element in the array


For of method that returned the value


*/


/*=======================1============================*/


/* 



hoisting is the variable deceleration in top of the file
 and in var variable it takes a enithial value = undefined
  until the sequence of code reatch to the real deceleration
   but in let and const will decler in temporal dead zone but don't take a enithial value
    if you try to use it before their real deceleration will make error 

 cannot access (the variable name) before initialization



 console.log(a);  undefined (not error)

var a = 10;



  console.log(a);  Error (TDZ)
  let a = 20;




*/



/*=======================2============================*/


/* 



== is comparing in value only but === comparing in value and type



*/



/*=======================3============================*/


/* 

try-catch it block of code have to scopes one to try code
 can return a error that's can stop the code run and if the try return a error
  catch will catch the error and give me the option to what i well do without make a error that's stop the run


and the try-catch are very important with async code it protect the program from stop because of rejected promise error


*/


/*=======================4============================*/



/* 

conversion is when you convert the type like console.log(String(123));  output: "123"


coercion when JS convert type of value to complete the logic like let result = "5" * 2;  output: 10


*/

/*=======================5============================*/





















