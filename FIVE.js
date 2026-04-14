var N = prompt("  N") * 1;
var seed = prompt("  seed") * 1;

var sum = 0;
var m = 0;

while (sum < N) {

    m = m + 1;

    if (m % (seed + 2) != 0) {
        sum = sum + m;
    }

  
    if (sum >= N) {
        break;
    }
}

alert(m + " " + sum);