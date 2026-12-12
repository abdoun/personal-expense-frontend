import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from './User';
import { SignInResponse } from './SignInResponse';
import { SignUpResponse } from './SignUpResponse';
import { environment } from '../environments/environment';
import { ListParams, PaginatedResponse, toHttpParams } from './pagination';

export interface PasswordChangeResponse { id: number; }
export interface DeleteUserResponse { deleted: number; }

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  constructor(private http: HttpClient) { }

  usersUrl = `${environment.apiUrl}/users/`;
  userSigninUrl = `${environment.apiUrl}/users/signin`;

  /** Lists users with server-side pagination, filtering and sorting. */
  getUsers(params: ListParams = {}): Observable<PaginatedResponse<User>> {
    return this.http.get<PaginatedResponse<User>>(this.usersUrl, {
      params: toHttpParams(params)
    });
  }

  showUser(id: number): Observable<User> {
    return this.http.get<User>(`${this.usersUrl}${id}`);
  }

  signIn(username: string, password: string): Observable<SignInResponse> {
    return this.http.post<SignInResponse>(this.userSigninUrl, { username, password });
  }

  signUp(username: string, password: string, email: string, notes?: string): Observable<SignUpResponse> {
    return this.http.post<SignUpResponse>(`${this.usersUrl}signup`, { username, password, email, notes: notes ?? null });
  }

  changePassword(currentPassword: string, newPassword: string): Observable<PasswordChangeResponse> {
    return this.http.patch<PasswordChangeResponse>(`${this.usersUrl}password`, {
      current_password: currentPassword,
      new_password: newPassword
    });
  }

  deleteAccount(id: number, password: string): Observable<DeleteUserResponse> {
    return this.http.request<DeleteUserResponse>('DELETE', `${this.usersUrl}${id}`, { body: { password } });
  }
}
