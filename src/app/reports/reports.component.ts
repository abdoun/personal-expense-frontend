import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, effect } from '@angular/core';
import { Router } from '@angular/router';
import { Chart, registerables } from 'chart.js';
import { firstValueFrom } from 'rxjs';
import { AuthService } from '../auth.service';
import { CategoriesService } from '../categories.service';
import { Category } from '../Category';
import { Expense } from '../Expense';
import { ExpensesService } from '../expenses.service';
import { I18nService } from '../i18n/i18n.service';

Chart.register(...registerables);

interface Row {
  label: string;
  total: number;
  count: number;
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

  totalAmount = 0;
  totalCount = 0;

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
      this.expenses = await this.loadAllExpenses();
      this.buildReports();
      // Let the view render canvases before drawing charts.
      setTimeout(() => this.drawCharts(), 0);
    } catch (e) {
      this.error = this.i18n.t('Could not load report data.');
    } finally {
      this.loading = false;
    }
  }

  private async loadAllExpenses(): Promise<Expense[]> {
    const all: Expense[] = [];
    const limit = 100;
    let offset = 0;
    let total = 0;

    do {
      const page = await firstValueFrom(this.expensesService
        .getAllExpenses({ limit, offset, sort: 'date_time', order: 'desc' }));
      const items: Expense[] = page && page.items ? page.items : [];
      total = page && typeof page.total === 'number' ? page.total : items.length;
      all.push(...items);
      offset += limit;
      // Safety cap for the demo.
      if (offset > 1000) {
        break;
      }
    } while (all.length < total);

    return all;
  }

  private buildReports(): void {
    this.totalCount = this.expenses.length;
    this.totalAmount = this.expenses.reduce((sum, e) => sum + Number(e.qty || 0), 0);

    const byCat = new Map<string, Row>();
    const byDay = new Map<string, Row>();
    const byMonth = new Map<string, Row>();
    const byYear = new Map<string, Row>();

    for (const expense of this.expenses) {
      const amount = Number(expense.qty || 0);
      const date = new Date(expense.date_time);
      const day = this.formatDay(date);
      const month = this.formatMonth(date);
      const year = this.formatYear(date);
      const cat = this.categoryName(expense.category);

      this.add(byCat, cat, amount);
      this.add(byDay, day, amount);
      this.add(byMonth, month, amount);
      this.add(byYear, year, amount);
    }

    this.byCategory = this.sortRows(Array.from(byCat.values()), true);
    this.byDay = this.sortRows(Array.from(byDay.values()), false).reverse();
    this.byMonth = this.sortRows(Array.from(byMonth.values()), false).reverse();
    this.byYear = this.sortRows(Array.from(byYear.values()), false).reverse();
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
    return date.toISOString().slice(0, 10);
  }

  private formatMonth(date: Date): string {
    if (isNaN(date.getTime())) { return this.i18n.t('Unknown'); }
    return date.toISOString().slice(0, 7);
  }

  private formatYear(date: Date): string {
    if (isNaN(date.getTime())) { return this.i18n.t('Unknown'); }
    return String(date.getFullYear());
  }

  categoryName(category: number | string): string {
    const found = this.categories.find(c => c.id === Number(category));
    return found ? found.name : this.i18n.t('Category') + ' ' + category;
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
          options: { responsive: true, plugins: { legend: { display: true } } }
        }));
      }

      const monthCanvas = document.getElementById('chartByMonth') as HTMLCanvasElement | null;
      if (monthCanvas && this.byMonth.length) {
        this.charts.push(new Chart(monthCanvas, {
          type: 'line',
          data: {
            labels: this.byMonth.map(r => r.label),
            datasets: [{
              label: this.i18n.t('Total by month'),
              data: this.byMonth.map(r => r.total),
              borderColor: '#198754',
              backgroundColor: 'rgba(25,135,84,0.2)',
              fill: true,
              tension: 0.2
            }]
          },
          options: { responsive: true, plugins: { legend: { display: true } } }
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
          options: { responsive: true }
        }));
      }
    } catch {
      // Charts are optional; the tables still show the report.
    }
  }
}
