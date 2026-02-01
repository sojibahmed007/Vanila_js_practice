let nums = [1,2,3,1,4,2,5,3];
// Function to remove duplicates from an array
function removeDuplicates(arr) {
    let uniqueNums = [];
    for (let i = 0; i < arr.length; i++) {
        if (!uniqueNums.includes(arr[i])) {
            uniqueNums.push(arr[i]);
        }
    }
    return uniqueNums;
}
let uniqueArray = removeDuplicates(nums);
console.log("Array after removing duplicates:", uniqueArray); // Output: Array after removing duplicates: [1, 2, 3, 4, 5]SoJiB2002