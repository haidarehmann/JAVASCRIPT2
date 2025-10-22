/*function myfunction(){
   console.log("Welcome to Skardu");
   console.log("We are learning JS :)");
}
myfunction()*/

/*function myfunction(msg){
    console.log(msg);
}
myfunction("I love Skardu");*/

/*function sum(x,y){
    s = x + y;
    return s;
}
let val= sum(20,17);
console.log(val);*/

/*const arrowdiv = (a,b) =>{
      return a / b;
}*/


/*function countVowels(str) {
    let count = 0;
    for (const char of str) {
        if (
            char === "a" ||
            char === "e" ||
            char === "i" ||
            char === "o" ||
            char === "u" ) {
            count++;
        }
      }
      return count;
}*/

/*let arr =["lahore","islamabad","multan"];
// we can use val at a single time,also they can use idx or arr
arr.forEach((val,idx,arr) =>{
    console.log(val.toUpperCase(),idx,arr);
});*/

/*let nums = [2,3,4,5,6];
nums.forEach((num)=>{
     console.log(num * num);   //num**2
});*/

//map is an array method
/*let nums =[55,20,17,18];

let newArr = nums.map((val)=>{
    return val * 2;
});
console.log(newArr);*/

//filter is also an array method
/*let arr = [1,2,3,,4,5,6,7];

let evenArr =  arr.filter ((val) => {
    return val %2 === 0;
});
console.log(evenArr);*/

//reduce is also an array method
/*let arr = [1,2,3,4];

 const output = arr.reduce((prev , curr) => {
      return prev + curr;
});
 console.log(output);*/

//reduce is also an array method
 /*let arr = [17,19,20,18];

 const output = arr.reduce((prev , curr) => {
      return prev > curr? prev : curr; 
});
 console.log(output);*/


 //Practice question
 /*let marks = [97,55,67,89,77,95,99];

 let toppers = marks.filter((val) => {
    return val > 90;
 });
 console.log(toppers);*/


 //Practice question
 /*let n = prompt("Enter a number : ");

 let arr = [];
 for(let i = 1; i <= n; i++){
    arr[i-1] = i;  //1(0),2(1),3(2),4(3),5(4)
 }
 console.log(arr);


 let sum = arr.reduce((prev,curr) => {
    return prev + curr
 });
 console.log("sum = ",sum);

 let factorial = arr.reduce((prev,curr) => {
    return prev * curr
 });
 console.log("factorial =" , factorial);*/