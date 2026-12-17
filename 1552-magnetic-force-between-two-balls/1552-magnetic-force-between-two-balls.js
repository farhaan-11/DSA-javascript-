/**
 * @param {number[]} position
 * @param {number} m
 * @return {number}
 */
 function placeBall(arr,m,force){
    let prev =0;
    let ball = 1

    for(let i=1; i<arr.length; i++){

        if(arr[i]-arr[prev]>=force){
            prev = i
            ball++
            if(ball==m){
                return true
            }
        }
    }
    return false
 }
var maxDistance = function(position, m) {
    
    position.sort((a,b)=>a-b)
    let minForce = 1
    let maxForce = position[position.length - 1] - position[0]

    let force =1
    while(minForce<=maxForce){
        let mid = Math.floor((minForce+maxForce)/2)

        let canPlace = placeBall(position,m,mid)
        if(canPlace){
            force = mid
            minForce = mid+1
        }else{
            maxForce=mid-1
        }
    }
    return force
};