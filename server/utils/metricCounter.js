export class MetricCounter {
  constructor() { this.counts = new Map(); }
  inc(name, by = 1) { this.counts.set(name, (this.counts.get(name) || 0) + by); }
  get(name) { return this.counts.get(name) || 0; }
  snapshot() { return Object.fromEntries(this.counts.entries()); }
}
