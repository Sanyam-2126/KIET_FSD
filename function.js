// function greet(){ // parameter in the round bracace
//     console.log("Hello");
// }
// greet();
// function add(a,b){
//     console.log(a+b);
// }
// add(2,3); // argument in the round bracace


// let arr= [1,2,3,4,5,6,7,8,9];
// arr.forEach((element)=>{if(element%2==0){
//     console.log(element);
// }})


// function greet(name){
//     console.log("hello"+name);
//     console.log("hello"+name);
// }
// greet("kietians")


// const factorial=function(n)
// {
//     if(n==1 || n==0)
//         return 1;
//     else return n*factorial(n-1);
// }
// console.log(factorial(5))


// function sum(n){
//     if(n==1) return 1;
//     else n+sum(n-1);
// }


// function sum(n){
//     let ans=0;
//     for( let i=1; i<=n; i++){
//         ans=ans+i;
// }
// return ans;
// }
// const sums=function(n){
//     if(n==1) return 1;
//     else return n+sums(n-1);
// }
// console.log(sum(15))
// console.log(sums(15))


// const sales="Toyota";
// function Types(name){
//     return name==="Honda"?name:"Sorry";
// }
// const car={mycar:"saturn",getcar:Types("Honda"),special:sales};
// console.log(car.mycar);
// console.log(car.getcar);
// console.log(car.special);


// const student={name:"Rom", age:21,hobby:"Cricket"};
// for(const key in student){
//     console.log(student[key]);
// }


// const colors = ["Red","Green","Blue"];
// for(const key in colors){
//     console.log(key,colors[key])
// }


// const fruits=["Mango","Banana","Litchi"];
// for(const fruit of fruits)
// {
//     console.log(fruit);
// }

// // There are 6 types of loops exist in javascript : for, while, do-while, for in, for of.

// // for(const char of "Javascript"){
// //     console.log(char);
// // }


// const message="Javascript"
// let count= 0;
// for(const char of message){
//     if(char==="a" || char==="e"|| char==="o" || char==="i"|| char==="u" ){
//         count++
//     }
// }
// console.log(count)



const colors= ["Red", "Yellow", "Blue"];
for(const[index,color] of colors.entries())
{
    console.log(index,color);
}