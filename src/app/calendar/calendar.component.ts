import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, effect } from '@angular/core';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { AuthService } from '../auth.service';
import { CategoriesService } from '../categories.service';
import { Category } from '../Category';
import { Expense } from '../Expense';
import { ExpensesService } from '../expenses.service';
import { I18nService } from '../i18n/i18n.service';

interface CalendarCell {
  day: number | null;
  date: string;
  items: { category: string; amount: number }[];
  total: number;
}

@Component({
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-calendar',
  templateUrl: './calendar.component.html',
  styleUrls: ['./calendar.component.css']
})
export class CalendarComponent implements OnInit, OnDestroy {
  loading = false;
  error = '';
  expenses: Expense[] = [];
  categories: Category[] = [];
  selectedMonth = '';
  availableMonths: string[] = [];
  calendarWeeks: CalendarCell[][] = [];

  constructor(
    private auth: AuthService,
    private router: Router,
    private expensesService: ExpensesService,
    private categoriesService: CategoriesService,
    public i18n: I18nService
  ) {
    effect(() => {
      this.i18n.language();
      if (this.expenses.length || this.categories.length) {
        this.build();
      }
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
    this.calendarWeeks = [];
    if (!this.selectedMonth) return;
    const [y, m] = this.selectedMonth.split('-').map(Number);
    if (!y || !m) return;
    const first = new Date(y, m - 1, 1);
    const daysInMonth = new Date(y, m, 0).getDate();
    const startOffset = (first.getDay() + 6) % 7;
    const byDate = new Map<string, { category: string; amount: number }[]>();
    for (const expense of this.expenses) {
      const date = new Date(expense.date_time);
      if (this.formatMonth(date) !== this.selectedMonth) continue;
      const day = this.formatDay(date);
      const list = byDate.get(day) || [];
      list.push({ category: this.categoryName(expense.category), amount: Number(expense.qty || 0) });
      byDate.set(day, list);
    }
    const cells: CalendarCell[] = [];
    for (let i = 0; i < startOffset; i++) cells.push({ day: null, date: '', items: [], total: 0 });
    for (let d = 1; d <= daysInMonth; d++) {
      const date = `${this.selectedMonth}-${String(d).padStart(2, '0')}`;
      const items = byDate.get(date) || [];
      cells.push({ day: d, date, items, total: items.reduce((s, it) => s + it.amount, 0) });
    }
    while (cells.length % 7 !== 0) cells.push({ day: null, date: '', items: [], total: 0 });
    for (let i = 0; i < cells.length; i += 7) this.calendarWeeks.push(cells.slice(i, i + 7));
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
}
