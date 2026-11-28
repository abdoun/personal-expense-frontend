import { TestBed } from '@angular/core/testing';
import { HttpTestingController } from '@angular/common/http/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AuthService } from './auth.service';
import { ExpensesService } from './expenses.service';

describe('ExpensesService', () => {
  let service: ExpensesService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    const auth = TestBed.inject(AuthService);
    vi.spyOn(auth, 'getUserId').mockReturnValue(5);
    service = TestBed.inject(ExpensesService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should list the current user expenses with GET', () => {
    service.getAllExpenses().subscribe();

    const request = httpMock.expectOne('/api/expenses/user/5');
    expect(request.request.method).toBe('GET');
    request.flush([]);
  });

  it('should count the current user expenses with GET', () => {
    service.getAllExpensesCount().subscribe();

    const request = httpMock.expectOne('/api/expenses/user/5/count');
    expect(request.request.method).toBe('GET');
    request.flush(3);
  });

  it('should add an expense with only domain fields', () => {
    service.addExpense(-12, 2, '2026-11-08 10:00:00', 'Lunch').subscribe();

    const request = httpMock.expectOne('/api/expenses/add');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({
      qty: -12,
      category: 2,
      date_time: '2026-11-08 10:00:00',
      notes: 'Lunch'
    });
    request.flush(1);
  });

  it('should update an expense with PATCH', () => {
    service.updateExpense(9, -5, 1, '2026-11-08 10:00:00', 'Coffee').subscribe();

    const request = httpMock.expectOne('/api/expenses/update/9');
    expect(request.request.method).toBe('PATCH');
    expect(request.request.body).not.toHaveProperty('username');
    expect(request.request.body).not.toHaveProperty('password');
    request.flush(1);
  });

  it('should delete an expense without credentials in params', () => {
    service.deleteExpense(9).subscribe();

    const request = httpMock.expectOne('/api/expenses/delete/9');
    expect(request.request.method).toBe('DELETE');
    expect(request.request.params.keys()).toEqual([]);
    request.flush('deleted');
  });
});
