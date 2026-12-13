import { CommonModule } from '@angular/common';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpTestingController } from '@angular/common/http/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { beforeEach, describe, expect, it } from 'vitest';
import { AuthService } from '../auth.service';
import { UserareaComponent } from './userarea.component';
import { TranslatePipe } from '../i18n/translate.pipe';

describe('UserareaComponent', () => {
  let component: UserareaComponent;
  let fixture: ComponentFixture<UserareaComponent>;

  beforeEach(async () => {
    (globalThis as any).$ = () => ({ html: () => undefined });

    await TestBed.configureTestingModule({
      imports: [CommonModule, ReactiveFormsModule, TranslatePipe],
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

  it('should change the password of the logged-in user', () => {
    const auth = TestBed.inject(AuthService);
    const httpMock = TestBed.inject(HttpTestingController);
    const payload = btoa(JSON.stringify({ sub: 1 })).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    auth.storeToken(`header.${payload}.signature`);

    const fixture = TestBed.createComponent(UserareaComponent);
    fixture.detectChanges();
    httpMock.expectOne('/api/users/1').flush({ id: 1, username: 'test', active: true, email: 't@e.st', notes: '', categories: [] });

    fixture.componentInstance.passwordForm.setValue({ current_password: 'old', new_password: 'new', confirm_new_password: 'new' });
    fixture.componentInstance.onChangePassword();

    const request = httpMock.expectOne('/api/users/password');
    expect(request.request.method).toBe('PATCH');
    expect(request.request.body).toEqual({ current_password: 'old', new_password: 'new' });
    request.flush({ id: 1 });

    expect(fixture.componentInstance.accountSuccess).toBe(true);
    expect(fixture.componentInstance.accountMsg).toContain('updated');
  });

  it('should reject mismatched new passwords before calling the API', () => {
    const auth = TestBed.inject(AuthService);
    const httpMock = TestBed.inject(HttpTestingController);
    const payload = btoa(JSON.stringify({ sub: 1 })).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    auth.storeToken(`header.${payload}.signature`);

    const fixture = TestBed.createComponent(UserareaComponent);
    fixture.detectChanges();
    httpMock.expectOne('/api/users/1').flush({ id: 1, username: 'test', active: true, email: 't@e.st', notes: '', categories: [] });

    fixture.componentInstance.passwordForm.setValue({ current_password: 'old', new_password: 'new', confirm_new_password: 'different' });
    fixture.componentInstance.onChangePassword();

    httpMock.expectNone('/api/users/password');
    expect(fixture.componentInstance.accountMsg).toContain('do not match');
    expect(fixture.componentInstance.accountSuccess).toBe(false);
  });

  it('should delete the account after password confirmation', () => {
    const auth = TestBed.inject(AuthService);
    const httpMock = TestBed.inject(HttpTestingController);
    const payload = btoa(JSON.stringify({ sub: 1 })).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    auth.storeToken(`header.${payload}.signature`);

    const fixture = TestBed.createComponent(UserareaComponent);
    fixture.detectChanges();
    httpMock.expectOne('/api/users/1').flush({ id: 1, username: 'test', active: true, email: 't@e.st', notes: '', categories: [] });

    fixture.componentInstance.deleteForm.setValue({ password: 'secret' });
    fixture.componentInstance.onDeleteAccount();

    const request = httpMock.expectOne('/api/users/1');
    expect(request.request.method).toBe('DELETE');
    expect(request.request.body).toEqual({ password: 'secret' });
    request.flush({ deleted: 1 });

    expect(auth.getToken()).toBeNull();
    expect(fixture.componentInstance.user).toBeFalsy();
    expect(fixture.componentInstance.success).toBe(true);
  });
});
