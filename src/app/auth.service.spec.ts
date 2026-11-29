import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { AuthService } from './auth.service';

function tokenFor(userId: number): string {
  const payload = btoa(JSON.stringify({ sub: userId }))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
  return `header.${payload}.signature`;
}

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthService);
    service.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should store the token and derive the user id from it', () => {
    service.storeToken(tokenFor(42));

    expect(service.getToken()).toBe(tokenFor(42));
    expect(service.getUserId()).toBe(42);
  });

  it('should return no token before sign-in', () => {
    expect(service.getToken()).toBeNull();
    expect(service.getUserId()).toBe(0);
  });

  it('should clear stored credentials on logout', () => {
    service.storeToken(tokenFor(42));
    service.clear();

    expect(service.getToken()).toBeNull();
    expect(sessionStorage.length).toBe(0);
  });
});
