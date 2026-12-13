/**
 * @param {string} path
 * @return {string}
 */
var simplifyPath = function(path) {
    
    let str = path.split("/")

    let i=0;

    let stack = []

    while(i<str.length){

        if(str[i] == "." || str[i]==""){
            i++
            continue ;
        }

        if(str[i] == ".."){
            stack.pop();
            i++
            continue
        }
        let path = "/" + str[i]
        stack.push(path)
        i++
    }

    if(stack.length==0){
        return "/"
    }

    return stack.join("")
};