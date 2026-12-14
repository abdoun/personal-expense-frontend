import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, effect } from '@angular/core';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { AuthService } from '../auth.service';
import { CategoriesService } from '../categories.service';
import { Category } from '../Category';
import { Expense } from '../Expense';
import { ExpensesService } from '../expenses.service';
import { I18nService } from '../i18n/i18n.service';

interface SheetRow {
  day: number;
  weekday: string;
  date: string;
  values: (number | null)[];
  total: number;
}

@Component({
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-sheet',
  templateUrl: './sheet.component.html',
  styleUrls: ['./sheet.component.css']
})
export class SheetComponent implements OnInit, OnDestroy {
  loading = false;
  error = '';
  expenses: Expense[] = [];
  categories: Category[] = [];
  selectedMonth = '';
  availableMonths: string[] = [];
  sheetCategories: string[] = [];
  sheetRows: SheetRow[] = [];
  sheetColumnTotals: number[] = [];
  sheetGrandTotal = 0;
  sheetColumnAverages: number[] = [];
  sheetAverageTotal = 0;

  constructor(
    private auth: AuthService,
    private router: Router,
    private expensesService: ExpensesService,
    private categoriesService: CategoriesService,
    public i18n: I18nService
  ) {
    effect(() => {
      this.i18n.language();
      if (this.expenses.length || this.categories.length) this.build();
    });
  }

  ngOnInit(): void {
    if (!this.auth.getToken()) { this.router.navigate(['/userarea']); return; }
    this.loadData();
  }

  ngOnDestroy(): void {}

  private async loadData(): Promise<void> {
    this.loading = true;
    this.error = '';
    try {
      const catResult = await firstValueFrom(this.categoriesService.getCategories({ limit: 100 }));
      this.categories = catResult?.items || [];
      this.expenses = await this.loadAllExpenses();
      const months = new Set<string>();
      for (const e of this.expenses) {
        const m = this.formatMonth(new Date(e.date_time));
        if (m !== this.i18n.t('Unknown')) months.add(m);
      }
      this.availableMonths = Array.from(months).sort().reverse();
      this.selectedMonth = this.availableMonths[0] || '';
      this.build();
    } catch {
      this.error = this.i18n.t('Could not load report data.');
    } finally {
      this.loading = false;
    }
  }

  private async loadAllExpenses(): Promise<Expense[]> {
    const all: Expense[] = [];
    let offset = 0;
    let total = 0;
    do {
      const page = await firstValueFrom(this.expensesService.getAllExpenses({ limit: 100, offset, sort: 'date_time', order: 'desc' }));
      const items: Expense[] = page?.items || [];
      total = typeof page?.total === 'number' ? page.total : items.length;
      all.push(...items);
      offset += 100;
      if (offset > 1000) break;
    } while (all.length < total);
    return all;
  }

  onMonthChange(value: string): void { this.selectedMonth = value; this.build(); }

  private build(): void {
    this.sheetCategories = [];
    this.sheetRows = [];
    this.sheetColumnTotals = [];
    this.sheetGrandTotal = 0;
    this.sheetColumnAverages = [];
    this.sheetAverageTotal = 0;
    if (!this.selectedMonth) return;
    const [y, m] = this.selectedMonth.split('-').map(Number);
    if (!y || !m) return;
    const daysInMonth = new Date(y, m, 0).getDate();
    const monthExpenses = this.expenses.filter(e => this.formatMonth(new Date(e.date_time)) === this.selectedMonth);
    const usedCats = new Set<string>();
    for (const e of monthExpenses) usedCats.add(this.categoryName(e.category));
    const ordered = this.categories.map(c => c.name).filter(n => usedCats.has(n));
    for (const name of Array.from(usedCats)) { if (!ordered.includes(name)) ordered.push(name); }
    this.sheetCategories = ordered;
    this.sheetColumnTotals = ordered.map(() => 0);
    for (let d = 1; d <= daysInMonth; d++) {
      const date = `${this.selectedMonth}-${String(d).padStart(2, '0')}`;
      const values = ordered.map(() => null as number | null);
      const dayExpenses = monthExpenses.filter(e => this.formatDay(new Date(e.date_time)) === date);
      for (const e of dayExpenses) {
        const idx = ordered.indexOf(this.categoryName(e.category));
        if (idx >= 0) values[idx] = (values[idx] || 0) + Number(e.qty || 0);
      }
      let total = 0;
      values.forEach((v, i) => { if (v !== null) { total += v; this.sheetColumnTotals[i] += v; } });
      const dt = new Date(y, m - 1, d);
      const weekday = dt.toLocaleDateString(this.i18n.language(), { weekday: 'short' });
      this.sheetRows.push({ day: d, weekday, date, values, total });
    }
    this.sheetGrandTotal = this.sheetColumnTotals.reduce((a, b) => a + b, 0);
    const days = daysInMonth;
    this.sheetColumnAverages = this.sheetColumnTotals.map(t => days ? +(t / days).toFixed(2) : 0);
    this.sheetAverageTotal = days ? +(this.sheetGrandTotal / days).toFixed(2) : 0;
  }

  private formatDay(date: Date): string {
    if (isNaN(date.getTime())) return this.i18n.t('Unknown');
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }
  private formatMonth(date: Date): string {
    if (isNaN(date.getTime())) return this.i18n.t('Unknown');
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
  }
  categoryName(category: number | string): string {
    const found = this.categories.find(c => c.id === Number(category));
    return found ? found.name : this.i18n.t('Category') + ' ' + category;
  }

  amountClass(v: number | null): string {
    if (v === null || v === 0) return '';
    return v < 0 ? 'text-danger' : 'text-success';
  }
}
