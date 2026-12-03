export class CircuitBreaker {
  constructor(threshold = 3, resetMs = 5000) {
    this.threshold = threshold; this.resetMs = resetMs;
    this.failures = 0; this.state = 'CLOSED'; this.openedAt = 0;
  }
  canExecute(now = Date.now()) {
    if (this.state === 'OPEN' && now - this.openedAt >= this.resetMs) { this.state = 'HALF_OPEN'; return true; }
    return this.state !== 'OPEN';
  }
  recordSuccess() { this.failures = 0; this.state = 'CLOSED'; }
  recordFailure(now = Date.now()) {
    this.failures += 1;
    if (this.failures >= this.threshold) { this.state = 'OPEN'; this.openedAt = now; }
  }
}
