/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
var arrayChange = function(nums, operations) {
    
    let map =  new Map()
    for(let i=0; i<nums.length; i++){
        map.set(nums[i],i)
    }

    for(let i=0; i<operations.length; i++){
        let key = operations[i][0]
        let val = operations[i][1]

        if(map.has(key)){
            let idx=map.get(key)
            map.delete(key)
            nums[idx]=val
            map.set(nums[idx],idx)
        }
    }
    return nums
};