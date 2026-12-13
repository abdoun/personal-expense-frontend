import { CommonModule } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';
import { AppComponent } from './app.component';
import { AuthService } from './auth.service';
import { TranslatePipe } from './i18n/translate.pipe';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonModule, RouterModule, TranslatePipe],
      declarations: [AppComponent]
    }).compileComponents();
    TestBed.inject(AuthService).clear();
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
    expect(compiled.querySelector('.navbar-brand svg')).toBeTruthy();
    expect(compiled.querySelector('.navbar-brand .badge')?.textContent).toContain('Demo version');
  });

  it('should show the author name and website in the footer', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    const footer = (fixture.nativeElement as HTMLElement).querySelector('footer')?.textContent ?? '';
    expect(footer).toContain('Abdullah Alaswad');
    expect(footer).toContain('www.abdullah-alaswad.link');
  });

  it('should show Login and Sign up when logged out', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    const links = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('.navbar-nav a'))
      .map(a => a.textContent?.trim());
    expect(links).toContain('Login');
    expect(links).toContain('Sign up');
    const categoriesIndex = links.indexOf('Categories');
    expect(links[categoriesIndex + 1]).toBe('Expenses');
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
