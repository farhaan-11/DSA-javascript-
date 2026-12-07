/**
 * @param {number[]} height
 * @return {number}
 */
var trap = function(height) {
    
    let totalWater=0;
    let leftMax=new Array(height.length).fill(0)
    let rightMax=new Array(height.length).fill(0)

    leftMax[0]=height[0]
    rightMax[height.length-1] = height[height.length-1]

    //  left max ---

    for(let i=1; i<height.length; i++){
        leftMax[i]=Math.max(leftMax[i-1],height[i])
    }
    // right max--
     for(let i=height.length-2; i>=0; i--){
        rightMax[i]=Math.max(rightMax[i+1],height[i])
    }

    for(let i=0; i<height.length; i++){
        totalWater += Math.min(leftMax[i],rightMax[i]) - height[i]
    }

    return totalWater
};