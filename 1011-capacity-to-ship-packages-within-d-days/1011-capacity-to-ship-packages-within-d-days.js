/**
 * @param {number[]} weights
 * @param {number} days
 * @return {number}
 */

 function daysCount(weights, cap){
    let count=0;
    let prefix =0

    for(let i=0; i<weights.length; i++){
        prefix = prefix+weights[i]
        if(prefix>cap){
            count++
            prefix = weights[i]
        }
    }
    if(prefix>0){
        count ++
    }

    return count
 }
var shipWithinDays = function(weights, days) {
    
    let minCap= Math.max(...weights)
    let maxCap=0;
    let ans=0
    for(let i=0; i<weights.length; i++){
        maxCap+=weights[i]
    }

    while(minCap<=maxCap){

        let mid = Math.floor((minCap+maxCap)/2)

        let count = daysCount(weights,mid)

        if(count<=days){
            ans=mid
            maxCap = mid -1

        }else{
            minCap = mid + 1
        }
    }

    return ans
};