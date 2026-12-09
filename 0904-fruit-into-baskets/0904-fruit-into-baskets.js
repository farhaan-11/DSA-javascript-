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

        if(map.has(fruits[j])){
            let val = map.get(fruits[j])
            val+=1
            map.set(fruits[j],val)
            
            
        }else{
            
            map.set(fruits[j],1)
        }
        

        while(map.size>2){
          let count = map.get(fruits[i]) 
          count-=1
          map.set(fruits[i],count)
          if(count==0){
            map.delete(fruits[i])
          }
            
            
            i++
        }

        if(2 >= map.size){
            totalFruit = Math.max(j-i+1,totalFruit)
        }

        j++
    }

    return totalFruit
};