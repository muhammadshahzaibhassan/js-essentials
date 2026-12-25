// if statement : if statement is used when the block of code if a specified condition is true.
// For example
let age = 25

if(age>=18){
    console.log("You are an adult.")
} else {
    console.log("You are not an adult.")
}

// if else if

let time = 12;

if (time < 12) {
    document.getElementById("time-message")="Good Morning";
}

else if (time < 18) {
    document.getElementById("time-message")="Good afternoon!";
} else {
    document.getElementById("time-message")="Good evening!";
}

// else statements

let isRaining = true;
if (isRaining) {
    console.log("Bring an umbrella.");
} else {
    console.log("No need for an umbrella.");
}


// nested if

const temperature = 30;
const isRain = true;

if (temperature > 30) {
    if (isRain) {
        console.log("It's hot and raining. Stay inside.");
    } else {
        console.log("It's hot, but not raining. Enjoy the sunshine.");
    }
} else {
    if (isRain) {
        console.log("It's not so hot, but it's raining. Take an umbrella.");
    } else {
        console.log("It's not hot, and it's not raining. Have a nice day.");
    }
}

// switch statement
let day = "Monday";
switch (day) {
    case "Monday":
        console.log("It's the start of the workweek.");
        break;
    case "Friday":
        console.log("It's almost the weekend!");
        break;
    default:
        console.log("It's a regular day.");
}

// Ternary Operator

let a = 20;
let canVote = a >= 18 ? "Yes" : "No";
