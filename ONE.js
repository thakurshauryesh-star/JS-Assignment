var L = prompt(" L");
var R = prompt(" R");
var K = prompt("K");

var count = 0;

for (var i = L; i <= R; i++) {

    if (i % K == 0) {

        var num = i;
        var sum = 0;
        var hasZero = 0;

        while (num > 0) {
            var digit = num % 10;

            if (digit == 0) {
                hasZero = 1;
            }

            sum = sum + digit;
            num = (num - digit) / 10;
        }

        if (hasZero == 0) {

            var isPrime = 1;

            if (sum < 2) {
                isPrime = 0;
            } else {
                for (var j = 2; j < sum; j++) {
                    if (sum % j == 0) {
                        isPrime = 0;
                    }
                }
            }

            if (isPrime == 1) {
                count = count + 1;
            }
        }
    }
}

alert("Count is: " + count);