/**
 * @param {number[]} nums
 * @return {number}
 */
var longestConsecutive = function(nums) {
    if(nums.length==0) return 0
    let set= new Set(nums)
    let finalLength=0;
    for(const number of set){

        let num = number 

        let length =0

       if(set.has(num -1)){
        continue
       }
        while(set.has(num)){
            length++
            num=num+1
        
       }
        

        finalLength = Math.max(finalLength,length)
    }

    return finalLength;
};