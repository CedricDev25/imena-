/**
 * Interfaces for FinAI Coach
 */

export enum TransactionType {
  INCOME = 'Income',
  EXPENSE = 'Expense',
}

export enum TransactionCategory {
  SALES = 'Sales',
  RENT = 'Rent',
  SUPPLIES = 'Supplies',
  SALARY = 'Salary',
  OTHER = 'Other',
}

export interface Transaction {
  id: string;
  type: TransactionType;
  category: TransactionCategory;
  amount: number;
  date: string;
  description: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface ProfitGoal {
  target: number;
  current: number;
  month: string;
}

export interface MonthlyReport {
  month: string;
  revenue: number;
  expenses: number;
  profit: number;
  margin: number;
}
