import { SEARCH_DEFAULTS, SEARCH_LIMITS, type ProductSearchParams, type SortField, type SortOrder } from "../types/search";

export function normalizeSortField(value: string | null): SortField | undefined {
  const validFields: SortField[] = ['id', "label", "price"];

  return validFields.includes(value as SortField) 
    ? value as SortField : undefined
}

export function normalizeSortOrder(value: string | null): SortOrder {
  return value === 'asc' ? 'asc' : 'desc';
}

export function normalizeNumber(value: string | null, min: number, max: number, defaultValue: number): number {
  if (!value) {
    return defaultValue;
  }

  const parsed = Number(value);

  if (!Number.isFinite(parsed)) {
    return defaultValue;
  }

  return Math.max(min, Math.min(max, Math.round(parsed)))
}

export function parseSearchParams(searchParams: URLSearchParams): Partial<ProductSearchParams> {
  const result: Partial<ProductSearchParams> = {};

  const price_lte = normalizeNumber(
    searchParams.get('price_lte'),
    SEARCH_LIMITS.PRICE_MIN,
    SEARCH_LIMITS.PRICE_MAX,
    SEARCH_DEFAULTS.price_lte
  );

  if (price_lte !== SEARCH_DEFAULTS.price_lte) {
    result.price_lte = price_lte;
  }

  const price_gte = normalizeNumber(
    searchParams.get('price_gte'),
    SEARCH_LIMITS.PRICE_MIN,
    SEARCH_LIMITS.PRICE_MAX,
    SEARCH_DEFAULTS.price_gte
  );

  if (price_gte !== SEARCH_DEFAULTS.price_gte) {
    result.price_gte = price_gte;
  }

  const _sort = normalizeSortField(searchParams.get('_sort'));

  if (_sort) {
    result._sort = _sort;
  }

  const _order = normalizeSortOrder(searchParams.get('_order'));

  if (_sort && _order !== SEARCH_DEFAULTS._order) {
    result._order = _order
  }

  return result;
}

export function serializeSearchParams(filters: Partial<ProductSearchParams>) {
  const result: Record<string, string> = {};

  if (filters.price_gte && filters.price_gte !== SEARCH_DEFAULTS.price_gte) {
    result.price_gte = String(filters.price_gte);
  }

  if (filters.price_lte && filters.price_lte !== SEARCH_DEFAULTS.price_lte) {
    result.price_lte = String(filters.price_lte);
  }

  if (filters._sort) {
    result._sort = filters._sort;
  }

  if (filters._sort && filters._order && filters._order !== SEARCH_DEFAULTS._order) {
    result._order = String(filters._order);
  }

  return result;
}

