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
});
