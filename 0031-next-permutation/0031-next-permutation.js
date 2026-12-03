/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var nextPermutation = function(nums) {
    
    let length=nums.length;

    let swap1=-1

    for(let i=length-1; i>=0; i--){
        if(nums[i-1]<nums[i]){
            swap1=i-1
            break;
        }
    }

    if(swap1!=-1){
        let swap2=swap1

        for(let i=length-1; i>=swap1+1; i--){
            if(nums[swap1]<nums[i]){
                swap2=i
                break;
            }
        }

        // swap--

        let temp = nums[swap1]
        nums[swap1]=nums[swap2]
        nums[swap2]=temp

    }

    //  reverse ----
    let i=swap1+1;
    let j= length-1

    while(i<j){
         let temp = nums[i]
        nums[i]=nums[j]
        nums[j]=temp
        i++
        j--
    }

    return nums;
};