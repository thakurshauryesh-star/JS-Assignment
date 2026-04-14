var a = prompt(" a") * 1;
var b = prompt(" b") * 1;
var c = prompt(" c") * 1;

var score = 3 * a + b - 2 * c;

if (score < 0) {
    score = 0;
}


if (a + b + c > 50) {
    score = score - 10;
}


var status = "FAIL";

if (score >= 60) {
    status = "PASS";
}

alert(score + ", " + status);