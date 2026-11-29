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
    service.signIn('abdoun79', '123456').subscribe(response => token = response.token);

    const request = httpMock.expectOne('/api/users/signin');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({ username: 'abdoun79', password: '123456' });
    request.flush({ token: 'jwt-token', expires_in: 3600 });

    expect(token).toBe('jwt-token');
  });

  it('should list users with GET', () => {
    service.getUsers().subscribe();

    const request = httpMock.expectOne('/api/users/');
    expect(request.request.method).toBe('GET');
    request.flush([]);
  });

  it('should create a user with signup', () => {
    let id = 0;
    service.signUp('newuser', 'pass', 'new@example.com', 'hello').subscribe(response => id = response.id);

    const request = httpMock.expectOne('/api/users/signup');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({
      username: 'newuser',
      password: 'pass',
      email: 'new@example.com',
      notes: 'hello'
    });
    request.flush({ id: 7 }, { status: 201, statusText: 'Created' });

    expect(id).toBe(7);
  });

  it('should fetch a single user with GET', () => {
    service.showUser(7).subscribe();

    const request = httpMock.expectOne('/api/users/7');
    expect(request.request.method).toBe('GET');
    request.flush({ id: 7, username: 'test', active: true, email: 't@e.st', notes: '', categories: [] });
  });
});
