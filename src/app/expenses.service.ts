import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Expense } from './Expense';
import { AuthService } from './auth.service';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ExpensesService {

  constructor(private http: HttpClient, private auth: AuthService) { }

  expensesUrl = `${environment.apiUrl}/expenses/`;

  getAllExpenses(): Observable<Expense[]> {
    const userId = this.auth.getUserId();
    return this.http.get<Expense[]>(`${this.expensesUrl}user/${userId}`);
  }

  getAllExpensesCount(): Observable<number> {
    const userId = this.auth.getUserId();
    return this.http.get<number>(`${this.expensesUrl}user/${userId}/count`);
  }

  getAllExpensesByCategoryCount(id: number): Observable<number> {
    return this.http.get<number>(`${this.expensesUrl}category/${id}/count`);
  }

  getExpensesByCategoryId(id: number): Observable<Expense[]> {
    return this.http.get<Expense[]>(`${this.expensesUrl}category/${id}`);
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

  deleteExpense(id: number): Observable<string> {
    return this.http.delete<string>(`${this.expensesUrl}delete/${id}`);
  }
}
