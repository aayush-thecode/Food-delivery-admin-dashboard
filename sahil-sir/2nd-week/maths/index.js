function add(a, b) {
    console.log(a + b);
}

add(3, 5);

// average of 3 

function average(a, b, c) {
    let avg = (a + b+ c) / 3;
    console.log(avg);
}

average(1, 3, 5);

// multiplication table of n number 

function printTable(n) {
    for(let i = n; i <= n*10; i+=n) {
        console.log(i);
    }
}

printTable(2);

//factorial

function factorial(n) {
    let sum = 1;

    for(let i = 2; i<=n; i++) {
        // sum = sum + i;
        sum = sum * i;
    };

    console.log(sum);
}

factorial(4);

// string concat

let str = ['hi','hello','bye','!'];

function concat(str) {
    let result;
    for(let i = 0; i<str.length; i++) {
        result += str[i];
    }
    return result;
}

// console.log(concat(str));

// concat();