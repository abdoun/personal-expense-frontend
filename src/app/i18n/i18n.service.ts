import { Injectable, signal } from '@angular/core';
import { Language, translations } from './translations';

@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly storageKey = 'app-language';
  private readonly supported: Language[] = ['de', 'en', 'ar', 'tr'];

  private readonly current = signal<Language>(this.initialLanguage());
  readonly language = this.current.asReadonly();

  constructor() {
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
    try {
      localStorage.setItem(this.storageKey, language);
    } catch {
      // Storage may be unavailable (private mode); the choice still applies
      // for the current session.
    }
    this.applyDocumentSettings();
  }

  private initialLanguage(): Language {
    try {
      const saved = localStorage.getItem(this.storageKey) as Language | null;
      if (saved && this.supported.includes(saved)) return saved;
    } catch {
      // Ignore and fall back to the browser language.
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
