import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { ConsentService } from './consent.service';

describe('ConsentService', () => {
  let service: ConsentService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(ConsentService);
  });

  it('starts with an unknown decision when nothing is stored', () => {
    expect(service.state()).toBeNull();
    expect(service.hasConsent()).toBe(false);
  });

  it('persists acceptance and restores it on a fresh instance', () => {
    service.accept();
    expect(service.hasConsent()).toBe(true);
    expect(localStorage.getItem('app-consent')).toBe('granted');
    expect(new ConsentService().state()).toBe('granted');
  });

  it('persists a decline', () => {
    service.decline();
    expect(service.hasConsent()).toBe(false);
    expect(localStorage.getItem('app-consent')).toBe('denied');
    expect(new ConsentService().state()).toBe('denied');
  });

  it('allows the decision to be withdrawn by resetting it', () => {
    service.accept();
    service.reset();
    expect(service.state()).toBeNull();
    expect(localStorage.getItem('app-consent')).toBeNull();
  });
});
