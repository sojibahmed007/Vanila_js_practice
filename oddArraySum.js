let nums = [1, 2, 3, 4, 5];
let oddsum=0;
for(let i=0;i<nums.length;i++){
if (nums[i] % 2 !== 0) {
        oddsum += nums[i];
    }
}
console.log("Sum of odd numbers:", oddsum); // Output: Sum of odd numbers: 9