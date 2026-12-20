/**
 * @param {number[]} nums
 * @return {number}
 */
function min(arr) {
    let left = new Array(arr.length).fill(-1)
    let right = new Array(arr.length).fill(arr.length)

    let stack = []

    for (let i = 0; i < arr.length; i++) {

        while (stack.length > 0 && arr[stack[stack.length - 1]] >= arr[i]) {
            right[stack[stack.length - 1]] = i
            stack.pop()
        }
        left[i] = stack.length > 0 ? stack[stack.length - 1] : -1
        stack.push(i)
    }
  
    return [left,right]
}
function max(arr) {
    let left = new Array(arr.length).fill(-1)
    let right = new Array(arr.length).fill(arr.length)

    let stack = []

    for (let i = 0; i < arr.length; i++) {

        while (stack.length > 0 && arr[stack[stack.length - 1]] <= arr[i]) {
            right[stack[stack.length - 1]] = i
            stack.pop()
        }
        left[i] = stack.length > 0 ? stack[stack.length - 1] : -1
        stack.push(i)
    }
    
    return [left,right]
}
var subArrayRanges = function (nums) {
    let [minLeft,minRight]=min(nums)
    let [maxLeft,maxRight]=max(nums)

    let minAns=0;
    let maxAns = 0
    
    for (let i = 0; i < nums.length; i++) {
        let l = i - minLeft[i]
        let r = minRight[i] - i
        minAns = minAns + l * r * nums[i]
    }
      for (let i = 0; i < nums.length; i++) {
        let l = i - maxLeft[i]
        let r = maxRight[i] - i
        maxAns = maxAns + l * r * nums[i]
    }
    return maxAns-minAns

};