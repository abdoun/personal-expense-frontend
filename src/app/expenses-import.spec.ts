import { describe, expect, it } from 'vitest';
import { parseCsv, parseExpenseImport } from './expenses-import';

describe('expenses-import', () => {
  it('parses comma and semicolon delimiters with quoted commas, quotes and CRLF', () => {
    const comma = 'date_time,category,qty,notes\r\n2026-01-01 10:00:00,Food,-5,"coffee, ""special"""\r\n';
    const parsed = parseExpenseImport(comma);
    expect(parsed.fatalError).toBeUndefined();
    expect(parsed.totalRows).toBe(1);
    expect(parsed.rows).toEqual([{
      row: 2, date_time: '2026-01-01 10:00:00', category: 'Food', qty: -5, notes: 'coffee, "special"'
    }]);

    const semicolon = 'date_time;category;qty;notes\n01.02.2026 12:30;Transport;-3;Bus\n';
    const parsedSemi = parseExpenseImport(semicolon);
    expect(parsedSemi.rows).toEqual([{
      row: 2, date_time: '2026-02-01 12:30:00', category: 'Transport', qty: -3, notes: 'Bus'
    }]);
  });

  it('validates every row and reports the physical line number', () => {
    const csv = [
      'date_time,category,qty,notes',
      '2026-01-01,Food,-5,ok',
      '2026-02-31,Food,-5,bad date',
      '2026-01-02,Food,-5.5,decimal qty',
      '2026-01-03,,-5,missing category',
      '2026-01-04,New Category,-10,ok'
    ].join('\n');

    const parsed = parseExpenseImport(csv);
    expect(parsed.totalRows).toBe(5);
    expect(parsed.rows.map(r => r.row)).toEqual([2, 6]);
    expect(parsed.rows[0].date_time).toBe('2026-01-01 00:00:00');
    expect(parsed.errors.map(e => e.row)).toEqual([3, 4, 5]);
    expect(parsed.errors[0].message).toContain('Invalid date_time');
    expect(parsed.errors[1].message).toContain('Invalid qty');
    expect(parsed.errors[2].message).toContain('Invalid category');
  });

  it('reports missing required header columns and empty files', () => {
    expect(parseExpenseImport('qty,notes\n-5,hi').fatalError).toContain('Missing required columns');
    expect(parseExpenseImport('').fatalError).toBe('The file is empty.');
  });

  it('tracks line numbers across multiline quoted notes', () => {
    const rows = parseCsv('date_time,category,qty,notes\n2026-01-01,Food,-5,"line1\nline2"\n2026-01-02,Food,-6,bad');
    expect(rows.map(r => r.line)).toEqual([1, 2, 4]);
  });
});
