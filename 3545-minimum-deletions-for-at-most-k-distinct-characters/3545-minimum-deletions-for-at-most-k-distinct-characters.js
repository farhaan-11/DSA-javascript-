/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var minDeletion = function(s, k) {
    
    if(s.length<=k){
        return 0
    }
    let map = new Map()

    for(let i=0; i<s.length; i++){
        if(map.has(s[i])){
            let val = map.get(s[i])
            val++
            map.set(s[i],val)
        }else{
            map.set(s[i],1)
        }
    }
    let arr = [...map]
    arr.sort((a, b) => b[1] - a[1])

    let deleteCount =0;
    while(arr.length>0){

        let [ch,val] = arr[arr.length - 1]
        if(arr.length<=k){
            return deleteCount
        }else{
            deleteCount+=val
            arr.pop()
        }
    }
    return deleteCount
};