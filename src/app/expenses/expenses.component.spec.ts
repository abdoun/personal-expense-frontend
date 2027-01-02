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
import { IconComponent } from '../icon/icon.component';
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
      declarations: [ExpensesComponent, IconComponent],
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
    expect(request.request.params.get('sort')).toBe('date_time');
    expect(request.request.params.get('order')).toBe('desc');
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    const month = `${now.getFullYear()}-${pad(now.getMonth() + 1)}`;
    expect(request.request.params.get('date_from')).toBe(`${month}-01`);
    expect(request.request.params.get('date_to')).toBe(`${month}-${pad(new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate())}`);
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
      notes_like: 'coffee', date_from: '2026-01-01',
      sort: 'qty', order: 'desc'
    }));

    const request = httpMock.expectOne(req => req.url === '/api/expenses/');
    expect(request.request.params.get('notes_like')).toBe('coffee');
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
      category: '', type: '', date_from: '', date_to: '',
      notes_like: 'coffee', sort: 'qty', order: 'asc'
    });

    component.applyFilters();

    expect(navigate).toHaveBeenCalledWith(['/expenses', 0], {
      queryParams: { notes_like: 'coffee', sort: 'qty', order: 'asc' }
    });
  });

  it('should clear the filters and return to the first page', () => {
    httpMock.expectOne(req => req.url === '/api/expenses/')
      .flush({ total: 12, limit: 5, offset: 0, items: items(5) });

    const navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    component.filterForm.patchValue({ notes_like: 'coffee', order: 'asc', sort: 'qty' });

    component.clearFilters();

    expect(component.filterForm.value.notes_like).toBe('');
    expect(component.filterForm.value.order).toBe('desc');
    expect(component.filterForm.value.sort).toBe('date_time');
    expect(component.filterForm.value.category).toBe('');
    expect(navigate).toHaveBeenCalledWith(['/expenses', 0], { queryParams: {} });
  });

  const selectFile = async (name: string, content: string): Promise<void> => {
    const file = { name, text: async () => content } as File;
    const input = { files: [file], value: name } as unknown as HTMLInputElement;
    component.onImportFileSelected({ target: input } as unknown as Event);
    for (let i = 0; i < 5; i++) await Promise.resolve();
  };

  it('should reject files that are neither csv nor txt', async () => {
    httpMock.expectOne(req => req.url === '/api/expenses/')
      .flush({ total: 1, limit: 100, offset: 0, items: items(1) });

    await selectFile('expenses.xlsx', 'date_time,category,qty\n2026-01-01,Food,-5');
    expect(component.importFatalError).toBe('Only .csv or .txt files are allowed.');
    expect(component.importReport).toBeNull();
  });

  it('should validate every row and show a report in the import modal', async () => {
    httpMock.expectOne(req => req.url === '/api/expenses/')
      .flush({ total: 1, limit: 100, offset: 0, items: items(1) });

    const csv = 'date_time,category,qty,notes\n'
      + '2026-11-08 10:00:00,Food,-12,"coffee, ""special"""\n'
      + '2026-11-09 10:00:00,New Category,-5,invalid qty below\n'
      + '2026-02-31,New Category,-5.5,bad date and qty\n';
    await selectFile('expenses.txt', csv);

    expect(component.importFatalError).toBe('');
    expect(component.importFileName).toBe('expenses.txt');
    expect(component.importReport?.totalRows).toBe(3);
    expect(component.importReport?.validRows).toBe(2);
    expect(component.importReport?.invalidRows).toBe(1);
    expect(component.importReport?.errors).toEqual([{
      row: 4, message: 'Invalid date_time (use YYYY-MM-DD HH:MM:SS or YYYY-MM-DD); Invalid qty (must be a whole number)'
    }]);
    expect(component.importRows[0]).toEqual({
      row: 2, date_time: '2026-11-08 10:00:00', category: 'Food', qty: -12, notes: 'coffee, "special"'
    });
    expect(component.importRows[1].category).toBe('New Category');
  });

  it('should import validated rows in batches of 100 and report new categories', async () => {
    httpMock.expectOne(req => req.url === '/api/expenses/')
      .flush({ total: 1, limit: 100, offset: 0, items: items(1) });

    const csv = ['date_time,category,qty,notes']
      .concat(Array.from({ length: 105 }, (_, i) =>
        `2026-01-01 10:00:00,${i % 2 ? 'New Category' : 'Food'},-${i + 1},row ${i + 1}`))
      .join('\n');
    await selectFile('expenses.csv', csv);
    expect(component.importRows.length).toBe(105);

    const pending = component.runImport();
    const batches = httpMock.match(r => r.url === '/api/expenses/import');
    expect(batches.length).toBe(1);
    expect((batches[0].request.body as { rows: unknown[] }).rows.length).toBe(100);
    batches[0].flush({ inserted: 100, createdCategories: ['New Category'], errors: [] });

    for (let i = 0; i < 10 && !component.importReport?.done; i++) await Promise.resolve();
    const second = httpMock.match(r => r.url === '/api/expenses/import');
    expect(second.length).toBe(1);
    expect((second[0].request.body as { rows: unknown[] }).rows.length).toBe(5);
    second[0].flush({ inserted: 5, createdCategories: [], errors: [] });

    await pending;
    expect(component.importReport?.imported).toBe(105);
    expect(component.importReport?.createdCategories).toEqual(['New Category']);
    expect(component.importReport?.done).toBe(true);
    expect(component.importing).toBe(false);
    httpMock.expectOne(req => req.url === '/api/categories/')
      .flush({ total: 1, limit: 100, offset: 0, items: [{ id: 2, name: 'Food', notes: '', user: 5 }] });
    httpMock.expectOne(req => req.url === '/api/expenses/')
      .flush({ total: 106, limit: 100, offset: 0, items: items(5) });
  });

  it('should use icon-only edit and delete buttons and show import guidance', () => {
    httpMock.expectOne(req => req.url === '/api/expenses/')
      .flush({ total: 1, limit: 100, offset: 0, items: items(1) });
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;

    for (const label of ['Edit', 'Delete']) {
      const buttons = Array.from(root.querySelectorAll(`button[aria-label="${label}"]`));
      expect(buttons.length).toBe(1);
      expect(buttons[0].querySelector('app-icon .app-icon')).toBeTruthy();
      expect(buttons[0].textContent?.trim()).toBe('');
    }
    expect(root.textContent).toContain('Import CSV help');

    const toolbar = root.querySelector('.d-flex.flex-wrap.align-items-center') as HTMLElement;
    expect(toolbar.textContent).toContain('Hide filters');
    expect(toolbar.textContent).toContain('Export data');
    expect(toolbar.textContent).toContain('Import data');

    expect(root.querySelector('table')?.compareDocumentPosition(root.querySelector('nav[aria-label="Expense pages"]')!))
      .toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  });

  it('should show first three, ellipsis, and last three page numbers', () => {
    httpMock.expectOne(req => req.url === '/api/expenses/')
      .flush({ total: 2000, limit: 100, offset: 0, items: items(5) });

    expect(component.pages).toBe(20);
    expect(component.pageItems).toEqual([1, 2, 3, 'ellipsis', 18, 19, 20]);

    component.pages = 6;
    expect(component.pageItems).toEqual([1, 2, 3, 4, 5, 6]);

    component.pages = 1;
    expect(component.pageItems).toEqual([1]);

    fixture.detectChanges();
    const links = Array.from((fixture.nativeElement as HTMLElement)
      .querySelectorAll('nav[aria-label="Expense pages"] .page-link'))
      .map(el => el.textContent?.trim());
    expect(links).toEqual(['Previous', '1', 'Next']);
  });

  it('should filter by category on the general expenses list', () => {
    httpMock.expectOne(req => req.url === '/api/expenses/')
      .flush({ total: 12, limit: 5, offset: 0, items: items(5) });

    const navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    component.filterForm.patchValue({ category: '2' });
    component.applyFilters();

    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    const month = `${now.getFullYear()}-${pad(now.getMonth() + 1)}`;
    expect(navigate).toHaveBeenCalledWith(['/expenses', 0], {
      queryParams: {
        category: '2',
        date_from: `${month}-01`,
        date_to: `${month}-${pad(new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate())}`
      }
    });
  });

  it('should filter income and outcome by positive/negative quantity', () => {
    httpMock.expectOne(req => req.url === '/api/expenses/')
      .flush({ total: 12, limit: 5, offset: 0, items: items(5) });
    const navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);

    component.filterForm.patchValue({ type: 'income', date_from: '', date_to: '' });
    component.applyFilters();
    expect(navigate).toHaveBeenCalledWith(['/expenses', 0], { queryParams: { type: 'income' } });

    queryParams.next(convertToParamMap({ type: 'income' }));
    const income = httpMock.expectOne(req => req.url === '/api/expenses/');
    expect(income.request.params.get('qty_min')).toBe('1');
    expect(income.request.params.get('qty_max')).toBeNull();
    income.flush({ total: 2, limit: 100, offset: 0, items: items(2) });

    queryParams.next(convertToParamMap({ type: 'outcome' }));
    const outcome = httpMock.expectOne(req => req.url === '/api/expenses/');
    expect(outcome.request.params.get('qty_max')).toBe('-1');
    expect(outcome.request.params.get('qty_min')).toBeNull();
    outcome.flush({ total: 10, limit: 100, offset: 0, items: items(5) });
  });
});
