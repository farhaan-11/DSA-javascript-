
var StockSpanner = function() {
    this.stack  = [] 

};

/** 
 * @param {number} price
 * @return {number}
 */
StockSpanner.prototype.next = function(price) {
    
    let count  = 0
     this.stack.push(price)
    let j = this.stack.length -1

    while(j>=0 && this.stack[j]<=price){
        count++
        j--
    }
   

    return count
};

/** 
 * Your StockSpanner object will be instantiated and called as such:
 * var obj = new StockSpanner()
 * var param_1 = obj.next(price)
 */