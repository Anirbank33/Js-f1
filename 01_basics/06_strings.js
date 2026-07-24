// const name = "anirban"
// const repoCount = 67
// console.log(name + repoCount + " value");

// ************************************************************************************************//

// OLD ONE ABOVE ONE //

console.log("hello my name is ${}");

const gameName = new String('anirbankardeveloperpractice');
console.log(gameName[0]);
console.log(gameName.__proto__.__proto__);
console.log(gameName.length);
console.log(gameName.toUpperCase); // TO CHECHK THE UPPERCASE OF THE CODE //
console.log(gameName.charAt); // TO CHECK THE CHARACTERS OF THE CODE //
console.log(gameName.indexOf('C'));  // TO CHECK THE INDEX OF CODE //

// **************************. BASIC EXAMPLES OF METHODS OF JS *********************************************** //

const newString = gameName.substring(0, 9)
console.log(newString);

const anotherString = gameName.slice(-9, 0)
console.log(anotherString);

const newStringOne = "   anirban  "
console.log(newStringOne);
console.log(newStringOne.trim());

const url = "https://github.com/%20Anirbank33"
console.log(url.replace('%20', '--'))
console.log((url.includes('anirban')));

console.log(gameName.split('-'));

// ********************************** FOR MORE MDN WEBSITE & DOCUMENTATION PART ********************************** //


function drawTriangle(rows){
    for (let i = 1; i <= rows; i++){
        console.log('*'.repeat(i));
        
    }
}
drawTriangle(22);


// ********************* ABEOVE ONE IS A RANDOM QUESTION FROM LIVE SESSION ******************************** //














