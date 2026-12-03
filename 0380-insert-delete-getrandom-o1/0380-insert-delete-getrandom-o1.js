
var RandomizedSet = function() {
    this.arr=[]
    this.map={}
};

/** 
 * @param {number} val
 * @return {boolean}
 */
RandomizedSet.prototype.insert = function(val) {
    if(this.map[val] !== undefined) return false
    this.arr.push(val)
    this.map[val]=this.arr.length - 1
    return true
};

/** 
 * @param {number} val
 * @return {boolean}
 */
RandomizedSet.prototype.remove = function(val) {
    if(this.map[val] == undefined) return false

    let idx = this.map[val]

    
    this.arr[this.arr.length - 1]

    let  removeEl = this.arr[idx];

    this.arr[idx] = this.arr[this.arr.length - 1]

    this.arr[this.arr.length - 1] = removeEl

    this.map[this.arr[idx]] = idx 

    delete this.map[val]

    this.arr.pop()

    return true

};

/**
 * @return {number}
 */
RandomizedSet.prototype.getRandom = function() {
    if(this.arr.length==0) return false

    let randomIdx = Math.floor(Math.random() * this.arr.length)

    return this.arr[randomIdx]
};

/** 
 * Your RandomizedSet object will be instantiated and called as such:
 * var obj = new RandomizedSet()
 * var param_1 = obj.insert(val)
 * var param_2 = obj.remove(val)
 * var param_3 = obj.getRandom()
 */