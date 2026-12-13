import { CommonModule } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';
import { HomeComponent } from './home.component';
import { TranslatePipe } from '../i18n/translate.pipe';

describe('HomeComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonModule, RouterModule, TranslatePipe],
      declarations: [HomeComponent]
    }).compileComponents();
  });

  it('should render the welcome heading and GitHub link', async () => {
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('Personal Expense');
    expect(el.querySelector('a[href*="github.com/abdoun/personal-expense-frontend"]')).toBeTruthy();
    expect(el.textContent).toContain('exercise in Angular and Symfony');
    expect(el.textContent).toContain('Demo version');
  });
});
