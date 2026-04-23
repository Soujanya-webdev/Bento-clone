import { TrendingUp, TrendingDown, DollarSign, PiggyBank } from 'lucide-react';
import { Transaction } from '../types';
import {
  calculateTotalBalance,
  calculateMonthlyIncome,
  calculateMonthlyExpenses,
  calculateSavingsRate,
} from '../utils/calculations';
import { formatCurrency } from '../utils/dateUtils';

interface Props {
  transactions: Transaction[];
}

interface StatCardProps {
  label: string;
  value: string;
  icon: React.ReactNode;
  accent: string;
  subLabel?: string;
}

function StatCard({ label, value, icon, accent, subLabel }: StatCardProps) {
  return (
    <div
      className="border-2 border-black bg-[#FFFDF7] p-5"
      style={{ boxShadow: '4px 4px 0px #000000' }}
    >
      <div className="flex items-start justify-between mb-3">
        <p className="text-xs font-black uppercase tracking-widest text-[#6B5B4E]">{label}</p>
        <div className="border-2 border-black p-1.5" style={{ backgroundColor: accent }}>
          {icon}
        </div>
      </div>
      <p className="text-2xl font-black text-black tracking-tight">{value}</p>
      {subLabel && (
        <p className="text-xs font-medium text-[#6B5B4E] mt-1 uppercase tracking-wide">
          {subLabel}
        </p>
      )}
    </div>
  );
}

export default function StatsCards({ transactions }: Props) {
  const balance = calculateTotalBalance(transactions);
  const income = calculateMonthlyIncome(transactions);
  const expenses = calculateMonthlyExpenses(transactions);
  const savingsRate = calculateSavingsRate(income, expenses);

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        label="Total Balance"
        value={formatCurrency(balance)}
        icon={<DollarSign size={16} strokeWidth={2.5} />}
        accent="#D4C5A9"
        subLabel="All time"
      />
      <StatCard
        label="Monthly Income"
        value={formatCurrency(income)}
        icon={<TrendingUp size={16} strokeWidth={2.5} />}
        accent="#B8D4B0"
        subLabel="This month"
      />
      <StatCard
        label="Monthly Expenses"
        value={formatCurrency(expenses)}
        icon={<TrendingDown size={16} strokeWidth={2.5} />}
        accent="#D4A9A9"
        subLabel="This month"
      />
      <StatCard
        label="Savings Rate"
        value={`${savingsRate}%`}
        icon={<PiggyBank size={16} strokeWidth={2.5} />}
        accent="#A9C4D4"
        subLabel="Of monthly income"
      />
    </div>
  );
}
