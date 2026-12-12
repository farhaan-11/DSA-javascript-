/**
 * @param {string} s
 * @return {string}
 */
var decodeString = function (s) {

    let stack = []

    for (let i = 0; i < s.length; i++) {

        let k = '';
        let string = ''
        if (s[i] == ']') {

            while (stack.length > 0) {
                let ch = stack[stack.length - 1]
                if (ch == '[') {
                    stack.pop()
                    break;
                } else {
                    //  letter hai
                    console.log('char', ch)
                    string = ch + string
                }
                stack.pop()
            }

           
            while (stack.length > 0) {
                if (stack[stack.length - 1] >= '0' && stack[stack.length - 1] <= '9') {
                    // number hai
                    k = stack[stack.length - 1] + k
                    stack.pop()
                }else{
                    break;
                }
            }
            k = Number(k)
            
            for (let j = 0; j < k; j++) {
                for (let k = 0; k < string.length; k++) {
                    stack.push(string[k])
                }
            }
        }

        if (s[i] !== ']') {
            stack.push(s[i])
        }
    }
    const result = stack.join('');
    return result
};