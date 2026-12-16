/**
 * @param {number[]} arr
 * @return {boolean}
 */
var uniqueOccurrences = function(arr) {
    let freq = {}

    for(let i=0; i<arr.length; i++){
        if(freq[arr[i]]){
            freq[arr[i]]++
        }else{
            freq[arr[i]]=1
        }
    }

    let nums =Object.values(freq)
    let map = {}
    for(let i=0; i<nums.length; i++){
        if(map[nums[i]]){
            return false
        }else{
            map[nums[i]]=1
        }
    }
    return true
};