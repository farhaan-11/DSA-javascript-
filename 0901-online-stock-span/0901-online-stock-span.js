
var StockSpanner = function() {
    this.stack  = [] 

};

/** 
 * @param {number} price
 * @return {number}
 */
StockSpanner.prototype.next = function(price) {
    
    // let count  = 0
    //  this.stack.push(price)
    // let j = this.stack.length -1

    // while(j>=0 && this.stack[j]<=price){
    //     count++
    //     j--
    // }
   

    // return count

    let span = 1

     while(this.stack.length>0 && this.stack[this.stack.length - 1][0]<=price){
        span = this.stack[this.stack.length - 1][1] + span 
        this.stack.pop()
    }

    this.stack.push([price,span])

    return span
};

/** 
 * Your StockSpanner object will be instantiated and called as such:
 * var obj = new StockSpanner()
 * var param_1 = obj.next(price)
 */