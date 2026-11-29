import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from './User';
import { SignInResponse } from './SignInResponse';
import { SignUpResponse } from './SignUpResponse';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  constructor(private http: HttpClient) { }

  usersUrl = `${environment.apiUrl}/users/`;
  userSigninUrl = `${environment.apiUrl}/users/signin`;

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.usersUrl);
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
}
