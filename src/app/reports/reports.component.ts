import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, effect } from '@angular/core';
import { Router } from '@angular/router';
import { Chart, registerables } from 'chart.js';
import { firstValueFrom } from 'rxjs';
import { AuthService } from '../auth.service';
import { CategoriesService } from '../categories.service';
import { Category } from '../Category';
import { Expense } from '../Expense';
import { ExpensesService } from '../expenses.service';
import { loadAllExpenses } from '../expenses-loader';
import { I18nService } from '../i18n/i18n.service';

Chart.register(...registerables);

interface Row {
  label: string;
  total: number;
  count: number;
}

interface CalendarCell {
  day: number | null;
  date: string;
  items: { category: string; amount: number }[];
  total: number;
}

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
  selector: 'app-reports',
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.css']
})
export class ReportsComponent implements OnInit, OnDestroy {
  loading = false;
  error = '';
  expenses: Expense[] = [];
  categories: Category[] = [];

  byCategory: Row[] = [];
  byDay: Row[] = [];
  byMonth: Row[] = [];
  byYear: Row[] = [];
  monthCategoryCats: string[] = [];
  monthCategoryRows: { month: string; values: number[]; total: number }[] = [];
  monthCategoryAverages: number[] = [];
  monthCategoryAvgTotal = 0;

  totalAmount = 0;
  totalCount = 0;
  avgPerDay = 0;
  avgPerMonth = 0;
  activeDayCount = 0;

  selectedYear = 'all';
  availableYears: string[] = [];
  selectedMonth = 'all';
  availableMonths: string[] = Array.from({ length: 12 }, (_, i) => String(i + 1));
  private yearInitialized = false;

  // Calendar / sheet use a concrete month (selectedMonth or latest available)
  displayMonth = '';
  calendarWeeks: CalendarCell[][] = [];
  sheetCategories: string[] = [];
  sheetRows: SheetRow[] = [];
  sheetColumnTotals: number[] = [];
  sheetGrandTotal = 0;

  private charts: Chart[] = [];

  constructor(
    private auth: AuthService,
    private router: Router,
    private expensesService: ExpensesService,
    private categoriesService: CategoriesService,
    public i18n: I18nService
  ) {
    // Rebuild translated labels/charts when the language changes.
    effect(() => {
      this.i18n.language();
      if (this.expenses.length || this.categories.length) {
        this.buildReports();
        setTimeout(() => this.drawCharts(), 0);
      }
    });
  }

  ngOnInit(): void {
    if (!this.auth.getToken()) {
      this.router.navigate(['/userarea']);
      return;
    }
    this.loadData();
  }

  ngOnDestroy(): void {
    this.charts.forEach(chart => chart.destroy());
  }

  private async loadData(): Promise<void> {
    this.loading = true;
    this.error = '';
    try {
      const catResult = await firstValueFrom(this.categoriesService.getCategories({ limit: 100 }));
      this.categories = catResult && catResult.items ? catResult.items : [];
      this.expenses = await loadAllExpenses(this.expensesService);
      this.buildReports();
      // Let the view render canvases before drawing charts.
      setTimeout(() => this.drawCharts(), 0);
    } catch (e) {
      this.error = this.i18n.t('Could not load report data.');
    } finally {
      this.loading = false;
    }
  }

  get selectedMonthLabel(): string {
    if (this.selectedMonth === 'all') return 'all';
    const month = this.selectedMonth.padStart(2, '0');
    return this.selectedYear === 'all' ? month : `${this.selectedYear}-${month}`;
  }

  onYearChange(value: string): void {
    this.selectedYear = value;
    this.selectedMonth = 'all';
    this.yearInitialized = true;
    this.buildReports();
    setTimeout(() => this.drawCharts(), 0);
  }

  onMonthChange(value: string): void {
    this.selectedMonth = value;
    this.buildReports();
    setTimeout(() => this.drawCharts(), 0);
  }

  private buildReports(): void {
    const allYears = new Set<string>();
    for (const expense of this.expenses) {
      const y = this.formatYear(new Date(expense.date_time));
      if (y !== this.i18n.t('Unknown')) allYears.add(y);
    }
    this.availableYears = Array.from(allYears).sort().reverse();
    if (!this.yearInitialized) {
      const now = new Date();
      this.selectedYear = String(now.getFullYear());
      this.selectedMonth = String(now.getMonth() + 1);
      this.yearInitialized = true;
    }

    const yearScoped = this.selectedYear === 'all'
      ? this.expenses
      : this.expenses.filter(e => this.formatYear(new Date(e.date_time)) === this.selectedYear);

    const monthKeys = Array.from(new Set(
      yearScoped.map(e => this.formatMonth(new Date(e.date_time)))
        .filter(m => m !== this.i18n.t('Unknown'))
    )).sort();
    if (this.selectedMonth !== 'all' && !this.availableMonths.includes(this.selectedMonth)) {
      this.selectedMonth = 'all';
    }
    if (this.selectedMonth !== 'all') {
      const year = this.selectedYear === 'all'
        ? (monthKeys[monthKeys.length - 1]?.slice(0, 4) || String(new Date().getFullYear()))
        : this.selectedYear;
      this.displayMonth = `${year}-${this.selectedMonth.padStart(2, '0')}`;
    } else {
      this.displayMonth = monthKeys[monthKeys.length - 1] || '';
    }

    const monthNumber = this.selectedMonth === 'all' ? null : Number(this.selectedMonth);
    const filtered = monthNumber === null
      ? yearScoped
      : yearScoped.filter(e => new Date(e.date_time).getMonth() + 1 === monthNumber);

    // "All years" limits month-based reports to the 12 most recent months.
    const reportMonths = new Set(this.selectedYear === 'all' ? monthKeys.slice(-12) : monthKeys);

    this.totalCount = filtered.length;
    this.totalAmount = filtered.reduce((sum, e) => sum + Number(e.qty || 0), 0);

    const activeDays = new Set<string>();
    for (const expense of filtered) {
      const d = this.formatDay(new Date(expense.date_time));
      if (d !== this.i18n.t('Unknown')) activeDays.add(d);
    }
    this.activeDayCount = activeDays.size;
    this.avgPerDay = this.activeDayCount ? +(this.totalAmount / this.activeDayCount).toFixed(2) : 0;
    const monthsForAvg = new Set<string>();
    for (const expense of filtered) {
      const mo = this.formatMonth(new Date(expense.date_time));
      if (mo !== this.i18n.t('Unknown')) monthsForAvg.add(mo);
    }
    const monthCountForAvg = monthsForAvg.size || 1;
    this.avgPerMonth = +(this.totalAmount / monthCountForAvg).toFixed(2);

    const byCat = new Map<string, Row>();
    const byDay = new Map<string, Row>();
    const byMonth = new Map<string, Row>();
    const byYear = new Map<string, Row>();

    for (const expense of filtered) {
      const amount = Number(expense.qty || 0);
      const date = new Date(expense.date_time);
      this.add(byCat, this.categoryName(expense.category), amount);
      this.add(byDay, this.formatDay(date), amount);
    }
    // Month summary follows selected year (last 12 months when viewing all years);
    // year summary always shows the full picture.
    for (const expense of yearScoped) {
      const amount = Number(expense.qty || 0);
      const date = new Date(expense.date_time);
      const month = this.formatMonth(date);
      if (reportMonths.has(month)) this.add(byMonth, month, amount);
    }
    for (const expense of this.expenses) {
      const amount = Number(expense.qty || 0);
      const date = new Date(expense.date_time);
      this.add(byYear, this.formatYear(date), amount);
    }

    this.byCategory = this.sortRows(Array.from(byCat.values()), true);
    const dayRows = this.sortRows(Array.from(byDay.values()), false).reverse();
    // Avoid dumping too many daily rows when viewing a whole year/all time.
    this.byDay = this.selectedMonth === 'all' ? dayRows.slice(0, 31) : dayRows;
    this.byMonth = this.sortRows(Array.from(byMonth.values()), false).reverse();
    this.byYear = this.sortRows(Array.from(byYear.values()), false).reverse();

    // Month x category totals (follows selected year).
    const monthCatMap = new Map<string, Map<string, number>>();
    for (const expense of yearScoped) {
      const month = this.formatMonth(new Date(expense.date_time));
      if (!reportMonths.has(month)) continue;
      const cat = this.categoryName(expense.category);
      if (!monthCatMap.has(month)) monthCatMap.set(month, new Map<string, number>());
      const m = monthCatMap.get(month)!;
      m.set(cat, (m.get(cat) || 0) + Number(expense.qty || 0));
    }
    const usedMonthCats = new Set<string>();
    for (const m of monthCatMap.values()) for (const k of Array.from(m.keys())) usedMonthCats.add(k);
    this.monthCategoryCats = this.categories.map(c => c.name).filter(n => usedMonthCats.has(n));
    for (const n of Array.from(usedMonthCats)) { if (!this.monthCategoryCats.includes(n)) this.monthCategoryCats.push(n); }
    this.monthCategoryRows = Array.from(monthCatMap.keys()).sort().map(month => {
      const m = monthCatMap.get(month)!;
      const values = this.monthCategoryCats.map(c => m.get(c) || 0);
      return { month, values, total: values.reduce((a, b) => a + b, 0) };
    });
    const monthCount = this.monthCategoryRows.length || 1;
    this.monthCategoryAverages = this.monthCategoryCats.map((_, i) => {
      const sum = this.monthCategoryRows.reduce((a, r) => a + (r.values[i] || 0), 0);
      return +(sum / monthCount).toFixed(2);
    });
    this.monthCategoryAvgTotal = +(this.monthCategoryRows.reduce((a, r) => a + r.total, 0) / monthCount).toFixed(2);

    this.buildCalendar();
    this.buildSheet();
  }

  private buildCalendar(): void {
    this.calendarWeeks = [];
    if (!this.displayMonth) return;
    const [y, m] = this.displayMonth.split('-').map(Number);
    if (!y || !m) return;
    const first = new Date(y, m - 1, 1);
    const daysInMonth = new Date(y, m, 0).getDate();
    // Monday-first offset (0=Mon..6=Sun)
    const startOffset = (first.getDay() + 6) % 7;

    const byDate = new Map<string, { category: string; amount: number }[]>();
    for (const expense of this.expenses) {
      const date = new Date(expense.date_time);
      const month = this.formatMonth(date);
      if (month !== this.displayMonth) continue;
      const day = this.formatDay(date);
      const list = byDate.get(day) || [];
      list.push({ category: this.categoryName(expense.category), amount: Number(expense.qty || 0) });
      byDate.set(day, list);
    }

    const cells: CalendarCell[] = [];
    for (let i = 0; i < startOffset; i++) {
      cells.push({ day: null, date: '', items: [], total: 0 });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const date = `${this.displayMonth}-${String(d).padStart(2, '0')}`;
      const items = byDate.get(date) || [];
      const total = items.reduce((s, it) => s + it.amount, 0);
      cells.push({ day: d, date, items, total });
    }
    while (cells.length % 7 !== 0) {
      cells.push({ day: null, date: '', items: [], total: 0 });
    }
    for (let i = 0; i < cells.length; i += 7) {
      this.calendarWeeks.push(cells.slice(i, i + 7));
    }
  }

  private buildSheet(): void {
    this.sheetCategories = [];
    this.sheetRows = [];
    this.sheetColumnTotals = [];
    this.sheetGrandTotal = 0;
    if (!this.displayMonth) return;
    const [y, m] = this.displayMonth.split('-').map(Number);
    if (!y || !m) return;
    const daysInMonth = new Date(y, m, 0).getDate();

    const monthExpenses = this.expenses.filter(e => this.formatMonth(new Date(e.date_time)) === this.displayMonth);
    const usedCats = new Set<string>();
    for (const e of monthExpenses) usedCats.add(this.categoryName(e.category));
    // Keep a stable, readable order: known categories first, then any others.
    const ordered = this.categories.map(c => c.name).filter(n => usedCats.has(n));
    for (const name of Array.from(usedCats)) {
      if (!ordered.includes(name)) ordered.push(name);
    }
    this.sheetCategories = ordered;
    this.sheetColumnTotals = ordered.map(() => 0);

    for (let d = 1; d <= daysInMonth; d++) {
      const date = `${this.displayMonth}-${String(d).padStart(2, '0')}`;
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
  }

  private add(map: Map<string, Row>, label: string, amount: number): void {
    const row = map.get(label) || { label, total: 0, count: 0 };
    row.total += amount;
    row.count += 1;
    map.set(label, row);
  }

  private sortRows(rows: Row[], byAmountDesc: boolean): Row[] {
    return rows.sort((a, b) => {
      if (byAmountDesc) {
        return Math.abs(b.total) - Math.abs(a.total) || a.label.localeCompare(b.label);
      }
      return a.label.localeCompare(b.label);
    });
  }

  private formatDay(date: Date): string {
    if (isNaN(date.getTime())) { return this.i18n.t('Unknown'); }
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  private formatMonth(date: Date): string {
    if (isNaN(date.getTime())) { return this.i18n.t('Unknown'); }
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    return `${y}-${m}`;
  }

  private formatYear(date: Date): string {
    if (isNaN(date.getTime())) { return this.i18n.t('Unknown'); }
    return String(date.getFullYear());
  }

  categoryName(category: number | string): string {
    const found = this.categories.find(c => c.id === Number(category));
    return found ? found.name : this.i18n.t('Category') + ' ' + category;
  }

  amountClass(v: number): string {
    if (v < 0) return 'text-danger';
    if (v > 0) return 'text-success';
    return '';
  }

  private drawCharts(): void {
    this.charts.forEach(chart => chart.destroy());
    this.charts = [];

    try {
      const catCanvas = document.getElementById('chartByCategory') as HTMLCanvasElement | null;
      if (catCanvas && this.byCategory.length) {
        this.charts.push(new Chart(catCanvas, {
          type: 'bar',
          data: {
            labels: this.byCategory.map(r => r.label),
            datasets: [{
              label: this.i18n.t('Total by category'),
              data: this.byCategory.map(r => r.total),
              backgroundColor: '#0d6efd'
            }]
          },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: true, position: 'bottom' } } }
        }));
      }

      const monthTotalCanvas = document.getElementById('chartByMonthTotal') as HTMLCanvasElement | null;
      if (monthTotalCanvas && this.byMonth.length) {
        const rows = [...this.byMonth].reverse();
        this.charts.push(new Chart(monthTotalCanvas, {
          type: 'line',
          data: {
            labels: rows.map(r => r.label),
            datasets: [{
              label: this.i18n.t('Total by month'),
              data: rows.map(r => r.total),
              borderColor: '#198754',
              backgroundColor: 'rgba(25,135,84,0.2)',
              fill: true,
              tension: 0.2
            }]
          },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: true, position: 'bottom' } } }
        }));
      }

      const monthCanvas = document.getElementById('chartByMonth') as HTMLCanvasElement | null;
      if (monthCanvas && this.monthCategoryRows.length) {
        const palette = ['#0d6efd', '#198754', '#ffc107', '#dc3545', '#6f42c1', '#20c997', '#fd7e14', '#0dcaf0', '#6c757d', '#6610f2', '#d63384', '#343a40'];
        const datasets = this.monthCategoryCats.map((cat, i) => {
          const color = palette[i % palette.length];
          return {
            label: cat,
            data: this.monthCategoryRows.map(r => r.values[i] || 0),
            borderColor: color,
            backgroundColor: color,
            fill: false,
            tension: 0.2
          };
        });
        this.charts.push(new Chart(monthCanvas, {
          type: 'line',
          data: {
            labels: this.monthCategoryRows.map(r => r.month),
            datasets
          },
          options: {
            responsive: true,
            plugins: { legend: { display: true } }
          }
        }));
      }

      const yearCanvas = document.getElementById('chartByYear') as HTMLCanvasElement | null;
      if (yearCanvas && this.byYear.length) {
        this.charts.push(new Chart(yearCanvas, {
          type: 'pie',
          data: {
            labels: this.byYear.map(r => r.label),
            datasets: [{
              label: this.i18n.t('Total by year'),
              data: this.byYear.map(r => r.total),
              backgroundColor: ['#0d6efd', '#198754', '#ffc107', '#dc3545', '#6f42c1', '#20c997', '#fd7e14']
            }]
          },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: true, position: 'bottom' } } }
        }));
      }
    } catch {
      // Charts are optional; the tables still show the report.
    }
  }
}
