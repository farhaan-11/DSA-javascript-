/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var searchRange = function(nums, target) {
    let result = [-1,-1]
    if(nums.length == 0) return result
    if(nums.length==1 && nums[0]==target){
        return [0,0]
    }

    let i=0;
    let j=nums.length-1;

    // first position----
    while(i<j){

        let mid = Math.floor((i+j)/2)

        if(nums[mid]==target){
            result[0]=mid
            j=mid
        }else if(nums[mid]<target){
            i=mid+1
        }else{
            j=mid-1
        }
    }
    if(i==j && nums[i]==target){
        result[0]=i
    }
    i=0;
  j=nums.length-1
    // second position 
    while(i<=j){

        let mid = Math.floor((i+j)/2)

        if(nums[mid]==target){
            result[1]=mid
            i=mid+1
        }else if(nums[mid]<target){
            i=mid+1
        }else{
            j=mid-1
        }
    }

    return result;
};