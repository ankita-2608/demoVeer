//1. for loop - when you already know how many times it should run.
//print 1 to 10
for(let i=1; i<=10; i++) {
    console.log(i);
}

//print 10 to 1
for(let i=10; i>=1; i--) {
    console.log(i);
}

//2. While loop - run when condition is satisfied.
let i=1;
while(i<=10) {
    console.log(i);
    i++;
}

//3. Do while loop - at least run once even if the condition is wrong.
let i=1;
do {
    console.log(i);
    i++; 
} while(i<=10);
