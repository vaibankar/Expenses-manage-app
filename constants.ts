import { Transaction, TransactionType } from './types';

// Seed with some initial data for demonstration
export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: '1',
    date: '2023-10-01',
    description: 'Monthly Salary',
    amount: 5000,
    type: TransactionType.INCOME,
    category: 'Salary',
    paymentMethod: 'Bank Transfer',
  },
  {
    id: '2',
    date: '2023-10-02',
    description: 'Rent Payment',
    amount: 1500,
    type: TransactionType.EXPENSE,
    category: 'Housing',
    paymentMethod: 'Bank Transfer',
  },
  {
    id: '3',
    date: '2023-10-05',
    description: 'Grocery Run',
    amount: 245.50,
    type: TransactionType.EXPENSE,
    category: 'Food',
    paymentMethod: 'Credit Card',
  },
  {
    id: '4',
    date: '2023-10-10',
    description: 'Electric Bill',
    amount: 120,
    type: TransactionType.EXPENSE,
    category: 'Utilities',
    paymentMethod: 'Debit Card',
  },
  {
    id: '5',
    date: '2023-10-15',
    description: 'Freelance Project',
    amount: 800,
    type: TransactionType.INCOME,
    category: 'Other',
    paymentMethod: 'UPI',
  },
   {
    id: '6',
    date: '2023-10-18',
    description: 'Gas Station',
    amount: 60,
    type: TransactionType.EXPENSE,
    category: 'Transport',
    paymentMethod: 'Credit Card',
  },
];