import { HttpClient } from '@angular/common/http';
import { HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AuthService } from './auth.service';

function tokenFor(userId: number): string {
  const payload = btoa(JSON.stringify({ sub: userId }))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
  return `header.${payload}.signature`;
}

describe('AuthInterceptor', () => {
  let http: HttpClient;
  let httpMock: HttpTestingController;
  let auth: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    http = TestBed.inject(HttpClient);
    httpMock = TestBed.inject(HttpTestingController);
    auth = TestBed.inject(AuthService);
    auth.clear();
  });

  it('should attach the bearer token to protected requests', () => {
    auth.storeToken(tokenFor(1));
    http.get('/api/categories/').subscribe();

    const request = httpMock.expectOne('/api/categories/');
    expect(request.request.headers.get('Authorization')).toBe(`Bearer ${tokenFor(1)}`);
    request.flush([]);
  });

  it('should not attach a token to the sign-in request', () => {
    auth.storeToken(tokenFor(1));
    http.post('/api/users/signin', { username: 'u', password: 'p' }).subscribe();

    const request = httpMock.expectOne('/api/users/signin');
    expect(request.request.headers.has('Authorization')).toBe(false);
    request.flush({ token: tokenFor(1), expires_in: 3600 });
  });

  it('should not attach a token to the signup request', () => {
    auth.storeToken(tokenFor(1));
    http.post('/api/users/signup', { username: 'u', password: 'p', email: 'e' }).subscribe();

    const request = httpMock.expectOne('/api/users/signup');
    expect(request.request.headers.has('Authorization')).toBe(false);
    request.flush({ id: 2 }, { status: 201, statusText: 'Created' });
  });

  it('should clear credentials and redirect on 401', () => {
    const router = TestBed.inject(Router);
    const navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    auth.storeToken(tokenFor(1));

    http.get('/api/categories/').subscribe({ error: () => undefined });
    httpMock.expectOne('/api/categories/').flush({}, { status: 401, statusText: 'Unauthorized' });

    expect(auth.getToken()).toBeNull();
    expect(navigate).toHaveBeenCalledWith(['/userarea']);
  });
});
