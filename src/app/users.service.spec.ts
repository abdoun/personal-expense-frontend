import { TestBed } from '@angular/core/testing';
import { HttpTestingController } from '@angular/common/http/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { UsersService } from './users.service';

describe('UsersService', () => {
  let service: UsersService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UsersService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should sign in and return the JWT', () => {
    let token = '';
    service.signIn('abdoun79', '123456', 'cap1', 'ABCD').subscribe(response => token = response.token);

    const request = httpMock.expectOne('/api/users/signin');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({ username: 'abdoun79', password: '123456', captcha_id: 'cap1', captcha_answer: 'ABCD' });
    request.flush({ token: 'jwt-token', expires_in: 3600 });

    expect(token).toBe('jwt-token');
  });

  it('should list users with GET', () => {
    let result;
    service.getUsers({ limit: 5, offset: 10 }).subscribe(value => result = value);

    const request = httpMock.expectOne(req => req.url === '/api/users/');
    expect(request.request.method).toBe('GET');
    expect(request.request.params.get('limit')).toBe('5');
    expect(request.request.params.get('offset')).toBe('10');
    const page = { total: 1, limit: 5, offset: 10, items: [] };
    request.flush(page);

    expect(result).toEqual(page);
  });

  it('should create a user with signup', () => {
    let id = 0;
    service.signUp('newuser', 'pass', 'new@example.com', 'hello', 'cap2', 'WXYZ').subscribe(response => id = response.id);

    const request = httpMock.expectOne('/api/users/signup');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({
      username: 'newuser',
      password: 'pass',
      email: 'new@example.com',
      notes: 'hello',
      captcha_id: 'cap2',
      captcha_answer: 'WXYZ'
    });
    request.flush({ id: 7 }, { status: 201, statusText: 'Created' });

    expect(id).toBe(7);
  });

  it('should change the password with PATCH', () => {
    let id = 0;
    service.changePassword('old', 'new').subscribe(response => id = response.id);

    const request = httpMock.expectOne('/api/users/password');
    expect(request.request.method).toBe('PATCH');
    expect(request.request.body).toEqual({ current_password: 'old', new_password: 'new' });
    request.flush({ id: 3 });

    expect(id).toBe(3);
  });

  it('should delete an account with a password in the request body', () => {
    let deleted = 0;
    service.deleteAccount(3, 'secret').subscribe(response => deleted = response.deleted);

    const request = httpMock.expectOne('/api/users/3');
    expect(request.request.method).toBe('DELETE');
    expect(request.request.body).toEqual({ password: 'secret' });
    request.flush({ deleted: 3 });

    expect(deleted).toBe(3);
  });

  it('should fetch a single user with GET', () => {
    service.showUser(7).subscribe();

    const request = httpMock.expectOne('/api/users/7');
    expect(request.request.method).toBe('GET');
    request.flush({ id: 7, username: 'test', active: true, email: 't@e.st', notes: '', categories: [] });
  });
});
