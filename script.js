function calculateAge(){

let dogAge = document.getElementById("dogAge").value;

let humanAge = dogAge * 7;

document.getElementById("result").innerText =
"Equivalent Human Age: " + humanAge;

}
