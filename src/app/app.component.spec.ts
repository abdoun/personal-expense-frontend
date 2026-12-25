import { CommonModule } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { provideRouter, RouterModule } from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';
import { AppComponent } from './app.component';
import { AuthService } from './auth.service';
import { ConsentService } from './consent.service';
import { ConsentBannerComponent } from './consent/consent.component';
import { IconComponent } from './icon/icon.component';
import { TranslatePipe } from './i18n/translate.pipe';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonModule, RouterModule, TranslatePipe],
      providers: [provideRouter([])],
      declarations: [AppComponent, ConsentBannerComponent, IconComponent]
    }).compileComponents();
    TestBed.inject(AuthService).clear();
    sessionStorage.removeItem('demo-notice-dismissed');
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should have the expected title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance.title).toBe('Personal Expense');
  });

  it('should render the navigation brand', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.navbar-brand')?.textContent).toContain('Personal Expense');
    expect(compiled.querySelector('.navbar-brand app-icon')).toBeTruthy();
    expect(compiled.querySelector('.navbar-brand .badge')?.textContent).toContain('Demo version');
  });

  it('should allow dismissing the demo warning across the app', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('.alert-warning')).toBeTruthy();

    const close = root.querySelector('.alert-warning .btn-close') as HTMLButtonElement;
    close.click();
    fixture.detectChanges();
    expect(root.querySelector('.alert-warning')).toBeNull();
    expect(sessionStorage.getItem('demo-notice-dismissed')).toBe('1');

    const reopened = TestBed.createComponent(AppComponent);
    reopened.detectChanges();
    expect((reopened.nativeElement as HTMLElement).querySelector('.alert-warning')).toBeNull();
  });

  it('should show the author name and website in the footer', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    const footer = (fixture.nativeElement as HTMLElement).querySelector('footer')?.textContent ?? '';
    expect(footer).toContain('Abdullah Alaswad');
    expect(footer).toContain('www.abdullah-alaswad.link');
  });

  it('should link to the privacy notes and imprint in the footer', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    const footer = (fixture.nativeElement as HTMLElement).querySelector('footer') as HTMLElement;
    const links = Array.from(footer.querySelectorAll('a'));

    const privacy = links.find(a => a.textContent?.trim() === 'Privacy notes');
    expect(privacy).toBeTruthy();
    expect(privacy?.getAttribute('href')).toContain('/privacy');

    const imprint = links.find(a => a.textContent?.trim() === 'Imprint');
    expect(imprint).toBeTruthy();
    expect(imprint?.getAttribute('href')).toBe('https://abdullah-alaswad.link/impressum');
  });

  it('should let the user reopen privacy settings from the footer', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    const footer = (fixture.nativeElement as HTMLElement).querySelector('footer') as HTMLElement;
    expect(footer.textContent).toContain('Privacy settings');

    const consent = TestBed.inject(ConsentService);
    consent.accept();
    const button = Array.from(footer.querySelectorAll('button'))
      .find(b => b.textContent?.trim() === 'Privacy settings') as HTMLButtonElement;
    button.click();

    expect(consent.state()).toBeNull();
  });

  it('should show only public links when logged out', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    const links = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('.navbar-nav a'))
      .map(a => a.textContent?.trim());
    expect(links).toEqual(['Home', 'Login', 'Sign up', 'Contact']);
  });

  it('should hide Sign up when logged in', async () => {
    const payload = btoa(JSON.stringify({ sub: 1 })).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    TestBed.inject(AuthService).storeToken(`header.${payload}.signature`);

    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    const links = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('.navbar-nav a'))
      .map(a => a.textContent?.trim());
    expect(links).toContain('My account');
    expect(links).not.toContain('Sign up');
    expect(links).not.toContain('Login');
  });
});
