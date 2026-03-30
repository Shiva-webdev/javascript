// let movies = [
//  {movieName: 'Movie A', movieHero: 'Hero A', movieGenre: 'Action', releaseDate: '2020-01-15'}, 
//  {movieName: 'Movie B', movieHero: 'Hero B', movieGenre: 'Drama', releaseDate: '2019-06-10'}, 
//  {movieName: 'Movie C', movieHero: 'Hero C', movieGenre: 'Comedy', releaseDate: '2021-12-25'}, 
//  {movieName: 'Movie D', movieHero: 'Hero D', movieGenre: 'Horror', releaseDate: '2018-04-05'} // fixed date
// ];
// function sortmoviesdate(arr){
//     return arr.sort((a,b)=>{
//         return new Date(a.releaseDate) - new Date(b.releaseDate)
//     })
// }
// let sortmovies=sortmoviesdate(movies);
// console.log(sortmovies)



// method overriding

// class parent{
//     constructor(name){
//         this.name=name;

//     }
//     display(){
//   console.name=("parent name " +this.name);
//     }
// }


// // 1. write a JavaScript program to print difference between biggest and smallest number of an 
// // array

// let arr=[10,20,30,29,40]
// let max =arr[0]
// let min=arr[0]

// for(let i=1;i<arr.length;i++){
//     if(arr[i]>max)max=arr[i];
//     if(arr[i]<min)min=arr[i];
// }
// console.log(max-min);

// let arr = [10, 5, 20, 8, 15];

// function findDifference(a) {
//     let max = Math.max(...a);
//     let min = Math.min(...a);
//     return max - min;
// }

// let result = findDifference(arr);
// console.log("Difference:", result);

// 2.Write a JavaScript program to find the average of elements in an array of numbers.

// let arr=[2,20,10,3,5,6]
// function averagesum(a){
//     let sum=0;
//     for(let i=0;i<a.length;i++){
//         sum+=a[i];
//     }
//     return sum/a.length;
// }
// let avg=  averagesum(arr);
// console.log(avg)

// 3.Write a JavaScript program to print sum of even numbers from given array
// let arr=[2,4,6,3,1,5]
// function evennumber(a){
//     let sum=0;
//    for(let i=0;i<a.length;i++){
//     if(a[i]%2==0){
//         sum+=a[i];
//     }
     
//    }
//    console.log(sum) 
// }
// evennumber(arr)

// 4. Write a JavaScript program to count number of duplicates elements of an array
// let arr =[1,2,3,4,2,5,3]
// function duplicate(a){
//     let dup=0;
//     for(let i=0;i<a.length;i++){
//         for(let j=i+1;j<a.length;j++){
//             if(a[i]==a[j]){
//              dup++;
//              break;
//             }
//         }
//     }
//     console.log(dup)
// }
// duplicate(arr)

// 5. Write a JavaScript program to create array of even numbers from give array

// let arr=[1,2,3,4,5,6,7]
// function getevennumber(a){
//     let evenarr=[];
//     for (let i = 0; i<a.length; i++) {
//         if (a[i] % 2 == 0) {
//             evenarr.push(a[i]);
//         }
//     }
//         return evenarr;
// }
// let result =getevennumber(arr)
// console.log(result);

// 6. Write a JavaScript program to print running time
// console.time("Execution Time");

// let sum = 0;
// for (let i = 0; i < 1000000; i++) {
//     sum += i;
// }
// console.timeEnd("Execution Time");

// 7. Write a JavaScript program to print student details who got highest marks, create objects 
// using class

class student{
    constructor(name,marks){
        this.name=name;
        this.marks=marks;
    }
}
let s1=new student("ravi",40);
let s2=new student("ram",45);
let s3=new student("shiva",50);
let students=[s1,s2,s3];
  

let max=students[0].marks;



for(let i=0;i<students.length;i++){
    if(students[i].marks>max){
        max=students[i].marks;
    }
}
for(let i=0;i<students.length;i++){
    if(students[i]===max){
        console.log(students[i].name);
        console.log(students[i].marks);
    }
}

