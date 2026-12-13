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
  let httpMock: HttpTestingController;

  function flushCaptcha(fix: ComponentFixture<UserareaComponent> = fixture) {
    const req = httpMock.expectOne('/api/users/captcha');
    req.flush({ id: 'cap1', image: 'data:image/svg+xml;base64,AAA=' });
    fix.detectChanges();
  }

  beforeEach(async () => {
    (globalThis as any).$ = () => ({ html: () => undefined });

    await TestBed.configureTestingModule({
      imports: [CommonModule, ReactiveFormsModule, TranslatePipe],
      declarations: [UserareaComponent],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();

    TestBed.inject(AuthService).clear();
    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(UserareaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    flushCaptcha();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should keep a valid form and load the user when a token is stored', () => {
    const auth = TestBed.inject(AuthService);
    const payload = btoa(JSON.stringify({ sub: 1 })).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    auth.storeToken(`header.${payload}.signature`);

    const savedFixture = TestBed.createComponent(UserareaComponent);
    savedFixture.detectChanges();
    // captcha load
    httpMock.expectOne('/api/users/captcha').flush({ id: 'cap2', image: 'data:image/svg+xml;base64,AAA=' });

    expect(savedFixture.componentInstance.loginform).toBeTruthy();
    const request = httpMock.expectOne('/api/users/1');
    expect(request.request.headers.get('Authorization')).toContain('Bearer ');
    request.flush({ id: 1, username: 'test', active: true, email: 't@e.st', notes: '', categories: [] });
    savedFixture.detectChanges();

    expect(savedFixture.componentInstance.user).toBeTruthy();
  });

  it('should sign up and ask the user to log in', () => {
    component.toggleSignup();
    flushCaptcha();
    component.signupForm.setValue({ username: 'newuser', password: 'pass', email: 'new@example.com', notes: '' });
    component.captchaAnswer.setValue('ABCDE');
    component.onSignUp();

    const signup = httpMock.expectOne('/api/users/signup');
    expect(signup.request.method).toBe('POST');
    expect(signup.request.body).toEqual({
      username: 'newuser', password: 'pass', email: 'new@example.com', notes: '',
      captcha_id: 'cap1', captcha_answer: 'ABCDE'
    });
    signup.flush({ id: 9 }, { status: 201, statusText: 'Created' });
    flushCaptcha();

    expect(component.user).toBeFalsy();
    expect(component.showSignup).toBe(false);
    expect(component.msg).toContain('Account created');
  });

  it('should sign in with captcha', () => {
    component.loginform.setValue({ username: 'abdoun79', password: '123456' });
    component.captchaAnswer.setValue('ABCDE');
    component.onSubmit();

    const signin = httpMock.expectOne('/api/users/signin');
    expect(signin.request.body).toEqual({
      username: 'abdoun79', password: '123456', captcha_id: 'cap1', captcha_answer: 'ABCDE'
    });
    const payload = btoa(JSON.stringify({ sub: 1 })).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    signin.flush({ token: `header.${payload}.signature`, expires_in: 3600 });

    const user = httpMock.expectOne('/api/users/1');
    user.flush({ id: 1, username: 'abdoun79', active: true, email: 't@e.st', notes: '', categories: [] });

    expect(component.user).toBeTruthy();
  });

  it('should change the password of the logged-in user', () => {
    const auth = TestBed.inject(AuthService);
    const payload = btoa(JSON.stringify({ sub: 1 })).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    auth.storeToken(`header.${payload}.signature`);

    const f = TestBed.createComponent(UserareaComponent);
    f.detectChanges();
    httpMock.expectOne('/api/users/captcha').flush({ id: 'cap2', image: 'data:image/svg+xml;base64,AAA=' });
    httpMock.expectOne('/api/users/1').flush({ id: 1, username: 'test', active: true, email: 't@e.st', notes: '', categories: [] });

    f.componentInstance.passwordForm.setValue({ current_password: 'old', new_password: 'new', confirm_new_password: 'new' });
    f.componentInstance.onChangePassword();

    const request = httpMock.expectOne('/api/users/password');
    expect(request.request.method).toBe('PATCH');
    expect(request.request.body).toEqual({ current_password: 'old', new_password: 'new' });
    request.flush({ id: 1 });

    expect(f.componentInstance.accountSuccess).toBe(true);
    expect(f.componentInstance.accountMsg).toContain('updated');
  });

  it('should reject mismatched new passwords before calling the API', () => {
    const auth = TestBed.inject(AuthService);
    const payload = btoa(JSON.stringify({ sub: 1 })).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    auth.storeToken(`header.${payload}.signature`);

    const f = TestBed.createComponent(UserareaComponent);
    f.detectChanges();
    httpMock.expectOne('/api/users/captcha').flush({ id: 'cap2', image: 'data:image/svg+xml;base64,AAA=' });
    httpMock.expectOne('/api/users/1').flush({ id: 1, username: 'test', active: true, email: 't@e.st', notes: '', categories: [] });

    f.componentInstance.passwordForm.setValue({ current_password: 'old', new_password: 'new', confirm_new_password: 'different' });
    f.componentInstance.onChangePassword();

    httpMock.expectNone('/api/users/password');
    expect(f.componentInstance.accountMsg).toContain('do not match');
    expect(f.componentInstance.accountSuccess).toBe(false);
  });

  it('should delete the account after password confirmation', () => {
    const auth = TestBed.inject(AuthService);
    const payload = btoa(JSON.stringify({ sub: 1 })).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    auth.storeToken(`header.${payload}.signature`);

    const f = TestBed.createComponent(UserareaComponent);
    f.detectChanges();
    httpMock.expectOne('/api/users/captcha').flush({ id: 'cap2', image: 'data:image/svg+xml;base64,AAA=' });
    httpMock.expectOne('/api/users/1').flush({ id: 1, username: 'test', active: true, email: 't@e.st', notes: '', categories: [] });

    f.componentInstance.deleteForm.setValue({ password: 'secret' });
    f.componentInstance.onDeleteAccount();

    const request = httpMock.expectOne('/api/users/1');
    expect(request.request.method).toBe('DELETE');
    expect(request.request.body).toEqual({ password: 'secret' });
    request.flush({ deleted: 1 });

    expect(auth.getToken()).toBeNull();
    expect(f.componentInstance.user).toBeFalsy();
    expect(f.componentInstance.success).toBe(true);
  });
});
