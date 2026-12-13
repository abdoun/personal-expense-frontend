import { CommonModule } from '@angular/common';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpTestingController } from '@angular/common/http/testing';
import { Router } from '@angular/router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AuthService } from '../auth.service';
import { ReportsComponent } from './reports.component';
import { TranslatePipe } from '../i18n/translate.pipe';

describe('ReportsComponent', () => {
  let component: ReportsComponent;
  let fixture: ComponentFixture<ReportsComponent>;
  let httpMock: HttpTestingController;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonModule, TranslatePipe],
      declarations: [ReportsComponent],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();

    TestBed.inject(AuthService).storeToken(`header.${btoa(JSON.stringify({ sub: 5 }))}.signature`);
    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(ReportsComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load expenses and build category/month/year/day summaries', async () => {
    fixture.detectChanges();

    httpMock.expectOne(req => req.url === '/api/categories/').flush({
      total: 2, limit: 100, offset: 0,
      items: [
        { id: 1, name: 'Food', notes: '', user: 5 },
        { id: 2, name: 'Rent', notes: '', user: 5 }
      ]
    });
    await Promise.resolve();

    httpMock.expectOne(req => req.url === '/api/expenses/').flush({
      total: 2, limit: 100, offset: 0,
      items: [
        { id: 1, qty: -10, date_time: '2026-05-01 10:00:00', notes: 'a', user: 5, category: 1 },
        { id: 2, qty: -20, date_time: '2025-06-02 10:00:00', notes: 'b', user: 5, category: 2 }
      ]
    });

    // allow async loadData to complete
    await new Promise(resolve => setTimeout(resolve, 0));
    await new Promise(resolve => setTimeout(resolve, 0));

    expect(component.totalCount).toBe(2);
    expect(component.totalAmount).toBe(-30);
    expect(component.byCategory.map(r => r.label)).toContain('Food');
    expect(component.byMonth.map(r => r.label)).toEqual(['2026-05', '2025-06']);
    expect(component.byYear.map(r => r.label)).toEqual(['2026', '2025']);
    expect(component.byDay.map(r => r.label)).toEqual(['2026-05-01', '2025-06-02']);
  });
});
