import { TestBed } from '@angular/core/testing';
import { HttpTestingController } from '@angular/common/http/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AuthService } from './auth.service';
import { ExpensesService } from './expenses.service';
import { PaginatedResponse } from './pagination';
import { Expense } from './Expense';

const expense: Expense = {
  id: 1, qty: -12, date_time: '2026-11-08 10:00:00', notes: 'Lunch', user: 5, category: 2
};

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
    let result: PaginatedResponse<Expense>;
    service.getAllExpenses().subscribe(value => result = value);

    const request = httpMock.expectOne(req => req.url === '/api/expenses/');
    expect(request.request.method).toBe('GET');
    expect(request.request.params.keys()).toEqual([]);
    const page = { total: 1, limit: 50, offset: 0, items: [expense] };
    request.flush(page);

    expect(result).toEqual(page);
  });

  it('should pass pagination, filters and sorting to the list endpoint', () => {
    service.getAllExpenses({
      limit: 5, offset: 10, sort: 'date_time', order: 'desc',
      notes_like: 'coffee', qty_min: -20, qty_max: null, date_from: ''
    }).subscribe();

    const request = httpMock.expectOne(req => req.url === '/api/expenses/');
    expect(request.request.params.keys()).toEqual([
      'limit', 'offset', 'sort', 'order', 'notes_like', 'qty_min'
    ]);
    expect(request.request.params.get('limit')).toBe('5');
    expect(request.request.params.get('offset')).toBe('10');
    expect(request.request.params.get('sort')).toBe('date_time');
    expect(request.request.params.get('order')).toBe('desc');
    expect(request.request.params.get('notes_like')).toBe('coffee');
    expect(request.request.params.get('qty_min')).toBe('-20');
    request.flush({ total: 0, limit: 5, offset: 10, items: [] });
  });

  it('should paginate and filter category expenses', () => {
    service.getExpensesByCategoryId(2, { limit: 5, offset: 5, category: 2 }).subscribe();

    const request = httpMock.expectOne(req => req.url === '/api/expenses/category/2');
    expect(request.request.method).toBe('GET');
    expect(request.request.params.get('limit')).toBe('5');
    expect(request.request.params.get('offset')).toBe('5');
    expect(request.request.params.get('category')).toBe('2');
    request.flush({ total: 6, limit: 5, offset: 5, items: [expense] });
  });

  it('should count the current user expenses with GET', () => {
    service.getAllExpensesCount({ notes_like: 'coffee' }).subscribe();

    const request = httpMock.expectOne(req => req.url === '/api/expenses/user/5/count');
    expect(request.request.method).toBe('GET');
    expect(request.request.params.get('notes_like')).toBe('coffee');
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
