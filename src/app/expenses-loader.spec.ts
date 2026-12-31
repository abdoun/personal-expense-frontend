import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { describe, expect, it } from 'vitest';
import { ExpensesService } from './expenses.service';
import { loadAllExpenses } from './expenses-loader';

describe('loadAllExpenses', () => {
  it('loads all pages beyond the old 1000-offset cap', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    const service = TestBed.inject(ExpensesService);
    const httpMock = TestBed.inject(HttpTestingController);
    const total = 1250;

    const pending = loadAllExpenses(service);
    for (let offset = 0; offset < total; offset += 100) {
      await Promise.resolve();
      const count = Math.min(100, total - offset);
      const request = httpMock.expectOne(req =>
        req.url === '/api/expenses/' && req.params.get('offset') === String(offset));
      request.flush({
        total, limit: 100, offset,
        items: Array.from({ length: count }, (_, i) => ({
          id: offset + i + 1, qty: -1,
          date_time: `2015-01-${String((i % 28) + 1).padStart(2, '0')} 10:00:00`,
          notes: '', user: 1, category: 1
        }))
      });
    }

    const result = await pending;
    expect(result.length).toBe(total);
    expect(result[total - 1].id).toBe(total);
    httpMock.verify();
  });
});
