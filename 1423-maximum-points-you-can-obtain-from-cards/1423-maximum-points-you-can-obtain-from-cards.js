/**
 * @param {number[]} cardPoints
 * @param {number} k
 * @return {number}
 */
var maxScore = function(cardPoints, k) {
    if(k==1){
        return Math.max(cardPoints[0],cardPoints[cardPoints.length-1])
    }
    if(k==cardPoints.length){
        let sum=0;
        for(let i=0; i<k; i++){
            sum+=cardPoints[i]
        }
        return sum
    }

    let maxSum=0;
    let sum=0;

    let i=0; let j=cardPoints.length-1

    while(i<k){
        sum+=cardPoints[i]
        if(i+1==k){
            break
        }
        i++
    }

    maxSum=Math.max(sum,maxSum)

    while(cardPoints.length - k <=j){
            sum-=cardPoints[i]
            sum+=cardPoints[j]
             maxSum=Math.max(sum,maxSum)
             i--
             j--
    }

    return maxSum
};