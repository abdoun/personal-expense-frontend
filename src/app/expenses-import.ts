export interface ImportExpenseRow {
  /** 1-based CSV line number, used to report per-row errors. */
  row: number;
  date_time: string;
  category: string;
  qty: number;
  notes: string;
}

export interface ImportRowError {
  row: number;
  message: string;
}

export interface ImportExpensesResponse {
  inserted: number;
  createdCategories: string[];
  errors: ImportRowError[];
}

export interface ParsedImport {
  rows: ImportExpenseRow[];
  errors: ImportRowError[];
  totalRows: number;
  fatalError?: string;
}

export interface CsvRow {
  line: number;
  cells: string[];
}

/** One HTTP request per bunch of 100 rows, matching the backend batch limit. */
export const IMPORT_BATCH_SIZE = 100;

/**
 * Parses comma- or semicolon-delimited CSV (RFC 4180 style quoting), keeping
 * the physical line number of each record for the validation report.
 */
export function parseCsv(text: string): CsvRow[] {
  const input = text.replace(/^\uFEFF/, '');
  const firstLine = input.split(/\r?\n/, 1)[0] ?? '';
  const commas = (firstLine.match(/,/g) || []).length;
  const semicolons = (firstLine.match(/;/g) || []).length;
  const delimiter = semicolons > commas ? ';' : ',';

  const rows: CsvRow[] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;
  let line = 1;
  let rowStartLine = 1;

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
        if (ch === '\n') line++;
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === delimiter) {
      row.push(field);
      field = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && input[i + 1] === '\n') i++;
      row.push(field);
      field = '';
      if (row.some(cell => cell.trim() !== '')) rows.push({ line: rowStartLine, cells: row });
      row = [];
      line++;
      rowStartLine = line;
    } else {
      field += ch;
    }
  }
  row.push(field);
  if (row.some(cell => cell.trim() !== '')) rows.push({ line: rowStartLine, cells: row });
  return rows;
}

/** Validates every CSV row and normalizes dates for the backend API. */
export function parseExpenseImport(text: string): ParsedImport {
  const rows = parseCsv(text);
  if (!rows.length) {
    return { rows: [], errors: [], totalRows: 0, fatalError: 'The file is empty.' };
  }

  const header = rows[0].cells.map(cell => cell.trim().toLowerCase());
  const column = (name: string) => header.indexOf(name);
  const missing = ['date_time', 'category', 'qty'].filter(name => column(name) < 0);
  if (missing.length) {
    return {
      rows: [],
      errors: [],
      totalRows: 0,
      fatalError: `Missing required columns: ${missing.join(', ')}.`
    };
  }

  const dateCol = column('date_time');
  const categoryCol = column('category');
  const qtyCol = column('qty');
  const notesCol = column('notes');

  const valid: ImportExpenseRow[] = [];
  const errors: ImportRowError[] = [];

  for (const { line, cells } of rows.slice(1)) {
    const dateTime = normalizeDateTime((cells[dateCol] ?? '').trim());
    const category = (cells[categoryCol] ?? '').trim();
    const qtyRaw = (cells[qtyCol] ?? '').trim();
    const notes = notesCol >= 0 ? (cells[notesCol] ?? '') : '';
    const reasons: string[] = [];

    if (!dateTime) reasons.push('Invalid date_time (use YYYY-MM-DD HH:MM:SS or YYYY-MM-DD)');
    if (!category || category.length > 100) reasons.push('Invalid category (1-100 characters)');
    const qty = /^-?\d+$/.test(qtyRaw) ? Number(qtyRaw) : NaN;
    if (!Number.isSafeInteger(qty) || qty < -2147483648 || qty > 2147483647) {
      reasons.push('Invalid qty (must be a whole number)');
    }
    if (notes.length > 255) reasons.push('Notes too long (max 255 characters)');

    if (reasons.length) {
      errors.push({ row: line, message: reasons.join('; ') });
    } else {
      valid.push({ row: line, date_time: dateTime!, category, qty, notes });
    }
  }

  return { rows: valid, errors, totalRows: rows.length - 1 };
}

function normalizeDateTime(value: string): string | null {
  let match = value.match(/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2})(?::(\d{2}))?)?$/);
  if (match) {
    const [, y, m, d, hh = '00', mm = '00', ss = '00'] = match;
    if (isRealDate(+y, +m, +d, +hh, +mm, +ss)) return `${y}-${m}-${d} ${hh}:${mm}:${ss}`;
    return null;
  }

  match = value.match(/^(\d{2})\.(\d{2})\.(\d{4})(?:[ T](\d{2}):(\d{2})(?::(\d{2}))?)?$/);
  if (match) {
    const [, d, m, y, hh = '00', mm = '00', ss = '00'] = match;
    if (isRealDate(+y, +m, +d, +hh, +mm, +ss)) return `${y}-${m}-${d} ${hh}:${mm}:${ss}`;
  }
  return null;
}

function isRealDate(year: number, month: number, day: number, hour: number, minute: number, second: number): boolean {
  const date = new Date(year, month - 1, day, hour, minute, second);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day
    && date.getHours() === hour && date.getMinutes() === minute && date.getSeconds() === second;
}
