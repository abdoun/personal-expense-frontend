import { CommonModule } from '@angular/common';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpTestingController } from '@angular/common/http/testing';
import { Router } from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';
import { AuthService } from '../auth.service';
import { ReportsComponent } from './reports.component';
import { TranslatePipe } from '../i18n/translate.pipe';

const now = new Date();
const currentYear = String(now.getFullYear());
const currentMonth = String(now.getMonth() + 1);
const lastYear = String(now.getFullYear() - 1);

describe('ReportsComponent', () => {
  let component: ReportsComponent;
  let fixture: ComponentFixture<ReportsComponent>;
  let httpMock: HttpTestingController;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonModule, TranslatePipe],
      declarations: [ReportsComponent],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();

    TestBed.inject(AuthService).storeToken(`header.${btoa(JSON.stringify({ sub: 5 }))}.signature`);
    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(ReportsComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
  });

  async function loadWithExpenses(expenses: unknown[]): Promise<void> {
    fixture.detectChanges();
    httpMock.expectOne(req => req.url === '/api/categories/').flush({
      total: 2, limit: 100, offset: 0,
      items: [
        { id: 1, name: 'Food', notes: '', user: 5 },
        { id: 2, name: 'Rent', notes: '', user: 5 }
      ]
    });
    await Promise.resolve();
    httpMock.expectOne(req => req.url === '/api/expenses/').flush({
      total: expenses.length, limit: 100, offset: 0, items: expenses
    });
    await new Promise(resolve => setTimeout(resolve, 0));
    await new Promise(resolve => setTimeout(resolve, 0));
    fixture.detectChanges();
  }

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should default to the current year and month and offer months 1 to 12', async () => {
    await loadWithExpenses([
      { id: 1, qty: -10, date_time: `${currentYear}-${currentMonth.padStart(2, '0')}-01 10:00:00`, notes: 'now', user: 5, category: 1 },
      { id: 2, qty: -20, date_time: `${lastYear}-06-02 10:00:00`, notes: 'older', user: 5, category: 2 }
    ]);

    expect(component.selectedYear).toBe(currentYear);
    expect(component.selectedMonth).toBe(currentMonth);
    const root = fixture.nativeElement as HTMLElement;
    expect((root.querySelector('#yearFilter') as HTMLSelectElement).value).toBe(currentYear);
    expect((root.querySelector('#monthFilter') as HTMLSelectElement).value).toBe(currentMonth);
    expect(component.availableMonths).toEqual(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12']);
    expect(component.totalCount).toBe(1);
    expect(component.totalAmount).toBe(-10);
    expect(component.byYear.map(r => r.label)).toEqual([currentYear, lastYear]);
  });

  it('should scope a selected month to the selected year', async () => {
    await loadWithExpenses([
      { id: 1, qty: -10, date_time: `${lastYear}-03-01 10:00:00`, notes: 'march', user: 5, category: 1 },
      { id: 2, qty: -20, date_time: `${lastYear}-05-02 10:00:00`, notes: 'may', user: 5, category: 2 },
      { id: 3, qty: -30, date_time: `${Number(lastYear) - 1}-03-02 10:00:00`, notes: 'old march', user: 5, category: 1 }
    ]);

    component.onYearChange(lastYear);
    component.onMonthChange('3');
    expect(component.selectedMonthLabel).toBe(`${lastYear}-03`);
    expect(component.totalCount).toBe(1);
    expect(component.totalAmount).toBe(-10);
    expect(component.displayMonth).toBe(`${lastYear}-03`);
  });

  it('should list only the last 12 months for all years', async () => {
    const expenses: unknown[] = [];
    // 15 months across 2015..lastYear (one per month).
    for (let i = 0; i < 15; i++) {
      const d = new Date(Number(lastYear), 10 - i, 5);
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      expenses.push({
        id: i + 1, qty: -10, date_time: `${y}-${m}-05 10:00:00`, notes: '', user: 5, category: 1
      });
    }
    await loadWithExpenses(expenses);
    component.onYearChange('all');

    expect(component.byMonth.length).toBe(12);
    expect(component.monthCategoryRows.length).toBe(12);
    expect(component.byMonth[0].label).not.toBe('2015-12');
    expect(component.byMonth.map(r => r.label)).toEqual(
      Array.from(new Set(component.monthCategoryRows.map(r => r.month))).sort().reverse()
    );
  });
});
