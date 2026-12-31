import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Expense } from './Expense';
import { AuthService } from './auth.service';
import { environment } from '../environments/environment';
import { ListParams, PaginatedResponse, toHttpParams } from './pagination';
import { ImportExpenseRow, ImportExpensesResponse } from './expenses-import';

@Injectable({
  providedIn: 'root'
})
export class ExpensesService {

  constructor(private http: HttpClient, private auth: AuthService) { }

  expensesUrl = `${environment.apiUrl}/expenses/`;

  /**
   * Lists the signed-in user's expenses with server-side pagination, filtering
   * and sorting. Supported filters: id, category, qty, qty_min, qty_max,
   * date_from, date_to, notes_like. Supported sorts: id, category, qty,
   * date_time, notes, user.
   */
  getAllExpenses(params: ListParams = {}): Observable<PaginatedResponse<Expense>> {
    return this.http.get<PaginatedResponse<Expense>>(this.expensesUrl, {
      params: toHttpParams(params)
    });
  }

  /** Lists expenses in a category with the same list options as getAllExpenses. */
  getExpensesByCategoryId(id: number, params: ListParams = {}): Observable<PaginatedResponse<Expense>> {
    return this.http.get<PaginatedResponse<Expense>>(`${this.expensesUrl}category/${id}`, {
      params: toHttpParams(params)
    });
  }

  /**
   * Counts the current user's expenses using the same filters as the list
   * endpoints. Prefer the `total` field of a paginated response instead.
   */
  getAllExpensesCount(params: ListParams = {}): Observable<number> {
    const userId = this.auth.getUserId();
    return this.http.get<number>(`${this.expensesUrl}user/${userId}/count`, {
      params: toHttpParams(params)
    });
  }

  /**
   * Counts expenses in a category using the same filters as the list endpoints.
   * Prefer the `total` field of a paginated response instead.
   */
  getAllExpensesByCategoryCount(id: number, params: ListParams = {}): Observable<number> {
    return this.http.get<number>(`${this.expensesUrl}category/${id}/count`, {
      params: toHttpParams(params)
    });
  }

  showExpense(id: number): Observable<Expense> {
    return this.http.get<Expense>(`${this.expensesUrl}${id}`);
  }

  updateExpense(id: number, qty: number, category: number, date_time: string, notes: string): Observable<number> {
    return this.http.patch<number>(`${this.expensesUrl}update/${id}`, { qty, category, date_time, notes });
  }

  addExpense(qty: number, category: number, date_time: string, notes: string): Observable<number> {
    return this.http.post<number>(`${this.expensesUrl}add`, { qty, category, date_time, notes });
  }

  /** Imports a batch of at most 100 expenses with category names as text. */
  importExpenses(rows: ImportExpenseRow[]): Observable<ImportExpensesResponse> {
    return this.http.post<ImportExpensesResponse>(`${this.expensesUrl}import`, { rows });
  }

  deleteExpense(id: number): Observable<string> {
    return this.http.delete<string>(`${this.expensesUrl}delete/${id}`);
  }
}
