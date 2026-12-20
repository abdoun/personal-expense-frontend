import { Injectable, signal } from '@angular/core';
import { Language, translations } from './translations';
import { ConsentService } from '../consent.service';

@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly storageKey = 'app-language';
  private readonly supported: Language[] = ['de', 'en', 'ar', 'tr'];

  private readonly current = signal<Language>('en');
  readonly language = this.current.asReadonly();

  constructor(private readonly consent: ConsentService) {
    // `consent` is assigned by DI when the constructor runs, so resolve the
    // initial language here rather than in a field initializer.
    this.current.set(this.initialLanguage());
    this.applyDocumentSettings();
  }

  /** Translate an English source string into the active language. */
  t(key: string): string {
    const entry = translations[key];
    if (!entry) return key;
    return entry[this.current()] ?? key;
  }

  setLanguage(language: Language): void {
    if (!this.supported.includes(language)) return;
    this.current.set(language);
    this.applyDocumentSettings();
    this.persist();
  }

  /**
   * Store the language preference only after consent for non-essential
   * browser storage has been given (§ 25 TDDDG). Called again on acceptance so
   * a choice made before consenting is retained.
   */
  persist(): void {
    if (!this.consent.hasConsent()) return;
    try {
      localStorage.setItem(this.storageKey, this.current());
    } catch {
      // Storage may be unavailable; the choice still applies for this session.
    }
  }

  /** Remove the language preference when consent is declined or withdrawn. */
  clear(): void {
    try {
      localStorage.removeItem(this.storageKey);
    } catch {
      // Ignore unavailable storage.
    }
  }

  private initialLanguage(): Language {
    if (this.consent.hasConsent()) {
      try {
        const saved = localStorage.getItem(this.storageKey) as Language | null;
        if (saved && this.supported.includes(saved)) return saved;
      } catch {
        // Ignore and fall back to the browser language.
      }
    }
    const browser = (navigator.language || '').split('-')[0].toLowerCase() as Language;
    return this.supported.includes(browser) ? browser : 'en';
  }

  private applyDocumentSettings(): void {
    const language = this.current();
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }
}
