
class Node{
    constructor(key,value){
        this.key = key
        this.value = value
        this.next = null
    }
}
var MyHashMap = function() {
    this.arr = new Array(1000).fill(null)
};

/** 
 * @param {number} key 
 * @param {number} value
 * @return {void}
 */
MyHashMap.prototype.put = function(key, value) {
    const index = key % 1000;

    // Haalat 1: list khaali hai
    if (this.arr[index] === null) {
        this.arr[index] = new Node(key, value);
        return;
    }

    let curr = this.arr[index];

    while (true) {
        // Haalat 2: key mil gayi, value update
        if (curr.key === key) {
            curr.value = value;
            return;
        }

        // last node par ruk jao
        if (curr.next === null) break;

        curr = curr.next;
    }

    // Haalat 3: key nahi mili, end mein jodo
    curr.next = new Node(key, value);
};

/** 
 * @param {number} key
 * @return {number}
 */
MyHashMap.prototype.get = function(key) {
     const index = key % 1000;
    let curr = this.arr[index];

    while (curr !== null) {
        if (curr.key === key) return curr.value;
        curr = curr.next;
    }

    return -1;
};

/** 
 * @param {number} key
 * @return {void}
 */
MyHashMap.prototype.remove = function(key) {
    const index = key % 1000;
    let curr = this.arr[index];
    let prev = null;

    while (curr !== null) {
        if (curr.key === key) {
            if (prev === null) {
                this.arr[index] = curr.next;   // pehla node hatana hai
            } else {
                prev.next = curr.next;         // beech ya end ka node
            }
            return;
        }

        prev = curr;
        curr = curr.next;
    }
};

/** 
 * Your MyHashMap object will be instantiated and called as such:
 * var obj = new MyHashMap()
 * obj.put(key,value)
 * var param_2 = obj.get(key)
 * obj.remove(key)
 */