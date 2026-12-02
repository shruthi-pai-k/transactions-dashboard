export type Category = 'Food' | 'Travel' | 'Bills' | 'Other';

export interface Transaction {
  id: number;
  date: string;
  amount: number;
  category: Category;
  description?: string;
}
