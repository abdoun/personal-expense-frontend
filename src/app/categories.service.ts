import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Category } from './Category';
import { environment } from '../environments/environment';
import { ListParams, PaginatedResponse, toHttpParams } from './pagination';

@Injectable({
  providedIn: 'root'
})
export class CategoriesService {

  constructor(private http: HttpClient) { }

  categoreisUrl = `${environment.apiUrl}/categories/`;

  /** Lists categories with server-side pagination, filtering and sorting. */
  getCategories(params: ListParams = {}): Observable<PaginatedResponse<Category>> {
    return this.http.get<PaginatedResponse<Category>>(this.categoreisUrl, {
      params: toHttpParams(params)
    });
  }

  showCategory(id: number): Observable<Category> {
    return this.http.get<Category>(`${this.categoreisUrl}${id}`);
  }

  updateCategory(id: number, name: string, notes: string): Observable<number> {
    return this.http.patch<number>(`${this.categoreisUrl}update/${id}`, { name, notes });
  }

  addCategory(name: string, notes: string): Observable<number> {
    return this.http.post<number>(`${this.categoreisUrl}add`, { name, notes });
  }

  deleteCategory(id: number): Observable<string> {
    return this.http.delete<string>(`${this.categoreisUrl}delete/${id}`);
  }
}
