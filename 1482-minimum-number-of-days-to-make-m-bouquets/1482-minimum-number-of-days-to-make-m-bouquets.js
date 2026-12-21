/**
 * @param {number[]} bloomDay
 * @param {number} m
 * @param {number} k
 * @return {number}
 */

function findDays(bloomDay,m,k,days){
    let adjacentCount =0;
    let boque = 0

    for(let i=0; i<bloomDay.length; i++){

        if(bloomDay[i]<=days){
            adjacentCount++
        }else{
            adjacentCount=0
        }

        if(adjacentCount==k){
            boque++
            adjacentCount=0
        }

        if(boque==m){
            return true
        }
    }
    return false
}

var minDays = function(bloomDay, m, k) {
    let min = Math.min(...bloomDay)
    let max = Math.max(...bloomDay)

    let minDays =-1;
    while(min<=max){

        let days = Math.floor((min+max)/2)

        let check = findDays(bloomDay,m,k,days)

        if(check){
           minDays = days
           max = days-1 
        }else{
            min = days + 1
        }
    }

    return minDays
};