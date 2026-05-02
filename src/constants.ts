import { Transaction, TransactionCategory, TransactionType } from "./types";

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: '1',
    type: TransactionType.INCOME,
    category: TransactionCategory.SALES,
    amount: 1250000,
    date: '2024-04-01',
    description: 'Monthly store sales',
  },
  {
    id: '2',
    type: TransactionType.EXPENSE,
    category: TransactionCategory.RENT,
    amount: 250000,
    date: '2024-04-05',
    description: 'Shop rent payment',
  },
  {
    id: '3',
    type: TransactionType.EXPENSE,
    category: TransactionCategory.SUPPLIES,
    amount: 400000,
    date: '2024-04-10',
    description: 'Inventory restock',
  },
  {
    id: '4',
    type: TransactionType.EXPENSE,
    category: TransactionCategory.SALARY,
    amount: 130000,
    date: '2024-04-15',
    description: 'Assistant salary',
  },
  {
    id: '5',
    type: TransactionType.INCOME,
    category: TransactionCategory.OTHER,
    amount: 150000,
    date: '2024-04-20',
    description: 'Service consulting fees',
  },
];

export const formatCurrency = (amount: number) => {
  return `FRw ${amount.toLocaleString()}`;
};

export const MONTHLY_DATA = [
  { name: 'Jan', revenue: 1000000, expenses: 600000 },
  { name: 'Feb', revenue: 1100000, expenses: 650000 },
  { name: 'Mar', revenue: 950000, expenses: 700000 },
  { name: 'Apr', revenue: 1250000, expenses: 780000 },
  { name: 'May', revenue: 1300000, expenses: 800000 },
  { name: 'Jun', revenue: 1400000, expenses: 850000 },
];
