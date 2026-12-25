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
  importSummary: { imported: number; skipped: number } | null = null;
  importFailed = false;
  filtersOpen = true;

  // Values match the backend's allow-listed filter/sort parameter names.
  filterForm = new FormGroup({
    category: new FormControl(''),
    date_from: new FormControl(''),
    date_to: new FormControl(''),
    notes_like: new FormControl(''),
    sort: new FormControl('date_time'),
    order: new FormControl('desc')
  });

  private routeSub = new Subscription();
  private loadToken = 0;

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
    this.filterForm.setValue({
      category: queryParams.get('category') ?? '',
      date_from: queryParams.get('date_from') ?? '',
      date_to: queryParams.get('date_to') ?? '',
      notes_like: queryParams.get('notes_like') ?? '',
      sort: queryParams.get('sort') ?? 'date_time',
      order: queryParams.get('order') ?? 'desc'
    });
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

  navigateToPage(pageNo: number): void {
    this.router.navigate(this.routeCommands(pageNo), { queryParams: this.currentQueryParams() });
  }

  applyFilters(): void {
    // Changing filters always restarts at the first page.
    this.navigateToPage(0);
  }

  clearFilters(): void {
    this.filterForm.reset({
      category: '', date_from: '', date_to: '', notes_like: '',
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
        if (offset > 5000) break;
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

  /** Imports expenses from a CSV file in the same format produced by exportData(). */
  async importData(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;

    this.importing = true;
    this.importSummary = null;
    this.importFailed = false;
    try {
      const text = await file.text();
      this.importSummary = await this.importCsv(text);
      this.loadExpenses();
    } catch {
      this.importFailed = true;
    } finally {
      this.importing = false;
    }
  }

  private async importCsv(text: string): Promise<{ imported: number; skipped: number }> {
    const rows = this.parseCsv(text);
    if (!rows.length) return { imported: 0, skipped: 0 };

    const header = rows[0].map(cell => cell.trim().toLowerCase());
    const hasHeader = header.includes('qty') && header.includes('category');
    const column = (name: string, fallback: number): number => {
      const index = hasHeader ? header.indexOf(name) : -1;
      return index >= 0 ? index : fallback;
    };
    const dateCol = column('date_time', 1);
    const categoryCol = column('category', 2);
    const qtyCol = column('qty', 3);
    const notesCol = column('notes', 4);

    let imported = 0;
    let skipped = 0;
    for (const row of rows.slice(hasHeader ? 1 : 0)) {
      const categoryText = (row[categoryCol] ?? '').trim();
      const qtyText = (row[qtyCol] ?? '').trim();
      const dateTime = (row[dateCol] ?? '').trim();
      const notes = row[notesCol] ?? '';
      const category = this.categories.find(c =>
        (c.name || '').toLowerCase() === categoryText.toLowerCase() || String(c.id) === categoryText
      );
      const qty = Number(qtyText);
      if (!category || qtyText === '' || !Number.isFinite(qty) || !dateTime) {
        skipped++;
        continue;
      }
      try {
        await firstValueFrom(this.expensesService.addExpense(qty, category.id, dateTime, notes));
        imported++;
      } catch {
        skipped++;
      }
    }
    return { imported, skipped };
  }

  /** Parses RFC 4180 style CSV, including quoted commas, escaped quotes and CRLF. */
  private parseCsv(text: string): string[][] {
    const input = text.replace(/^\uFEFF/, '');
    const rows: string[][] = [];
    let row: string[] = [];
    let field = '';
    let inQuotes = false;

    for (let i = 0; i < input.length; i++) {
      const ch = input[i];
      if (inQuotes) {
        if (ch === '"') {
          if (input[i + 1] === '"') {
            field += '"';
            i++;
          } else {
            inQuotes = false;
          }
        } else {
          field += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(field);
        field = '';
      } else if (ch === '\n' || ch === '\r') {
        if (ch === '\r' && input[i + 1] === '\n') i++;
        row.push(field);
        field = '';
        if (row.some(cell => cell.trim() !== '')) rows.push(row);
        row = [];
      } else {
        field += ch;
      }
    }
    row.push(field);
    if (row.some(cell => cell.trim() !== '')) rows.push(row);
    return rows;
  }

  getCategories(): void {
    // The backend caps list results at 100; request the maximum so every
    // category is available in the edit form dropdown.
    this.categoriesService.getCategories({ limit: 100 })
      .subscribe(result => this.categories = result.items);
  }

  async deleteExpense(id: number) {
    $('#deleteButton-' + id).html('<div class="text-center"><div class="spinner-border" role="status"><span class="visually-hidden">Loading...</span></div></div>');
    this.expensesService.deleteExpense(id).subscribe(result => {
      this.msg = result;
      this.success = true;
    });
    await this.delay(3000);
    $('#deleteButton-' + id).html('Delete');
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
