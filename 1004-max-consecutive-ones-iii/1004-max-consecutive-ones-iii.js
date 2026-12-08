/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var longestOnes = function(nums, k) {
    
    let zeroCount = 0;
    let maxLength = 0
    let i=0; 
    let j=0;

    while(j<nums.length){

        if(nums[j]==0){
            zeroCount++
        }

        while(zeroCount>k){
            if(nums[i]==0){
                zeroCount--
            }
            i++
        }

        if(zeroCount<=k){
            maxLength = Math.max(maxLength, j-i+1)
        }
        j++
    }

  return  maxLength
};