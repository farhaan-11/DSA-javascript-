/**
 * @param {number[]} nums
 * @return {number[]}
 */
var nextGreaterElements = function(nums) {
    
    let i=0;
    let n=nums.length;

    let result = new Array(n).fill(-1)

    let stack = []

    while(i<2*n){
        let j= i% n
        while(stack.length>0 && nums[j]>nums[stack[stack.length - 1]]){
            result[stack.pop()] = nums[j]
            
        }
        stack.push(j)
        i++
    }
    return result
};