//Max number in array
let number=[11,4,3,2,5,6];
let maxNumber=Math.max(...number);
//Min number in array

function findmin(num){
let min=num[0];
for(let n of num){
    if(n<min){
        min=n;
    }
}
return min;
}
console.log("Max number in array is:",maxNumber);
console.log("Min number in array is:",findmin(number));