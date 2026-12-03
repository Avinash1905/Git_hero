export class LRUCache {
  constructor(capacity = 100) { this.capacity = Math.max(1, capacity); this.map = new Map(); }
  get(key) {
    if (!this.map.has(key)) return undefined;
    const val = this.map.get(key); this.map.delete(key); this.map.set(key, val); return val;
  }
  set(key, val) {
    if (this.map.has(key)) this.map.delete(key);
    else if (this.map.size >= this.capacity) this.map.delete(this.map.keys().next().value);
    this.map.set(key, val);
  }
}
