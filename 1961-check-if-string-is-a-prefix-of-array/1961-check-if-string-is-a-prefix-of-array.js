/**
 * @param {string} s
 * @param {string[]} words
 * @return {boolean}
 */
var isPrefixString = function (s, words) {

   
    
   
   let str = ''

    for (let i = 0; i < words.length; i++) {
        str= str + words[i]
       if(str.length<=s.length){
        if(str == s ){
            return true
        }
       }else{
        return false
       }
    }
    return false
};