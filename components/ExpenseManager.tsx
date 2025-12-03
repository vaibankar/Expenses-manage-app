import React, { useState, useMemo, useEffect } from 'react';
import { Transaction, TransactionWithBalance, TransactionType, DEFAULT_CATEGORIES, DEFAULT_PAYMENT_METHODS, User } from '../types';
import { INITIAL_TRANSACTIONS } from '../constants';
import { Dashboard } from './Dashboard';
import { TransactionForm } from './TransactionForm';
import { TransactionList } from './TransactionList';
import { ExpenseChart } from './ExpenseChart';
import { GeminiAdvisor } from './GeminiAdvisor';
import { LayoutDashboard, LogOut, UserCircle } from 'lucide-react';
import { Button } from './Button';

interface ExpenseManagerProps {
  user: User;
  onLogout: () => void;
}

export const ExpenseManager: React.FC<ExpenseManagerProps> = ({ user, onLogout }) => {
  // Keys for user-specific storage
  const STORAGE_KEY_TX = `em_data_${user.id}_transactions`;
  const STORAGE_KEY_CAT = `em_data_${user.id}_categories`;
  const STORAGE_KEY_PM = `em_data_${user.id}_paymentMethods`;

  // --- State ---
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_TX);
    // Use initial transactions only for fresh demo, but for real multi-user, start empty if new
    // For this demo, we'll give new users empty data so they start fresh
    return saved ? JSON.parse(saved) : []; 
  });

  const [categories, setCategories] = useState<string[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_CAT);
    return saved ? JSON.parse(saved) : DEFAULT_CATEGORIES;
  });

  const [paymentMethods, setPaymentMethods] = useState<string[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PM);
    return saved ? JSON.parse(saved) : DEFAULT_PAYMENT_METHODS;
  });

  const [currentDate] = useState(new Date());
  const [selectedMonth, setSelectedMonth] = useState(currentDate.getMonth());
  const [selectedYear, setSelectedYear] = useState(currentDate.getFullYear());

  // --- Effects ---
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_TX, JSON.stringify(transactions));
  }, [transactions, STORAGE_KEY_TX]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_CAT, JSON.stringify(categories));
  }, [categories, STORAGE_KEY_CAT]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PM, JSON.stringify(paymentMethods));
  }, [paymentMethods, STORAGE_KEY_PM]);

  // --- Handlers ---
  const handleAddTransaction = (newTx: Omit<Transaction, 'id'>) => {
    const transaction: Transaction = {
      ...newTx,
      id: crypto.randomUUID(),
    };
    setTransactions(prev => [...prev, transaction]);
  };

  const handleAddCategory = (newCategory: string) => {
    if (!categories.includes(newCategory)) {
      setCategories(prev => [...prev, newCategory]);
    }
  };

  const handleAddPaymentMethod = (newMethod: string) => {
    if (!paymentMethods.includes(newMethod)) {
      setPaymentMethods(prev => [...prev, newMethod]);
    }
  };

  // --- Derived Data ---
  
  // 1. Filter by date
  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      const d = new Date(t.date);
      return d.getMonth() === selectedMonth && d.getFullYear() === selectedYear;
    });
  }, [transactions, selectedMonth, selectedYear]);

  // 2. Global running balance calculation
  const globalWithBalance = useMemo(() => {
    const sortedGlobal = [...transactions].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    let balance = 0;
    return sortedGlobal.map(t => {
      if (t.type === TransactionType.INCOME) balance += t.amount;
      else balance -= t.amount;
      return { ...t, runningBalance: balance } as TransactionWithBalance;
    });
  }, [transactions]);

  // 3. Re-filter the global list to show relevant items for selected month
  const visibleTransactions = useMemo(() => {
    return globalWithBalance.filter(t => {
      const d = new Date(t.date);
      return d.getMonth() === selectedMonth && d.getFullYear() === selectedYear;
    });
  }, [globalWithBalance, selectedMonth, selectedYear]);


  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <div className="bg-indigo-600 p-2 rounded-lg mr-3">
                <LayoutDashboard className="text-white w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Expense Manager</h1>
                <p className="text-xs text-gray-500 hidden md:block">Track, Analyze, Optimize</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2 md:space-x-4">
               {/* Month/Year Filter */}
              <div className="flex space-x-1 md:space-x-2">
                <select 
                  value={selectedMonth} 
                  onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
                  className="rounded-lg border-gray-300 text-sm focus:ring-indigo-500 focus:border-indigo-500 border p-1 md:p-2 w-24 md:w-auto"
                >
                  {Array.from({ length: 12 }, (_, i) => (
                    <option key={i} value={i}>
                      {new Date(0, i).toLocaleString('default', { month: 'short' })}
                    </option>
                  ))}
                </select>
                <select 
                  value={selectedYear} 
                  onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                  className="rounded-lg border-gray-300 text-sm focus:ring-indigo-500 focus:border-indigo-500 border p-1 md:p-2"
                >
                  {Array.from({ length: 5 }, (_, i) => (
                    <option key={i} value={currentDate.getFullYear() - 2 + i}>
                      {currentDate.getFullYear() - 2 + i}
                    </option>
                  ))}
                </select>
              </div>

              <div className="h-6 w-px bg-gray-200 mx-2"></div>

              <div className="flex items-center gap-2">
                <div className="hidden md:flex flex-col items-end mr-1">
                    <span className="text-sm font-medium text-gray-700">{user.name}</span>
                    <span className="text-xs text-gray-400">{user.email}</span>
                </div>
                <Button variant="ghost" size="sm" onClick={onLogout} title="Sign Out" className="!p-2">
                  <LogOut className="w-5 h-5 text-gray-500" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* AI Insight Section */}
        <GeminiAdvisor transactions={visibleTransactions} />

        {/* Summary Cards */}
        <Dashboard 
          transactions={transactions} 
          selectedMonth={selectedMonth} 
          selectedYear={selectedYear} 
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Form and Chart */}
          <div className="lg:col-span-1 space-y-8">
            <div className="sticky top-24 space-y-8">
              <TransactionForm 
                onAddTransaction={handleAddTransaction} 
                categories={categories}
                paymentMethods={paymentMethods}
                onAddCategory={handleAddCategory}
                onAddPaymentMethod={handleAddPaymentMethod}
              />
              <ExpenseChart transactions={visibleTransactions} />
            </div>
          </div>

          {/* Right Column: Transaction List */}
          <div className="lg:col-span-2">
            <TransactionList 
              transactions={visibleTransactions} 
              paymentMethods={paymentMethods}
            />
          </div>
        </div>
      </main>
    </div>
  );
};