/**
 * @param {string} s
 * @param {string} p
 * @return {number[]}
 */

function checkMap(map){
    let  values= Object.values(map)

    for(let i=0; i<values.length; i++){

        if(values[i] >0 || values[i]<0){
            return false
        }
    }

    return true
}

var findAnagrams = function(s, p) {
    let map = {}
    for(let i=0; i<p.length; i++){

        if(map[p[i]]!=undefined ){
            map[p[i]]++
        }else{
            map[p[i]]=1
        }
    }

    let i=0;
    let j=0;
    let window = p.length
    let result = []
    while(j<s.length){

        if(map[s[j]]!=undefined ){
            map[s[j]]--
        }

        if(j-i+1 > window){

            if(map[s[i]]!=undefined){
                map[s[i]] ++
            }
            i++
        }

        if(j-i+1 == window){
            let check = checkMap(map)

            if(check){
                
                result.push(i)
            }
        }
        j++
    }

    return result
};