import { CommonModule } from '@angular/common';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpTestingController } from '@angular/common/http/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { beforeEach, describe, expect, it } from 'vitest';
import { AuthService } from '../auth.service';
import { UserareaComponent } from './userarea.component';

describe('UserareaComponent', () => {
  let component: UserareaComponent;
  let fixture: ComponentFixture<UserareaComponent>;

  beforeEach(async () => {
    (globalThis as any).$ = () => ({ html: () => undefined });

    await TestBed.configureTestingModule({
      imports: [CommonModule, ReactiveFormsModule],
      declarations: [UserareaComponent],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();

    TestBed.inject(AuthService).clear();
    fixture = TestBed.createComponent(UserareaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should keep a valid form and load the user when a token is stored', () => {
    const auth = TestBed.inject(AuthService);
    const httpMock = TestBed.inject(HttpTestingController);
    const payload = btoa(JSON.stringify({ sub: 1 })).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    auth.storeToken(`header.${payload}.signature`);

    const savedFixture = TestBed.createComponent(UserareaComponent);
    savedFixture.detectChanges();

    expect(savedFixture.componentInstance.loginform).toBeTruthy();
    const request = httpMock.expectOne('/api/users/1');
    expect(request.request.headers.get('Authorization')).toContain('Bearer ');
    request.flush({ id: 1, username: 'test', active: true, email: 't@e.st', notes: '', categories: [] });
    savedFixture.detectChanges();

    expect(savedFixture.componentInstance.user).toBeTruthy();
  });

  it('should sign up and immediately sign in the new user', () => {
    const httpMock = TestBed.inject(HttpTestingController);

    component.toggleSignup();
    component.signupForm.setValue({ username: 'newuser', password: 'pass', email: 'new@example.com', notes: '' });
    component.onSignUp();

    const signup = httpMock.expectOne('/api/users/signup');
    expect(signup.request.method).toBe('POST');
    expect(signup.request.body).toEqual({ username: 'newuser', password: 'pass', email: 'new@example.com', notes: '' });
    signup.flush({ id: 9 }, { status: 201, statusText: 'Created' });

    const signin = httpMock.expectOne('/api/users/signin');
    const payload = btoa(JSON.stringify({ sub: 9 })).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    signin.flush({ token: `header.${payload}.signature`, expires_in: 3600 });

    const user = httpMock.expectOne('/api/users/9');
    user.flush({ id: 9, username: 'newuser', active: true, email: 'new@example.com', notes: '', categories: [] });

    expect(component.user).toBeTruthy();
    expect(component.showSignup).toBe(false);
  });
});
