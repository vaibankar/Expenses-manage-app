import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Transaction, TransactionType } from '../types';
import { Card } from './Card';

interface ExpenseChartProps {
  transactions: Transaction[];
}

const COLORS = ['#4F46E5', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#6366F1', '#14B8A6', '#22D3EE', '#A8A29E'];

export const ExpenseChart: React.FC<ExpenseChartProps> = ({ transactions }) => {
  const expenses = transactions.filter(t => t.type === TransactionType.EXPENSE);
  
  // Aggregate by category
  const dataMap = expenses.reduce((acc, curr) => {
    const cat = curr.category;
    if (!acc[cat]) {
      acc[cat] = 0;
    }
    acc[cat] += curr.amount;
    return acc;
  }, {} as Record<string, number>);

  const data = Object.keys(dataMap).map(key => ({
    name: key,
    value: dataMap[key]
  })).sort((a, b) => b.value - a.value);

  if (data.length === 0) {
    return (
      <Card title="Expense Breakdown" className="h-[400px]">
         <div className="flex flex-col items-center justify-center h-full text-gray-400">
            <p>No expense data to visualize.</p>
         </div>
      </Card>
    );
  }

  return (
    <Card title="Expense Breakdown" className="h-[400px]">
      <div className="w-full h-full pb-6">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
                formatter={(value: number) => `$${value.toFixed(2)}`}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            />
            <Legend verticalAlign="bottom" height={36}/>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};