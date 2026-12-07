/**
 * @param {number} target
 * @param {number[]} nums
 * @return {number}
 */
var minSubArrayLen = function(target, nums) {
    let length = Infinity
    let prefix=0;
    let i=0;
    let j=0;

    while(j<nums.length){
        prefix+=nums[j]

        while(target<=prefix){
            length = Math.min(j-i+1, length)

            prefix = prefix - nums[i]
            i++
        }
        j++
    }

    if(length ==  Infinity) return 0

    return length
};