const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter n: ", (n) => {
    n = Number(n);

    if (n <= 0) {
        console.log("Please enter a positive integer.");
    } else {
        console.log(`The first ${n} natural numbers are:`);
        for (let i = 1; i <= n; i++) {
            console.log(i);
        }
    }

    rl.close();
});
