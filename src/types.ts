export type Language = 'th' | 'en' | 'mm';

export type ActiveView = 'orders' | 'ledger' | 'quotation';

export type ProductCategory = 'all' | 'fresh' | 'marinated';

export interface Product {
  id: string;
  code: string;
  name: Record<Language, string>;
  category: 'fresh' | 'marinated';
  pricePerKg: number;
  unitPack: Record<Language, string>;
  specs: Record<Language, string>;
  badge?: Record<Language, string>;
  badgeTone?: 'primary' | 'secondary' | 'neutral';
  imageUrl?: string;
  proteinCode?: string;
  featured: boolean;
}

export interface CartItem {
  productId: string;
  name: Record<Language, string>;
  pricePerKg: number;
  kg: number;
}

export type TransactionType = 'income' | 'expense';

export interface LedgerEntry {
  id: string;
  date: string;
  type: TransactionType;
  category: string;
  description: string;
  counterparty: string;
  weightKg?: number;
  amount: number;
}

export interface SentQuotation {
  id: string;
  quoteNumber: string;
  date: string;
  customerName: string;
  customerEmail: string;
  totalKg: number;
  discountRate: number;
  netTotal: number;
  itemsSummary: string;
}
