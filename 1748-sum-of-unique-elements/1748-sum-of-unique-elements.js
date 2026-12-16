/**
 * @param {number[]} nums
 * @return {number}
 */
var sumOfUnique = function(nums) {
    
    let map =new Map()
    let sum =0;

    for(let i=0; i<nums.length; i++){
        if(map.has(nums[i])){
            let val = map.get(nums[i])
            val++
            map.set(nums[i],val)
        }else{
            
            map.set(nums[i],1)
        }
    }
   for(let [key, val] of map){
     
        if(map.get(key)==1){
           
            sum+=key
        }
    }
    return sum
};