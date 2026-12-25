import { CommonModule } from '@angular/common';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { beforeEach, describe, expect, it } from 'vitest';
import { CategoriesComponent } from './categories.component';
import { TranslatePipe } from '../i18n/translate.pipe';
import { IconComponent } from '../icon/icon.component';

describe('CategoriesComponent', () => {
  let component: CategoriesComponent;
  let fixture: ComponentFixture<CategoriesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonModule, ReactiveFormsModule, TranslatePipe],
      declarations: [CategoriesComponent, IconComponent],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();

    fixture = TestBed.createComponent(CategoriesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show a green alert after a successful update', () => {
    component.msg = 'it is updated';
    component.success = true;
    fixture.detectChanges();
    const alert = (fixture.nativeElement as HTMLElement).querySelector('.alert');
    expect(alert?.className).toContain('alert-success');
  });

  it('should show icon-only action buttons with accessible labels', () => {
    component.categories = [{ id: 1, name: 'Food', notes: '', user: 1 } as any];
    fixture.detectChanges();
    const buttons = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('button[aria-label]'))
      .filter(b => ['Edit', 'Delete', 'User', 'Expenses'].includes(b.getAttribute('aria-label') || ''));
    const labels = buttons.map(b => b.getAttribute('aria-label'));
    expect(labels).toContain('Edit');
    expect(labels).toContain('Delete');
    expect(labels).toContain('User');
    expect(labels).toContain('Expenses');
    for (const button of buttons) {
      expect(button.querySelector('app-icon .app-icon')).toBeTruthy();
    }
  });

  it('should show a red alert on failure', () => {
    component.msg = 'sorry, the update was not successful!';
    component.success = false;
    fixture.detectChanges();
    const alert = (fixture.nativeElement as HTMLElement).querySelector('.alert');
    expect(alert?.className).toContain('alert-danger');
  });
});
