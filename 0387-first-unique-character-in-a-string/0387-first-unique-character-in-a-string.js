/**
 * @param {string} s
 * @return {number}
 */
var firstUniqChar = function(s) {
    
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

    for(let i=0; i<s.length; i++){
        let val = map.get(s[i])
        if(val == 1){
            return i
        }
    }
    return -1
};