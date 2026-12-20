import { Injectable, signal } from '@angular/core';

export type ConsentValue = 'granted' | 'denied';

/**
 * Records the user's decision about non-essential browser storage (§ 25 TDDDG).
 * The decision itself is stored so the banner is not shown on every visit, and
 * can be reset from the footer to change or withdraw it.
 */
@Injectable({ providedIn: 'root' })
export class ConsentService {
  private readonly storageKey = 'app-consent';
  private readonly value = signal<ConsentValue | null>(this.read());

  readonly state = this.value.asReadonly();

  hasConsent(): boolean {
    return this.value() === 'granted';
  }

  accept(): void {
    this.set('granted');
  }

  decline(): void {
    this.set('denied');
  }

  /** Reopen the banner so the decision can be changed or withdrawn. */
  reset(): void {
    this.value.set(null);
    try {
      localStorage.removeItem(this.storageKey);
    } catch {
      // Storage may be unavailable; the in-memory state still resets.
    }
  }

  private set(next: ConsentValue): void {
    this.value.set(next);
    try {
      localStorage.setItem(this.storageKey, next);
    } catch {
      // The choice still applies for the current session.
    }
  }

  private read(): ConsentValue | null {
    try {
      const saved = localStorage.getItem(this.storageKey);
      return saved === 'granted' || saved === 'denied' ? saved : null;
    } catch {
      return null;
    }
  }
}
