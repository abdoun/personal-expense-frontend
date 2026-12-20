import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { PrivacyComponent } from './privacy.component';
import { TranslatePipe } from '../i18n/translate.pipe';

describe('PrivacyComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TranslatePipe],
      declarations: [PrivacyComponent]
    }).compileComponents();
  });

  it('should render the legally required privacy sections', async () => {
    const fixture = TestBed.createComponent(PrivacyComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';

    expect(text).toContain('Privacy notes');
    expect(text).toContain('1. Controller');
    expect(text).toContain('Kammerstr. 104');
    expect(text).toContain('Art. 6(1)(f) GDPR');
    expect(text).toContain('§ 25 TDDDG');
    expect(text).toContain('6. Your rights');
    expect(text).toContain('7. Right to lodge a complaint');
    expect(text).toContain('LDI NRW');
    expect(text).toContain('The German version is the legally binding one');
  });

  it('should expose a mailto contact link', async () => {
    const fixture = TestBed.createComponent(PrivacyComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    const link = (fixture.nativeElement as HTMLElement).querySelector('a[href^="mailto:"]');
    expect(link?.getAttribute('href')).toBe('mailto:info@abdullah-alaswad.link');
  });
});
