/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var subarraysDivByK = function(nums, k) {
    let map={}
    let result=0;
    let sum=0;

    map[0]=1

    for(let i=0; i<nums.length; i++){
        sum+=nums[i]

        let rem = sum % k

        if(rem<0){
            rem+=k
        }

        if(map[rem]){
            result+=map[rem]
            map[rem]++
        }else{
            map[rem]=1
        }
    }

    return result;
};