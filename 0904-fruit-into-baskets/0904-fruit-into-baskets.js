/**
 * @param {number[]} fruits
 * @return {number}
 */
var totalFruit = function(fruits) {
    if(fruits.length == 1) return 1
    let totalFruit = 0;
    let basket = 0;
    let map = new Map()

    let i=0; let j=0;

    while(j<fruits.length){

       
          map.set(fruits[j],j)
            
            
       

        if(map.size>2){
            while(fruits[i]==fruits[j-1]){
                i++
            }
          let idx = map.get(fruits[i]) + 1
        
            map.delete(fruits[i])
          
            
            
            i=idx
        }

        if(2 >= map.size){
            totalFruit = Math.max(j-i+1,totalFruit)
        }

        j++
    }

    return totalFruit
};