/**
 * @param {number[]} arr
 * @return {number}
 */
var sumSubarrayMins = function(arr) {
    
    let left = new Array(arr.length).fill(-1)
    let right = new Array(arr.length).fill(arr.length)

    let stack = []

    for(let i=0; i<arr.length; i++){

        while(stack.length>0 && arr[stack[stack.length-1]]>=arr[i]){
            right[stack[stack.length-1]]=i
            stack.pop()
        }
        left[i]=stack.length>0?stack[stack.length-1]:-1
        stack.push(i)
    }
    console.log("left",left)
    console.log("right",right)
let ans=0
    const MOD = 1e9 + 7
    for(let i=0; i<arr.length; i++){
        let l= i-left[i]
        let r = right[i]-i
        ans = (ans + l * r * arr[i]) % MOD
    }
    return ans
};