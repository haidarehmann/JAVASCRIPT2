let str = ["1","2","3","4","5"];
console.log(str.reverse("1","2","3","4","5","5","4","3","2","1"));

/* let PrincipalAmount = 1000;
let RateofInterest = 5;
let  TimeinYears = 2;
SimpleIntrest = PrincipalAmount*RateofInterest*TimeinYears/100;
console.log(SimpleIntrest); */

/* let numbers = [10, 45, 67, 32, 89];
let largest = numbers[4];
for(i=1;i<numbers.length;i++){
    if(numbers[i] = largest){
        largest = numbers[i];
    }
}
console.log("Largest number is",largest); */

/* let num = "5";
let factorial = 1;
for(i=1;i<=num;i++){
    factorial *= i;
}
console.log("factorial of a number  is",factorial); */

/* for(num=1;num<=100;num++){
    if(num % 3 == 0){
        console.log("Fizz");
    }
    else if(num % 5 ==0){
        console.log("Buzz");
    }
    else if(num % 3 == 0&&num % 5 ==0) {
        console.log("FizzBuzz");
    }
    else{
        console.log(num);
    }
} */

/* for(num=1;num<=100;num++){
    if(num % 1 == 0){
        prime = "7";
    }
    else {
        Notprime = "12";
    }
}
console.log(prime); */

/*  function isArmstrongNumber(num){
 let sum = 0;
 let originalNum = num;
 while(num > 0){
    let digit = num % 10;
    sum += digit ** 3;
    num = Number(String(num).slice(0, -1));
 }
 return sum === originalNum?
    "ArmstrongNumber" : "not ArmstrongNumber"
 }
 console.log(isArmstrongNumber(153));
 console.log(isArmstrongNumber(123)); */

 /* let input = "Hello World";
function countVowels(str){
    let count = 0;
    let vowels = "aeiou";
    for(let i=0;i<=str.length;i++){
        if(vowels.includes(str[i])){
            count++;
        }
    }
    return count;
}
console.log(`${countVowels(input)}`); */

/* function isPalindrome(str){
    let lowerStr = str.toLowerCase();
    let reversedStr = lowerStr.split('').reverse().join('');
    if(lowerStr === reversedStr){
    console.log("Palindrome");
    }
    else{
    console.log("Not Palindrome");
    }
}
isPalindrome("madam");
isPalindrome("hello"); */

/*let balance = 1000;
function atm(option, amount = 0) {
    switch(option.toLowerCase()) {
        case "check balance":
            console.log("Current Balance = $" + balance);
            break;

        case "deposit":
            if (amount > 0) {
                balance += amount;
                 console.log("Deposited $" + amount + " | New Balance = $" + balance);
            } else {
                console.log("Invalid deposit amount.");
            }
            break;

        case "withdraw":
            if (amount > 0) {
                if (amount <= balance) {
                    balance -= amount;
                    console.log("Withdrew $" + amount + " | New Balance = $" + balance);
                } else {
                    console.log("Insufficient Balance");
                }
            } else {
                console.log("Invalid withdrawal amount.");
            }
 
             break;

        default:
            console.log("Invalid Option. Please select: Check Balance, Deposit, or Withdraw");
    }
}

atm("check balance");     
atm("deposit", 500);      
atm("withdraw", 2000);   
atm("withdraw", 300); */



    

