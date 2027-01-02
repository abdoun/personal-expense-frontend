import { ChangeDetectionStrategy, Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, ParamMap, Params, Router } from '@angular/router';
import { combineLatest, Subscription, firstValueFrom } from 'rxjs';
import { ExpensesService } from '../expenses.service';
import { Expense } from '../Expense';
import { AuthService } from '../auth.service';
import { I18nService } from '../i18n/i18n.service';
import { UsersService } from '../users.service';
import { User } from '../User';
import { Category } from '../Category';
import { FormGroup, FormControl } from '@angular/forms';
import { CategoriesService } from '../categories.service';
import { ListParams } from '../pagination';
import {
  IMPORT_BATCH_SIZE, ImportExpenseRow, ImportRowError, parseExpenseImport
} from '../expenses-import';

//import { $ } from 'protractor';
// This lets me use jquery
declare var $: any;

@Component({
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-expenses',
  templateUrl: './expenses.component.html',
  styleUrls: ['./expenses.component.css']
})
export class ExpensesComponent implements OnInit, OnDestroy {

  expenses: Expense[] = [];
  expense: Expense;
  user: User;
  categoryId: number = 0;
  categories: Category[] = [];
  editExpenseForm = new FormGroup({
    qty: new FormControl(0),
    category: new FormControl(1),
    date_time: new FormControl(new Date().toISOString().split('T')[0]),
    notes: new FormControl('')
  });
  msg: string = '';
  success: boolean = false;

  count: number = 0;
  readonly pageResults: number = 100;
  pageNo: number = 0;
  pages: number = 1;
  loading: boolean = false;
  exporting: boolean = false;
  importing: boolean = false;
  deletingId: number | null = null;
  importFileName = '';
  importFatalError = '';
  importRows: ImportExpenseRow[] = [];
  importReport: {
    totalRows: number;
    validRows: number;
    invalidRows: number;
    imported: number;
    errors: ImportRowError[];
    createdCategories: string[];
    done: boolean;
  } | null = null;
  importBatchNo = 0;
  importBatchCount = 0;
  filtersOpen = true;

  // Values match the backend's allow-listed filter/sort parameter names.
  filterForm = new FormGroup({
    category: new FormControl(''),
    type: new FormControl(''),
    date_from: new FormControl(''),
    date_to: new FormControl(''),
    notes_like: new FormControl(''),
    sort: new FormControl('date_time'),
    order: new FormControl('desc')
  });

  private routeSub = new Subscription();
  private loadToken = 0;
  private useDefaultMonth = true;

  constructor(private route: ActivatedRoute,
    private router: Router,
    private expensesService: ExpensesService,
    private auth: AuthService,
    private usersService: UsersService,
    private categoriesService: CategoriesService,
    public i18n: I18nService) { }

  ngOnInit(): void {
    if (!this.auth.getToken()) {
      this.router.navigate(['/userarea']);
      return;
    }

    this.filtersOpen = typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? !window.matchMedia('(max-width: 767.98px)').matches
      : true;

    this.usersService.showUser(this.auth.getUserId()).subscribe(user => this.user = user);
    this.getCategories();

    // Re-load whenever the page, category or query-string filters change;
    // Angular reuses this component across those navigations.
    this.routeSub.add(
      combineLatest([this.route.paramMap, this.route.queryParamMap]).subscribe(([params, queryParams]) => {
        this.pageNo = Number(params.get('pageNo')) || 0;
        this.categoryId = Number(params.get('categoryId')) || 0;
        this.syncFilterForm(queryParams);
        this.loadExpenses();
      })
    );
  }

  ngOnDestroy(): void {
    this.routeSub.unsubscribe();
  }

  get categoryName(): string {
    const category = this.categories.find(item => item.id === this.categoryId);
    return category ? category.name : '';
  }

  /** The list endpoint returns category ids; the category endpoint returns names. */
  categoryLabel(expense: Expense): string {
    const category = this.categories.find(item => item.id === Number(expense.category));
    return category ? category.name : String(expense.category);
  }

  private syncFilterForm(queryParams: ParamMap): void {
    const hasDateFilter = queryParams.has('date_from') || queryParams.has('date_to');
    const range = this.useDefaultMonth && !hasDateFilter ? this.currentMonthRange() : null;
    this.filterForm.setValue({
      category: queryParams.get('category') ?? '',
      type: queryParams.get('type') ?? '',
      date_from: queryParams.get('date_from') ?? range?.from ?? '',
      date_to: queryParams.get('date_to') ?? range?.to ?? '',
      notes_like: queryParams.get('notes_like') ?? '',
      sort: queryParams.get('sort') ?? 'date_time',
      order: queryParams.get('order') ?? 'desc'
    });
  }

  /** Defaults the expenses view to the current calendar month. */
  private currentMonthRange(): { from: string; to: string } {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const pad = (n: number) => String(n).padStart(2, '0');
    const lastDay = new Date(year, month + 1, 0).getDate();
    return {
      from: `${year}-${pad(month + 1)}-01`,
      to: `${year}-${pad(month + 1)}-${pad(lastDay)}`
    };
  }

  private listParams(): ListParams {
    const value = this.filterForm.value;
    return {
      limit: this.pageResults,
      offset: this.pageNo * this.pageResults,
      sort: value.sort || 'date_time',
      order: (value.order as 'asc' | 'desc') || 'desc',
      // Category is scoped by the route on /expenses/category/:id; otherwise
      // allow filtering by category on the general list.
      category: this.categoryId ? null : (value.category || null),
      // Positive qty is income, negative qty is outcome (zero is neither).
      qty_min: value.type === 'income' ? 1 : null,
      qty_max: value.type === 'outcome' ? -1 : null,
      date_from: value.date_from || null,
      date_to: value.date_to || null,
      notes_like: value.notes_like || null
    };
  }

  private loadExpenses(): void {
    this.loading = true;
    const token = ++this.loadToken;
    const params = this.listParams();
    const request = this.categoryId
      ? this.expensesService.getExpensesByCategoryId(this.categoryId, params)
      : this.expensesService.getAllExpenses(params);

    request.subscribe({
      next: result => {
        if (token !== this.loadToken) {
          return;
        }
        this.expenses = result.items;
        this.count = result.total;
        this.pages = Math.max(1, Math.ceil(result.total / this.pageResults));
        this.loading = false;
      },
      error: () => {
        if (token !== this.loadToken) {
          return;
        }
        this.expenses = [];
        this.count = 0;
        this.pages = 1;
        this.loading = false;
      }
    });
  }

  private routeCommands(pageNo: number): (string | number)[] {
    return this.categoryId
      ? ['/expenses', 'category', this.categoryId, pageNo]
      : ['/expenses', pageNo];
  }

  private currentQueryParams(): Params {
    const value = this.filterForm.value;
    const queryParams: Params = {};
    if (!this.categoryId && value.category) {
      queryParams['category'] = value.category;
    }
    if (value.type) {
      queryParams['type'] = value.type;
    }
    for (const key of ['date_from', 'date_to', 'notes_like']) {
      if (value[key]) {
        queryParams[key] = value[key];
      }
    }
    if (value.sort && value.sort !== 'date_time') {
      queryParams['sort'] = value.sort;
    }
    if (value.order && value.order !== 'desc') {
      queryParams['order'] = value.order;
    }
    return queryParams;
  }

  /** First 3 pages, an ellipsis, and the last 3 pages (1-based page numbers). */
  get pageItems(): (number | 'ellipsis')[] {
    const total = Math.max(1, this.pages);
    if (total <= 6) {
      return Array.from({ length: total }, (_, i) => i + 1);
    }
    const first = [1, 2, 3];
    const last: number[] = [];
    for (let p = Math.max(total - 2, 4); p <= total; p++) last.push(p);
    return [...first, 'ellipsis', ...last];
  }

  navigateToPage(pageNo: number): void {
    this.router.navigate(this.routeCommands(pageNo), { queryParams: this.currentQueryParams() });
  }

  applyFilters(): void {
    // Changing filters always restarts at the first page.
    this.navigateToPage(0);
  }

  clearFilters(): void {
    this.useDefaultMonth = false;
    this.filterForm.reset({
      category: '', type: '', date_from: '', date_to: '', notes_like: '',
      sort: 'date_time', order: 'desc'
    });
    this.router.navigate(this.routeCommands(0), { queryParams: {} });
  }

  async exportData(): Promise<void> {
    this.exporting = true;
    try {
      const base = this.listParams();
      const all: Expense[] = [];
      let offset = 0;
      let total = 0;
      do {
        const params: ListParams = { ...base, limit: 100, offset };
        const result = await firstValueFrom(
          this.categoryId
            ? this.expensesService.getExpensesByCategoryId(this.categoryId, params)
            : this.expensesService.getAllExpenses(params)
        );
        const items = result?.items || [];
        total = typeof result?.total === 'number' ? result.total : items.length;
        all.push(...items);
        offset += 100;
        if (!items.length) break;
      } while (all.length < total);

      const header = ['id', 'date_time', 'category', 'qty', 'notes'];
      const escape = (v: unknown) => {
        const s = String(v ?? '');
        return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
      };
      const rows = all.map(e => [e.id, e.date_time, this.categoryLabel(e), e.qty, e.notes].map(escape).join(','));
      const csv = [header.join(','), ...rows].join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'expenses.csv';
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      this.exporting = false;
    }
  }

  /** Reads and validates the selected .csv/.txt file; the report stays in the modal. */
  onImportFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    this.importRows = [];
    this.importReport = null;
    this.importFatalError = '';
    this.importBatchNo = 0;
    this.importBatchCount = 0;
    this.importFileName = file?.name ?? '';
    if (!file) return;

    if (!/\.(csv|txt)$/i.test(file.name)) {
      this.importFatalError = 'Only .csv or .txt files are allowed.';
      return;
    }

    file.text().then(text => {
      const parsed = parseExpenseImport(text);
      if (parsed.fatalError) {
        this.importFatalError = parsed.fatalError;
        return;
      }
      this.importRows = parsed.rows;
      this.importReport = {
        totalRows: parsed.totalRows,
        validRows: parsed.rows.length,
        invalidRows: parsed.errors.length,
        imported: 0,
        errors: [...parsed.errors],
        createdCategories: [],
        done: false
      };
    }).catch(() => {
      this.importFatalError = 'Could not read the file.';
    });
  }

  /** Sends validated rows in batches of 100; the backend creates missing categories. */
  async runImport(): Promise<void> {
    if (!this.importRows.length || !this.importReport || this.importing) return;
    this.importing = true;
    this.importFatalError = '';
    this.importBatchCount = Math.ceil(this.importRows.length / IMPORT_BATCH_SIZE);
    const created = new Set<string>(this.importReport.createdCategories);
    const errors: ImportRowError[] = [...this.importReport.errors];
    let imported = 0;

    try {
      for (let i = 0; i < this.importRows.length; i += IMPORT_BATCH_SIZE) {
        this.importBatchNo = Math.floor(i / IMPORT_BATCH_SIZE) + 1;
        const batch = this.importRows.slice(i, i + IMPORT_BATCH_SIZE);
        const result = await firstValueFrom(this.expensesService.importExpenses(batch));
        imported += result.inserted || 0;
        for (const name of result.createdCategories || []) created.add(name);
        errors.push(...(result.errors || []));
      }
      this.importReport = {
        ...this.importReport,
        imported,
        errors,
        createdCategories: Array.from(created),
        done: true
      };
      this.getCategories();
      this.loadExpenses();
    } catch {
      this.importFatalError = 'Import failed.';
      this.importReport = {
        ...this.importReport,
        imported,
        errors,
        createdCategories: Array.from(created),
        done: false
      };
    } finally {
      this.importing = false;
    }
  }

  getCategories(): void {
    // The backend caps list results at 100; request the maximum so every
    // category is available in the edit form dropdown.
    this.categoriesService.getCategories({ limit: 100 })
      .subscribe(result => this.categories = result.items);
  }

  async deleteExpense(id: number) {
    if (this.deletingId !== null) return;
    this.deletingId = id;
    this.expensesService.deleteExpense(id).subscribe(result => {
      this.msg = result;
      this.success = true;
    });
    await this.delay(3000);
    this.deletingId = null;
    location.reload();
  }

  async editExpense(id: number) {
    $('#loading').html('<div class="text-center"><div class="spinner-border" role="status"><span class="visually-hidden">Loading...</span></div></div>');      this.msg = '';
    this.msg = '';
    this.success = false;
    this.expensesService.showExpense(id).subscribe(expense => this.expense = expense);
    await this.delay(2000);
    this.editExpenseForm.setValue({qty: this.expense.qty, notes: this.expense.notes, category: this.expense.category, date_time: new Date(this.expense.date_time).toISOString().split('T')[0] });
    $('#loading').html('');
    this.editExpenseForm.setValue({qty: this.expense.qty, notes: this.expense.notes, category: this.expense.category, date_time: this.expense.date_time});
  }

  addExpense() {
      $('#loading').html('<div class="text-center"><div class="spinner-border" role="status"><span class="visually-hidden">Loading...</span></div></div>');
      this.msg = '';
      this.success = false;
      this.expense = null;
      this.editExpenseForm.setValue({qty: 0, notes: '', category: 1, date_time: new Date().toDateString()});
      $('#loading').html('');
    }

    async onSubmit() {
      this.msg = '';
      this.success = false;
      if (this.editExpenseForm.valid) {
        $('#loading').html('<div class="text-center"><div class="spinner-border" role="status"><span class="visually-hidden">Loading...</span></div></div>');
        let expenseId = 0;
        if(this.expense !== null) {
          this.expensesService.updateExpense(this.expense.id,
                this.editExpenseForm.value.qty,
                this.editExpenseForm.value.category,
                this.editExpenseForm.value.date_time,
                this.editExpenseForm.value.notes)
        .subscribe(data => expenseId = data);
        } else {
          this.expensesService.addExpense(this.editExpenseForm.value.qty,
                this.editExpenseForm.value.category,
                this.editExpenseForm.value.date_time,
                this.editExpenseForm.value.notes)
        .subscribe(data => expenseId = data);
        }
        await this.delay(3000);
        $('#loading').html('');
        if(expenseId > 0) {
          this.msg = this.i18n.t('it is updated');
          this.success = true;
        } else {
          this.msg = this.i18n.t('sorry, the update was not successful!');
        }
      }
    }

  refresh(): void
  {
    location.reload();
  }

  private delay(ms: number)
  {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

}
