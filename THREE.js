var N = prompt(" N") *1;
var K = prompt(" K") *1;

var answer = -1;

for (var x = 0; x <= 100000; x++) {

    var num = N + x;

    var temp = num;
    var rev = 0;

    
    while (temp > 0) {
        var digit = temp % 10;
        rev = rev * 10 + digit;
        temp = (temp - digit) / 10;
    }

    if (num == rev && num % K == 0) {
        answer = x;
        break;
    }
}

alert(answer);