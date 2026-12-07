/**
 * @param {number} target
 * @param {number[]} nums
 * @return {number}
 */
var minSubArrayLen = function(target, nums) {
     let minLength = Infinity;
    let currentSum = 0;
    let i = 0;
    let j = 0;

    while (j < nums.length) {
        currentSum += nums[j];
        while (currentSum >= target) {
            minLength = Math.min(minLength, j - i + 1);
            currentSum -= nums[i];
            i++;
        }
        j++;
    }
    return minLength === Infinity ? 0 : minLength;
    
};