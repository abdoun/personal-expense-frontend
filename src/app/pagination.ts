import { HttpParams } from '@angular/common/http';

/**
 * Shape returned by the backend list endpoints (expenses, categories, users).
 * `total` is the number of matching rows before limit/offset are applied.
 */
export interface PaginatedResponse<T> {
  total: number;
  limit: number;
  offset: number;
  items: T[];
}

/**
 * Query parameters supported by the backend list endpoints.
 * `limit` (1-100), `offset` (0+), `sort` and `order` control pagination and
 * ordering; the remaining keys are resource-specific filters.
 */
export interface ListParams {
  limit?: number;
  offset?: number;
  sort?: string;
  order?: 'asc' | 'desc';
  [key: string]: string | number | boolean | null | undefined;
}

/** Converts list parameters to HttpParams, skipping empty values. */
export function toHttpParams(params: ListParams = {}): HttpParams {
  let httpParams = new HttpParams();
  for (const key of Object.keys(params)) {
    const value = params[key];
    if (value !== null && value !== undefined && value !== '') {
      httpParams = httpParams.set(key, String(value));
    }
  }
  return httpParams;
}
