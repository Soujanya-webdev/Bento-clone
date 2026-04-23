import { useState, FormEvent } from 'react';
import { PlusCircle } from 'lucide-react';
import { Category, TransactionType } from '../types';

const CATEGORIES: Category[] = [
  'Food',
  'Rent',
  'Salary',
  'Transport',
  'Entertainment',
  'Healthcare',
  'Shopping',
  'Utilities',
  'Other',
];

interface Props {
  onAdd: (transaction: {
    title: string;
    amount: number;
    category: Category;
    type: TransactionType;
  }) => void;
}

const inputClass =
  'w-full border-2 border-black bg-[#FFFDF7] px-3 py-2.5 text-sm font-medium text-black placeholder-[#A89080] focus:outline-none focus:bg-white transition-colors uppercase tracking-wide';

export default function TransactionForm({ onAdd }: Props) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<Category>('Food');
  const [type, setType] = useState<TransactionType>('expense');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const parsed = parseFloat(amount);
    if (!title.trim() || isNaN(parsed) || parsed <= 0) return;

    onAdd({ title: title.trim(), amount: parsed, category, type });
    setTitle('');
    setAmount('');
    setCategory('Food');
    setType('expense');
  };

  return (
    <div
      className="border-2 border-black bg-[#FFFDF7] p-5"
      style={{ boxShadow: '4px 4px 0px #000000' }}
    >
      <h2 className="text-xs font-black uppercase tracking-widest text-[#6B5B4E] mb-4 pb-3 border-b-2 border-black">
        New Transaction
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <div>
          <label className="block text-xs font-black uppercase tracking-widest text-black mb-1.5">
            Title
          </label>
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="E.G. GROCERY STORE"
            className={inputClass}
            required
          />
        </div>

        <div>
          <label className="block text-xs font-black uppercase tracking-widest text-black mb-1.5">
            Amount ($)
          </label>
          <input
            type="number"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            placeholder="0.00"
            min="0.01"
            step="0.01"
            className={inputClass}
            required
          />
        </div>

        <div>
          <label className="block text-xs font-black uppercase tracking-widest text-black mb-1.5">
            Category
          </label>
          <select
            value={category}
            onChange={e => setCategory(e.target.value as Category)}
            className={inputClass}
          >
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>
                {cat.toUpperCase()}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-black uppercase tracking-widest text-black mb-1.5">
            Type
          </label>
          <div className="flex border-2 border-black">
            <button
              type="button"
              onClick={() => setType('expense')}
              className={`flex-1 py-2.5 text-xs font-black uppercase tracking-widest transition-colors ${
                type === 'expense'
                  ? 'bg-black text-[#F5F0E8]'
                  : 'bg-[#FFFDF7] text-black hover:bg-[#F5F0E8]'
              }`}
            >
              Expense
            </button>
            <button
              type="button"
              onClick={() => setType('income')}
              className={`flex-1 py-2.5 text-xs font-black uppercase tracking-widest border-l-2 border-black transition-colors ${
                type === 'income'
                  ? 'bg-black text-[#F5F0E8]'
                  : 'bg-[#FFFDF7] text-black hover:bg-[#F5F0E8]'
              }`}
            >
              Income
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="mt-2 flex items-center justify-center gap-2 border-2 border-black bg-black py-3 text-xs font-black uppercase tracking-widest text-[#F5F0E8] hover:bg-[#1A1A1A] active:translate-y-0.5 transition-all"
          style={{ boxShadow: '3px 3px 0px #6B5B4E' }}
        >
          <PlusCircle size={15} strokeWidth={2.5} />
          Add Transaction
        </button>
      </form>
    </div>
  );
}
