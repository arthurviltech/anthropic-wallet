export type AccountType = 'CASH' | 'BANK' | 'CREDIT';
export type MovementType = 'INCOME' | 'EXPENSE';

export const ACCOUNT_TYPES: Record<AccountType, string> = { CASH: 'Efectivo', BANK: 'Banco', CREDIT: 'Crédito' };
export const MOVEMENT_TYPES: Record<MovementType, string> = { INCOME: 'Ingreso', EXPENSE: 'Gasto' };

export interface Account { id: number; name: string; type: AccountType; initialBalance: number; }
export interface Category { id: number; name: string; type: MovementType; }
export interface Transaction {
  id: number; description: string; amount: number; type: MovementType; date: string;
  accountId: number; accountName: string; categoryId: number; categoryName: string;
}
export type TransactionInput = Omit<Transaction, 'id' | 'accountName' | 'categoryName'>;

export interface Summary {
  totalBalance: number; totalIncome: number; totalExpense: number;
  accounts: { accountId: number; name: string; type: AccountType; balance: number }[];
}
