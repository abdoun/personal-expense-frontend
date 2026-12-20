import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';
import { ConsentService } from '../consent.service';
import { TranslatePipe } from '../i18n/translate.pipe';
import { ConsentBannerComponent } from './consent.component';

describe('ConsentBannerComponent', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [TranslatePipe],
      providers: [provideRouter([])],
      declarations: [ConsentBannerComponent]
    }).compileComponents();
  });

  it('shows the banner while the decision is unknown', async () => {
    const fixture = TestBed.createComponent(ConsentBannerComponent);
    fixture.detectChanges();
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('.consent-banner')).toBeTruthy();
    expect(root.textContent).toContain('Accept');
    expect(root.textContent).toContain('Decline');
  });

  it('hides after accepting and persists the decision', async () => {
    const fixture = TestBed.createComponent(ConsentBannerComponent);
    fixture.detectChanges();
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const accept = Array.from(root.querySelectorAll('button'))
      .find(b => b.textContent?.trim() === 'Accept') as HTMLButtonElement;
    accept.click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(root.querySelector('.consent-banner')).toBeNull();
    expect(TestBed.inject(ConsentService).hasConsent()).toBe(true);
  });

  it('hides after declining without granting consent', async () => {
    const fixture = TestBed.createComponent(ConsentBannerComponent);
    fixture.detectChanges();
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const decline = Array.from(root.querySelectorAll('button'))
      .find(b => b.textContent?.trim() === 'Decline') as HTMLButtonElement;
    decline.click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(root.querySelector('.consent-banner')).toBeNull();
    expect(TestBed.inject(ConsentService).hasConsent()).toBe(false);
  });
});
