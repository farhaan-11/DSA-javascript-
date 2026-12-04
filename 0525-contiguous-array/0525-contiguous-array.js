/**
 * @param {number[]} nums
 * @return {number}
 */
var findMaxLength = function(nums) {
    
    let result =0;
    let diff=0;
    let map={}
    map[diff]=-1
     for(let i=0; i<nums.length; i++){

        if(nums[i]==0){
            diff+=-1
        }else{
            diff+=1
        }

        if(map[diff]!=undefined){
            let storedIdx=map[diff]
            result= Math.max(result,(i-storedIdx))
        }else{
            map[diff]=i
        }
     }
     return result
};