import React, { useState } from 'react';
import { PlusCircle, Plus, X, Check } from 'lucide-react';
import { Transaction, TransactionType } from '../types';
import { Button } from './Button';
import { Card } from './Card';

interface TransactionFormProps {
  onAddTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  categories: string[];
  paymentMethods: string[];
  onAddCategory: (category: string) => void;
  onAddPaymentMethod: (method: string) => void;
}

export const TransactionForm: React.FC<TransactionFormProps> = ({ 
  onAddTransaction, 
  categories, 
  paymentMethods,
  onAddCategory,
  onAddPaymentMethod
}) => {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<TransactionType>(TransactionType.EXPENSE);
  const [category, setCategory] = useState<string>(categories[0] || 'Other');
  const [paymentMethod, setPaymentMethod] = useState<string>(paymentMethods[0] || 'Cash');

  // UI State for adding new items
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [newCategory, setNewCategory] = useState('');
  
  const [isAddingMethod, setIsAddingMethod] = useState(false);
  const [newMethod, setNewMethod] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !amount) return;

    onAddTransaction({
      date,
      description,
      amount: parseFloat(amount),
      type,
      category,
      paymentMethod,
    });

    // Reset form mostly, keep date
    setDescription('');
    setAmount('');
  };

  const handleSaveCategory = () => {
    if (newCategory.trim()) {
      onAddCategory(newCategory.trim());
      setCategory(newCategory.trim());
      setNewCategory('');
      setIsAddingCategory(false);
    }
  };

  const handleSaveMethod = () => {
    if (newMethod.trim()) {
      onAddPaymentMethod(newMethod.trim());
      setPaymentMethod(newMethod.trim());
      setNewMethod('');
      setIsAddingMethod(false);
    }
  };

  return (
    <Card title="Add Transaction" className="h-full">
      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* Type Selection */}
        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => setType(TransactionType.EXPENSE)}
            className={`py-2 px-4 rounded-lg text-sm font-medium border ${
              type === TransactionType.EXPENSE
                ? 'bg-red-50 border-red-200 text-red-700 ring-1 ring-red-200'
                : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            Expense
          </button>
          <button
            type="button"
            onClick={() => setType(TransactionType.INCOME)}
            className={`py-2 px-4 rounded-lg text-sm font-medium border ${
              type === TransactionType.INCOME
                ? 'bg-green-50 border-green-200 text-green-700 ring-1 ring-green-200'
                : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            Income
          </button>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
          <input
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 border p-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <input
            type="text"
            required
            placeholder="e.g. Grocery Shopping"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 border p-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
          <div className="relative rounded-md shadow-sm">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <span className="text-gray-500 sm:text-sm">$</span>
            </div>
            <input
              type="number"
              step="0.01"
              required
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full rounded-lg border-gray-300 pl-7 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 border p-2"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Category Input */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-sm font-medium text-gray-700">Category</label>
            </div>
            
            {isAddingCategory ? (
              <div className="flex gap-2">
                <input
                  type="text"
                  autoFocus
                  placeholder="New Category"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="flex-1 min-w-0 rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 border p-2 text-sm"
                />
                <button type="button" onClick={handleSaveCategory} className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100"><Check className="w-4 h-4"/></button>
                <button type="button" onClick={() => setIsAddingCategory(false)} className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100"><X className="w-4 h-4"/></button>
              </div>
            ) : (
              <div className="flex gap-2">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="flex-1 min-w-0 rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 border p-2"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                <button 
                  type="button" 
                  onClick={() => setIsAddingCategory(true)}
                  className="p-2 bg-gray-50 text-gray-600 rounded-lg border border-gray-200 hover:bg-gray-100"
                  title="Add new category"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>

          {/* Payment Method Input */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-sm font-medium text-gray-700">Payment Method</label>
            </div>

            {isAddingMethod ? (
              <div className="flex gap-2">
                 <input
                  type="text"
                  autoFocus
                  placeholder="New Method"
                  value={newMethod}
                  onChange={(e) => setNewMethod(e.target.value)}
                  className="flex-1 min-w-0 rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 border p-2 text-sm"
                />
                 <button type="button" onClick={handleSaveMethod} className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100"><Check className="w-4 h-4"/></button>
                 <button type="button" onClick={() => setIsAddingMethod(false)} className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100"><X className="w-4 h-4"/></button>
              </div>
            ) : (
              <div className="flex gap-2">
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="flex-1 min-w-0 rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 border p-2"
                >
                  {paymentMethods.map((method) => (
                    <option key={method} value={method}>{method}</option>
                  ))}
                </select>
                <button 
                  type="button" 
                  onClick={() => setIsAddingMethod(true)}
                  className="p-2 bg-gray-50 text-gray-600 rounded-lg border border-gray-200 hover:bg-gray-100"
                  title="Add new payment method"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="pt-2">
          <Button type="submit" className="w-full" icon={<PlusCircle className="w-5 h-5" />}>
            Add Transaction
          </Button>
        </div>
      </form>
    </Card>
  );
};