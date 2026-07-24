// TO STORE THE DATA AND ACCESS THE DATA IS FIVIDED INTO 2 TYPES //
// PREMATIVE DATATYPES AND NON PREMATIVE DATATYPES //
// PRIMITIVE 
// 7 types = string,number,boolean,null,undefined,symbol
// NON PRIMITIVE 
// 3 types = array,objects,functions

const score = 120
const scoreValue = 120.67
const isLogedIn = false
const outsideTemp = null
let userEmail;

const id = Symbol('123456')
const anotherId = Symbol('123456')
console.log(id === anotherId);

// const bigNumber = 23456789012345n

// OBJECTS WILL BE ALWAYS INSIDE THE CURLEY BRACKETS //

const heros = ["ironman", "batman"]
let myObj = {

    name : "anirban",
    age : 28,
}

const myFunction = function (){
    console.log("anirban");
    
}

console.log(typeof myFunction);


// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++


// STACK MEMORY (Primitive),  HEAP MEMORY (Non primitive) //


let myGitname = "anirbank33@gmaildotcom"
let anothername = "anirbank11606326@gmaildotcom"
console.log(anothername);
console.log(myGitname);

let userOne = {
    email : "anirbank33@gmail.com",
    upi : "456789@sbi",
}

let userTwo = userOne
userTwo.email = "anirbank123@gmail.com"
console.log(userTwo.email);
console.log(userOne.email);





