import { CommonModule } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { HttpTestingController } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';
import { AuthService } from '../auth.service';
import { CalendarComponent } from './calendar.component';
import { TranslatePipe } from '../i18n/translate.pipe';

describe('CalendarComponent', () => {
  let fixture: ReturnType<typeof TestBed.createComponent<CalendarComponent>>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonModule, TranslatePipe],
      declarations: [CalendarComponent],
      providers: [provideRouter([])]
    }).compileComponents();
    TestBed.inject(AuthService).storeToken(`header.${btoa(JSON.stringify({ sub: 5 }))}.signature`);
    fixture = TestBed.createComponent(CalendarComponent);
    httpMock = TestBed.inject(HttpTestingController);
  });

  it('should select the current month in the dropdown by default', async () => {
    fixture.detectChanges();
    httpMock.expectOne(req => req.url === '/api/categories/').flush({
      total: 1, limit: 100, offset: 0, items: [{ id: 1, name: 'Food', notes: '', user: 5 }]
    });
    await Promise.resolve();
    httpMock.expectOne(req => req.url === '/api/expenses/').flush({
      total: 2, limit: 100, offset: 0,
      items: [
        { id: 1, qty: -10, date_time: '2027-12-05 10:00:00', notes: '', user: 5, category: 1 },
        { id: 2, qty: -20, date_time: '2027-01-02 10:00:00', notes: '', user: 5, category: 1 }
      ]
    });
    await new Promise(resolve => setTimeout(resolve, 0));
    fixture.detectChanges();

    const now = new Date();
    const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const select = (fixture.nativeElement as HTMLElement).querySelector('#monthFilter') as HTMLSelectElement;
    expect(select.value).toBe(currentMonth);
    expect(fixture.componentInstance.selectedMonth).toBe(currentMonth);
  });
});
