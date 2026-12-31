import { firstValueFrom } from 'rxjs';
import { Expense } from './Expense';
import { ExpensesService } from './expenses.service';

/**
 * Loads every expense in pages of 100 (the backend maximum), stopping only when
 * all rows reported by `total` have been fetched or an empty page arrives.
 */
export async function loadAllExpenses(service: ExpensesService): Promise<Expense[]> {
  const all: Expense[] = [];
  const limit = 100;
  let offset = 0;

  for (;;) {
    const page = await firstValueFrom(
      service.getAllExpenses({ limit, offset, sort: 'date_time', order: 'desc' })
    );
    const items: Expense[] = page?.items || [];
    all.push(...items);
    const total = typeof page?.total === 'number' ? page.total : all.length;
    offset += limit;
    if (!items.length || all.length >= total) break;
  }

  return all;
}
