/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */



var threeSumClosest = function(nums, target) {
    
    nums.sort((a,b)=>a-b)

    let answer = 0;

    let currentDiff = Infinity

    for(let i=0; i<nums.length -2 ; i++){

        let pairTarget = target - nums[i]

        let left = i+1
        let right = nums.length-1
       while(left<right){
        let sum = nums[left] + nums[right]

        let diff = Math.abs( sum - pairTarget);

        if(currentDiff>diff){
            currentDiff=diff
            answer = sum + nums[i]
        }

        if(sum==pairTarget){
            break
        }else if (sum < pairTarget ){
            left++
        }else{
            right --
        }
    }
    }

    return answer;

};