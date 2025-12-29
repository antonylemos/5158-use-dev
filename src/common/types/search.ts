export type SortField = 'price' | 'label' | 'id';

export type SortOrder = 'asc' | 'desc';

export interface ProductSearchParams {
  price_gte: number;
  price_lte: number;
  _sort: SortField;
  _order: SortOrder;
}

export const SEARCH_DEFAULTS: ProductSearchParams = {
  price_gte: 0,
  price_lte: 1000,
  _sort: 'id',
  _order: 'asc',
} as const;

export const SEARCH_LIMITS = {
  PRICE_MIN: 0,
  PRICE_MAX: 1000,
} as const;
