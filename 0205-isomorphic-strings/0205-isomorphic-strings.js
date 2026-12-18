/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isIsomorphic = function(s, t) {
    let smap={}
   
    let tmap={}
    
   
    for(let i=0; i<s.length; i++){

        if(smap[s[i]]!=undefined){
            let char = smap[s[i]]
            if(t[i]!=char){
                return false
            }
        }else{
            if(tmap[t[i]]!=undefined){
                let char = tmap[t[i]]
            if(char!=s[i]){
                return false
            }
            }
            
            smap[s[i]]=t[i]
            tmap[t[i]] = s[i]

        }
    }
    return true
};