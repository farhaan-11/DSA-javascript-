/**
 * @param {string} s
 * @return {string}
 */
var frequencySort = function(s) {
    
    let freq={}
    for(let i=0; i<s.length; i++){
        if(freq[s[i]]){
            freq[s[i]]++
        }else{
            freq[s[i]]=1
        }
    }

    let str=''

    const sorted = Object.entries(freq).sort((x, y) => y[1] - x[1]);

    for(let i=0; i<sorted.length; i++){

        let el=sorted[i]

        let j=0;

        while(j<el[1]){
            str+=el[0]
            j++
        }
    }

    return str
};