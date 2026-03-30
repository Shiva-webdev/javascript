// var arr=[5,7,12,30,40,38];
// arr.forEach(multiplywith);

// function multiplywith(q){
//     console.log(q*2);
// }

//  var arr=[5,7,12,30,40,38];
//   varr.forEach((a)=>a*2)
//     console.log(update)



// map
//    var arr=[5,7,12,30,40,38];
//    console.log("original "+arr)
//    var updatedarr=arr.map((a)=>a*2);
//    console.log("updated "+updatedarr);

//   var arr=[5,7,12,30,40,38];

// arr.forEach((a,ind)=>{
//     arr[ind]=a*2
// })
// console.log(arr);

// splice
// let arr=[5,7,12,30,40,38];
// let result= arr.splice(0,2);
// console.log(result)
// console.log(arr)
// slice
// let arr=[5,7,12,30,40,38];
// let result= arr.slice(2,4);
//  console.log(result)
//  console.log(result)



// callback before

// function hello() {
//     setTimeout(() => {
//         console.log("hello world")
//     }, 3000)
// }
// function greet() {
//     console.log("how are you")

// }
// hello()
// greet();


// callback after
function hello(callback) {
    setTimeout(() => {
        console.log("hello world")
         callback()
    }, 3000)
}
function greet() {
    console.log("how are you")

}
hello(greet)
