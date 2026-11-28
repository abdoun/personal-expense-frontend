import { Injectable } from '@angular/core';
import { SessionStorageService } from 'ngx-webstorage';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private tokenKey = 'token';

  constructor(private sessionSt: SessionStorageService) { }

  storeToken(token: string): void {
    this.sessionSt.store(this.tokenKey, token);
    this.sessionSt.store('userId', this.getUserIdFromToken(token));
  }

  getToken(): string | null {
    return this.sessionSt.retrieve(this.tokenKey) || null;
  }

  getUserId(): number {
    const token = this.getToken();
    return token ? this.getUserIdFromToken(token) : +(this.sessionSt.retrieve('userId') || 0);
  }

  getUserIdFromToken(token: string): number {
    try {
      let payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      while (payload.length % 4) {
        payload += '=';
      }
      return +JSON.parse(atob(payload)).sub;
    } catch (e) {
      return 0;
    }
  }

  clear(): void {
    this.sessionSt.clear();
  }
}
