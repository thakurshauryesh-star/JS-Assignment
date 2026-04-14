var base = prompt("  base") * 1;
var distance = prompt("  distance") * 1;
var minutesLate = prompt("  minutesLate") * 1;
var seed = prompt(" seed") * 1;

var fare = base + 7 * distance;

if (minutesLate > 15) {
    fare = fare + 20;
}

if (distance > 10) {
    fare = fare + ((fare * 10) / 100);
}

if (seed % 2 == 1) {
    fare = fare - seed;
} else {
    fare = fare + seed;
}


while (fare % 5 != 0) {
    fare = fare + 1;
}

alert(fare);