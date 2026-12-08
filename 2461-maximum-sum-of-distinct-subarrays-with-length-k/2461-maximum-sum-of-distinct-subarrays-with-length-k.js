/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maximumSubarraySum = function(nums, k) {
    
    let set =  new Set()

    let maxsum = 0;

    let i=0; let j=0;
    let sum=0;

    while(j<nums.length){

        while(set.has(nums[j])){
            set.delete(nums[i])
              sum-=nums[i]
            i++
        }
        set.add(nums[j])
        sum+=nums[j]

        if(set.size > k){
            set.delete(nums[i])
              sum-=nums[i]
            i++
        }

        if(set.size == k){
            
            maxsum = Math.max(maxsum,sum)
        }
        j++
    }

    return maxsum
};