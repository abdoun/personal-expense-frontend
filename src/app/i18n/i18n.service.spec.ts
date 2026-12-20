import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { ConsentService } from '../consent.service';
import { I18nService } from './i18n.service';

describe('I18nService storage consent', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  it('does not write the language preference before consent is given', () => {
    const i18n = TestBed.inject(I18nService);
    i18n.setLanguage('de');

    expect(i18n.language()).toBe('de');
    expect(localStorage.getItem('app-language')).toBeNull();
  });

  it('writes and restores the language preference after consent', () => {
    const consent = TestBed.inject(ConsentService);
    const i18n = TestBed.inject(I18nService);
    consent.accept();
    i18n.setLanguage('tr');

    expect(localStorage.getItem('app-language')).toBe('tr');
    expect(new I18nService(new ConsentService()).language()).toBe('tr');
  });

  it('clears the stored preference when consent is declined', () => {
    const consent = TestBed.inject(ConsentService);
    const i18n = TestBed.inject(I18nService);
    consent.accept();
    i18n.setLanguage('de');
    expect(localStorage.getItem('app-language')).toBe('de');

    consent.decline();
    i18n.clear();
    expect(localStorage.getItem('app-language')).toBeNull();
  });
});
