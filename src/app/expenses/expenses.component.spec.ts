import { CommonModule } from '@angular/common';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpTestingController } from '@angular/common/http/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, convertToParamMap, ParamMap, Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AuthService } from '../auth.service';
import { Expense } from '../Expense';
import { ExpensesComponent } from './expenses.component';
import { TranslatePipe } from '../i18n/translate.pipe';

const items = (count: number): Expense[] =>
  Array.from({ length: count }, (_, index) => ({
    id: index + 1, qty: -index, date_time: '2026-11-08 10:00:00',
    notes: 'test', user: 5, category: 2
  }));

describe('ExpensesComponent', () => {
  let component: ExpensesComponent;
  let fixture: ComponentFixture<ExpensesComponent>;
  let httpMock: HttpTestingController;
  let params: BehaviorSubject<ParamMap>;
  let queryParams: BehaviorSubject<ParamMap>;
  let router: Router;

  beforeEach(async () => {
    params = new BehaviorSubject<ParamMap>(convertToParamMap({}));
    queryParams = new BehaviorSubject<ParamMap>(convertToParamMap({}));

    TestBed.configureTestingModule({
      imports: [CommonModule, ReactiveFormsModule, TranslatePipe],
      declarations: [ExpensesComponent],
      providers: [{
        provide: ActivatedRoute,
        useValue: { paramMap: params, queryParamMap: queryParams }
      }],
      schemas: [NO_ERRORS_SCHEMA]
    });
    TestBed.inject(AuthService).storeToken(`header.${btoa(JSON.stringify({ sub: 5 }))}.signature`);

    await TestBed.compileComponents();
    fixture = TestBed.createComponent(ExpensesComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
    router = TestBed.inject(Router);
    fixture.detectChanges();

    httpMock.expectOne(req => req.url === '/api/users/5')
      .flush({ id: 5, username: 'test', email: 't@e.st', active: true, notes: '', categories: [] });
    httpMock.expectOne(req => req.url === '/api/categories/')
      .flush({ total: 1, limit: 100, offset: 0, items: [{ id: 2, name: 'Food', notes: '', user: 5 }] });
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should color the modal message green for success and red for failure', () => {
    component.msg = 'it is updated';
    component.success = true;
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.alert-success')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('.alert-danger')).toBeFalsy();

    component.msg = 'sorry, the update was not successful!';
    component.success = false;
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.alert-danger')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('.alert-success')).toBeFalsy();
  });

  it('should resolve category ids to names for display', () => {
    httpMock.expectOne(req => req.url === '/api/expenses/')
      .flush({ total: 1, limit: 5, offset: 0, items: items(1) });

    expect(component.categoryLabel({ ...items(1)[0], category: 2 })).toBe('Food');
    expect(component.categoryLabel({ ...items(1)[0], category: 'Other' as unknown as number })).toBe('Other');
  });

  it('should request the first page with limit, offset and default sorting', () => {
    const request = httpMock.expectOne(req => req.url === '/api/expenses/');
    expect(request.request.params.get('limit')).toBe('100');
    expect(request.request.params.get('offset')).toBe('0');
    expect(request.request.params.get('sort')).toBe('id');
    expect(request.request.params.get('order')).toBe('asc');
    request.flush({ total: 12, limit: 100, offset: 0, items: items(5) });

    expect(component.count).toBe(12);
    expect(component.pages).toBe(1);
    expect(component.expenses.length).toBe(5);
    expect(component.loading).toBe(false);
  });

  it('should calculate pages from total, not from the number of loaded items', () => {
    httpMock.expectOne(req => req.url === '/api/expenses/')
      .flush({ total: 150, limit: 100, offset: 0, items: items(1) });

    expect(component.pages).toBe(2);
    expect(component.expenses.length).toBe(1);
  });

  it('should reload with the offset and filters from the URL', () => {
    httpMock.expectOne(req => req.url === '/api/expenses/')
      .flush({ total: 12, limit: 5, offset: 0, items: items(5) });

    params.next(convertToParamMap({ pageNo: '2' }));

    const request = httpMock.expectOne(req => req.url === '/api/expenses/');
    expect(request.request.params.get('offset')).toBe('200');
    request.flush({ total: 12, limit: 100, offset: 200, items: items(2) });

    expect(component.pageNo).toBe(2);
    expect(component.expenses.length).toBe(2);
  });

  it('should apply query-string filters and sorting when loading', () => {
    httpMock.expectOne(req => req.url === '/api/expenses/')
      .flush({ total: 12, limit: 5, offset: 0, items: items(5) });

    queryParams.next(convertToParamMap({
      notes_like: 'coffee', qty_min: '-20', date_from: '2026-01-01',
      sort: 'qty', order: 'desc'
    }));

    const request = httpMock.expectOne(req => req.url === '/api/expenses/');
    expect(request.request.params.get('notes_like')).toBe('coffee');
    expect(request.request.params.get('qty_min')).toBe('-20');
    expect(request.request.params.get('date_from')).toBe('2026-01-01');
    expect(request.request.params.get('sort')).toBe('qty');
    expect(request.request.params.get('order')).toBe('desc');
    request.flush({ total: 4, limit: 5, offset: 0, items: items(4) });

    expect(component.filterForm.value.notes_like).toBe('coffee');
    expect(component.pages).toBe(1);
  });

  it('should load category expenses with pagination', () => {
    httpMock.expectOne(req => req.url === '/api/expenses/')
      .flush({ total: 12, limit: 5, offset: 0, items: items(5) });

    params.next(convertToParamMap({ categoryId: '2', pageNo: '1' }));

    const request = httpMock.expectOne(req => req.url === '/api/expenses/category/2');
    expect(request.request.params.get('offset')).toBe('100');
    request.flush({ total: 7, limit: 100, offset: 100, items: items(2) });

    expect(component.categoryId).toBe(2);
    expect(component.pages).toBe(1);
  });

  it('should navigate to page zero with the active filters when applying them', () => {
    httpMock.expectOne(req => req.url === '/api/expenses/')
      .flush({ total: 12, limit: 5, offset: 0, items: items(5) });

    const navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    component.filterForm.setValue({
      category: '', qty_min: '', qty_max: '-5', date_from: '', date_to: '',
      notes_like: 'coffee', sort: 'date_time', order: 'desc'
    });

    component.applyFilters();

    expect(navigate).toHaveBeenCalledWith(['/expenses', 0], {
      queryParams: { qty_max: '-5', notes_like: 'coffee', sort: 'date_time', order: 'desc' }
    });
  });

  it('should clear the filters and return to the first page', () => {
    httpMock.expectOne(req => req.url === '/api/expenses/')
      .flush({ total: 12, limit: 5, offset: 0, items: items(5) });

    const navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    component.filterForm.patchValue({ notes_like: 'coffee', order: 'desc' });

    component.clearFilters();

    expect(component.filterForm.value.notes_like).toBe('');
    expect(component.filterForm.value.order).toBe('asc');
    expect(component.filterForm.value.category).toBe('');
    expect(navigate).toHaveBeenCalledWith(['/expenses', 0], { queryParams: {} });
  });

  it('should filter by category on the general expenses list', () => {
    httpMock.expectOne(req => req.url === '/api/expenses/')
      .flush({ total: 12, limit: 5, offset: 0, items: items(5) });

    const navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    component.filterForm.patchValue({ category: '2' });
    component.applyFilters();

    expect(navigate).toHaveBeenCalledWith(['/expenses', 0], { queryParams: { category: '2' } });
  });
});
