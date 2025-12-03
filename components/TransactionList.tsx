import React, { useState } from 'react';
import { TransactionWithBalance, TransactionType } from '../types';
import { Card } from './Card';
import { ArrowDownLeft, ArrowUpRight, Wallet, Filter } from 'lucide-react';

interface TransactionListProps {
  transactions: TransactionWithBalance[];
  paymentMethods: string[];
}

export const TransactionList: React.FC<TransactionListProps> = ({ transactions, paymentMethods }) => {
  const [filterMethod, setFilterMethod] = useState<string>('ALL');

  // Filter logic
  const filtered = transactions.filter(t => {
    if (filterMethod === 'ALL') return true;
    return t.paymentMethod === filterMethod;
  });

  // Reverse for display (newest first)
  const displayTransactions = [...filtered].reverse();

  const FilterAction = (
    <div className="flex items-center space-x-2">
      <Filter className="w-4 h-4 text-gray-400" />
      <select
        value={filterMethod}
        onChange={(e) => setFilterMethod(e.target.value)}
        className="text-xs md:text-sm border-gray-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-1 pl-2 pr-8 bg-white border"
      >
        <option value="ALL">All Methods</option>
        {paymentMethods.map(method => (
          <option key={method} value={method}>{method}</option>
        ))}
      </select>
    </div>
  );

  // If absolutely no transactions for this month/year context passed in props
  if (transactions.length === 0) {
    return (
      <Card title="Recent Transactions" className="h-full min-h-[400px]">
        <div className="flex flex-col items-center justify-center h-full text-gray-400 py-12">
          <Wallet className="w-12 h-12 mb-4 opacity-50" />
          <p>No transactions found for this period.</p>
        </div>
      </Card>
    );
  }

  return (
    <Card title="Recent Transactions" action={FilterAction} className="h-full">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Balance</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {displayTransactions.length > 0 ? (
              displayTransactions.map((t) => (
                <tr key={t.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(t.date).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    <div className="flex items-center">
                      <span className={`p-1 rounded-full mr-2 ${t.type === TransactionType.INCOME ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                          {t.type === TransactionType.INCOME ? <ArrowUpRight className="w-3 h-3"/> : <ArrowDownLeft className="w-3 h-3"/>}
                      </span>
                      {t.description}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex flex-col items-start gap-1">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                        {t.category}
                      </span>
                      <span className="text-[10px] text-gray-400 ml-1">
                        {t.paymentMethod}
                      </span>
                    </div>
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm text-right font-medium ${t.type === TransactionType.INCOME ? 'text-green-600' : 'text-red-600'}`}>
                    {t.type === TransactionType.INCOME ? '+' : '-'}${t.amount.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-600 font-medium">
                    ${t.runningBalance.toFixed(2)}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                  No transactions found with payment method: <span className="font-medium text-gray-700">{filterMethod}</span>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
};