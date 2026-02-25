// Take city name as input from user
var cityName = prompt("Enter city name:");

//Check if the city name is "Karachi"
if (cityName === "Karachi") {
    alert("Welcome to the city of lights!");
} else {
    alert("Welcome to " + cityName);
}

// Take gender as input from user

var gender = prompt("Enter your gender (male/female):");

//Check gender and display message
if (gender.toLowerCase() === "male"){
    alert("Good Morning Sir.");
}
else if (gender.toLowerCase() === "female"){
    alert("Good Morning Ma'am.");
}
else{
    alert("Invalid gender input.");
}


//Take traffic signal color as input
var color = prompt("Enter traffic signal color (Red, Yellow , Green):");


//Check color and show message
if (color.toLowerCase()=== "red"){
    alert("Must Stop");
}
else if (color.toLowerCase() === "yellow"){
    alert("Ready to move");
}
else if (color.toLowerCase() === "green"){
    alert("Move now");
}
else{
    alert("Invalid traffic signal color entered.")
}

// Take remaining fule input from user
var fule = prompt("Enter remaining fule in your car (in  liters):");

// Convert fule input to number
fule = parseFloat(fule);

// Check if fule is less than 0.25 liters
if (fule < 0.25){
    alert("Please refill the fuel in your car.");
}
else{
    alert("Fuel level is sufficient.");
}

// Script Run / conditional checks
// a. Run this script & check the messages
var a = 4;
if (++a === 5){
    alert("given condition for variable a is true");
}
// b. Run this script & check the messages
var b = 82;











// 5️⃣ Script Run / Conditional Checks

// a
var a = 4; 
if (++a === 5){ 
    alert("given condition for variable a is true"); 
}

// b
var b = 82; 
if (b++ === 83){ 
    alert("given condition for variable b is true"); 
}

// c
var c = 12; 
if (c++ === 13){ 
    alert("condition 1 is true"); 
}
if (c === 13){ 
    alert("condition 2 is true"); 
}
if (++c < 14){ 
    alert("condition 3 is true"); 
}
if(c === 14){ 
    alert("condition 4 is true"); 
}

// d
var materialCost = 20000; 
var laborCost = 2000; 
var totalCost = materialCost + laborCost; 
if (totalCost === laborCost + materialCost){ 
    alert("The cost equals"); 
}

// e
if (true){ 
    alert("True"); 
} 
if (false){ 
    alert("False"); 
}