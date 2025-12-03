import React, { useMemo } from 'react';
import { Transaction, TransactionWithBalance, TransactionType } from '../types';
import { Card } from './Card';
import { DollarSign, TrendingDown, TrendingUp, PiggyBank } from 'lucide-react';

interface DashboardProps {
  transactions: Transaction[];
  selectedMonth: number;
  selectedYear: number;
}

export const Dashboard: React.FC<DashboardProps> = ({ transactions, selectedMonth, selectedYear }) => {
  
  const stats = useMemo(() => {
    let income = 0;
    let expense = 0;

    transactions.forEach(t => {
      const d = new Date(t.date);
      // Filter for calculation
      if (d.getMonth() === selectedMonth && d.getFullYear() === selectedYear) {
        if (t.type === TransactionType.INCOME) income += t.amount;
        else expense += t.amount;
      }
    });

    const balance = income - expense;
    const savingsRate = income > 0 ? ((income - expense) / income) * 100 : 0;

    return { income, expense, balance, savingsRate };
  }, [transactions, selectedMonth, selectedYear]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <Card className="border-l-4 border-l-indigo-500">
        <div className="flex items-center">
          <div className="p-3 rounded-full bg-indigo-50 text-indigo-600 mr-4">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Total Balance</p>
            <h3 className="text-2xl font-bold text-gray-900">${stats.balance.toFixed(2)}</h3>
          </div>
        </div>
      </Card>

      <Card className="border-l-4 border-l-green-500">
        <div className="flex items-center">
          <div className="p-3 rounded-full bg-green-50 text-green-600 mr-4">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Income</p>
            <h3 className="text-2xl font-bold text-gray-900">${stats.income.toFixed(2)}</h3>
          </div>
        </div>
      </Card>

      <Card className="border-l-4 border-l-red-500">
        <div className="flex items-center">
          <div className="p-3 rounded-full bg-red-50 text-red-600 mr-4">
            <TrendingDown className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Expenses</p>
            <h3 className="text-2xl font-bold text-gray-900">${stats.expense.toFixed(2)}</h3>
          </div>
        </div>
      </Card>

      <Card className="border-l-4 border-l-purple-500">
        <div className="flex items-center">
          <div className="p-3 rounded-full bg-purple-50 text-purple-600 mr-4">
            <PiggyBank className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Savings Rate</p>
            <h3 className="text-2xl font-bold text-gray-900">{stats.savingsRate.toFixed(1)}%</h3>
          </div>
        </div>
      </Card>
    </div>
  );
};
