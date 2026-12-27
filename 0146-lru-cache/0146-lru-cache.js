/**
 * @param {number} capacity
 */
var LRUCache = function(capacity) {
    this.capacity = capacity;
    this.map = new Map(); // key -> node

    // Dummy nodes
    this.head = { key: 0, value: 0, prev: null, next: null };
    this.tail = { key: 0, value: 0, prev: null, next: null };
    this.head.next = this.tail;
    this.tail.prev = this.head;
};

// Node ko list se nikalo
LRUCache.prototype.remove = function(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
};

// Node ko tail se just pehle lagao (most recent)
LRUCache.prototype.addToEnd = function(node) {
    const last = this.tail.prev;
    last.next = node;
    node.prev = last;
    node.next = this.tail;
    this.tail.prev = node;
};

/** 
 * @param {number} key
 * @return {number}
 */
LRUCache.prototype.get = function(key) {
    const node = this.map.get(key);
    if (!node) return -1;

    this.remove(node);
    this.addToEnd(node);
    return node.value;
};

/** 
 * @param {number} key 
 * @param {number} value
 * @return {void}
 */
LRUCache.prototype.put = function(key, value) {
    const existing = this.map.get(key);

    // Key pehle se hai: value update karo, end par le jao
    if (existing) {
        existing.value = value;
        this.remove(existing);
        this.addToEnd(existing);
        return;
    }

    // Cache full hai: sabse purana hatao
    if (this.map.size === this.capacity) {
        const lru = this.head.next;
        this.remove(lru);
        this.map.delete(lru.key);
    }

    const node = { key, value, prev: null, next: null };
    this.map.set(key, node);
    this.addToEnd(node);
};

/** 
 * Your LRUCache object will be instantiated and called as such:
 * var obj = new LRUCache(capacity)
 * var param_1 = obj.get(key)
 * obj.put(key,value)
 */