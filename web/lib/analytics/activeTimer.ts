/**
 * Reliable Active Study Timer.
 * Counts active study time ONLY when:
 *  - Page/app is visible
 *  - Window is focused
 *  - Student is not idle (no interaction within idleThresholdMs, default 60s)
 */
export class ActiveStudyTimer {
  private readonly idleThresholdMs: number;
  private isVisible = true;
  private isFocused = true;
  private lastInteractionAt: number;
  private lastTickAt: number;
  private accumulatedMs = 0;

  constructor(options?: { idleThresholdMs?: number; now?: number; isVisible?: boolean; isFocused?: boolean }) {
    this.idleThresholdMs = options?.idleThresholdMs ?? 60_000;
    const now = options?.now ?? Date.now();
    this.lastInteractionAt = now;
    this.lastTickAt = now;
    this.isVisible = options?.isVisible ?? true;
    this.isFocused = options?.isFocused ?? true;
  }

  public isActive(now: number = Date.now()): boolean {
    if (!this.isVisible || !this.isFocused) return false;
    return now - this.lastInteractionAt < this.idleThresholdMs;
  }

  public tick(now: number = Date.now()): void {
    const elapsed = Math.max(0, now - this.lastTickAt);
    if (elapsed > 0 && this.isVisible && this.isFocused) {
      // Only count up to the idle cutoff boundary if the user became idle mid-interval
      const idleDeadline = this.lastInteractionAt + this.idleThresholdMs;
      if (this.lastTickAt < idleDeadline) {
        const activeEnd = Math.min(now, idleDeadline);
        const activeDelta = Math.max(0, activeEnd - this.lastTickAt);
        this.accumulatedMs += activeDelta;
      }
    }
    this.lastTickAt = now;
  }

  public recordInteraction(now: number = Date.now()): void {
    this.tick(now);
    this.lastInteractionAt = now;
  }

  public setVisibility(visible: boolean, now: number = Date.now()): void {
    this.tick(now);
    this.isVisible = visible;
    if (visible) {
      this.lastInteractionAt = now;
    }
  }

  public setFocus(focused: boolean, now: number = Date.now()): void {
    this.tick(now);
    this.isFocused = focused;
    if (focused) {
      this.lastInteractionAt = now;
    }
  }

  public consumeAccumulatedSeconds(now: number = Date.now()): number {
    this.tick(now);
    const wholeSeconds = Math.floor(this.accumulatedMs / 1000);
    if (wholeSeconds > 0) {
      this.accumulatedMs -= wholeSeconds * 1000;
    }
    return wholeSeconds;
  }

  public peekAccumulatedSeconds(now: number = Date.now()): number {
    this.tick(now);
    return Math.floor(this.accumulatedMs / 1000);
  }
}
