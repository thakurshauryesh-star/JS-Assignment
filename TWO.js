var N = prompt(" N");
var seed = prompt(" seed");

for (var i = 1; i <= 3; i++) {

    if (N % 2 == 0) {
        N = (N / 2) + seed;
    } else {
        N = (N * 3) - seed;
    }
}


var result = "NO";

if (N >= 100 && N <= 999) {

    var middle = ((N % 100) - (N % 10)) / 10;

    if (middle == seed) {
        result = "YES";
    }
}

alert(result + ", " + N);