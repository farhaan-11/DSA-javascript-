/**
 * @param {number[]} asteroids
 * @return {number[]}
 */
var asteroidCollision = function(asteroids) {
    
    let stack = []
    let j=0;

    while(j<asteroids.length){

        if(asteroids[j]<0){
            //  left direction - collosion

            let currentVal = Math.abs(asteroids[j])

            // if(stack.length>0 &&  stack[stack.length -1]>0){
             while(stack.length>0 && stack[stack.length - 1]<currentVal){
               if(stack[stack.length -1]>0){
                stack.pop()
               }else{
                break;
               }
                
            }

            if(stack.length>0 && stack[stack.length-1] == currentVal ){
                stack.pop();
                j++
                continue 
                
            }   

            if(stack.length>0 && stack[stack.length - 1]>currentVal) {
                j++
                continue ;
            }
            // }

            

            stack.push(asteroids[j])

        }else{
            //  right direction -  no collosion
            stack.push(asteroids[j])
        }
        j++
    }

    return stack
};