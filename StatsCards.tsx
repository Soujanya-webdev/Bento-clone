import { Trash2, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Transaction } from '../types';
import { formatCurrency, formatDate } from '../utils/dateUtils';

interface Props {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

const CATEGORY_COLORS: Record<string, string> = {
  Food: '#D4A9A9',
  Rent: '#D4C5A9',
  Salary: '#B8D4B0',
  Transport: '#A9C4D4',
  Entertainment: '#C4A9D4',
  Healthcare: '#D4B8A9',
  Shopping: '#A9D4C8',
  Utilities: '#D4D4A9',
  Other: '#C8C8C8',
};

export default function TransactionTable({ transactions, onDelete }: Props) {
  return (
    <div
      className="border-2 border-black bg-[#FFFDF7]"
      style={{ boxShadow: '4px 4px 0px #000000' }}
    >
      <div className="px-5 py-4 border-b-2 border-black flex items-center justify-between">
        <h2 className="text-xs font-black uppercase tracking-widest text-[#6B5B4E]">
          Recent Transactions
        </h2>
        <span className="text-xs font-black text-[#6B5B4E] border-2 border-black px-2 py-0.5 bg-[#F5F0E8]">
          {transactions.length} TOTAL
        </span>
      </div>

      {transactions.length === 0 ? (
        <div className="px-5 py-12 text-center">
          <p className="text-xs font-black uppercase tracking-widest text-[#A89080]">
            No transactions yet.
          </p>
          <p className="text-xs font-medium text-[#A89080] mt-1">
            Add one using the form.
          </p>
        </div>
      ) : (
        <div className="divide-y-2 divide-black max-h-[460px] overflow-y-auto">
          {transactions.map(t => (
            <div
              key={t.id}
              className="flex items-center gap-3 px-5 py-3.5 hover:bg-[#F5F0E8] transition-colors group"
            >
              <div
                className="flex-shrink-0 border-2 border-black p-1.5"
                style={{ backgroundColor: CATEGORY_COLORS[t.category] ?? '#C8C8C8' }}
              >
                {t.type === 'income' ? (
                  <ArrowUpRight size={14} strokeWidth={2.5} />
                ) : (
                  <ArrowDownRight size={14} strokeWidth={2.5} />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-black text-black uppercase tracking-wide truncate">
                  {t.title}
                </p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span
                    className="text-[10px] font-black uppercase tracking-widest border border-black px-1.5 py-0.5"
                    style={{ backgroundColor: CATEGORY_COLORS[t.category] ?? '#C8C8C8' }}
                  >
                    {t.category}
                  </span>
                  <span className="text-[10px] font-medium text-[#6B5B4E] uppercase tracking-wide">
                    {formatDate(t.date)}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 flex-shrink-0">
                <span
                  className={`text-sm font-black ${
                    t.type === 'income' ? 'text-[#2D6B25]' : 'text-[#8B2020]'
                  }`}
                >
                  {t.type === 'income' ? '+' : '-'}
                  {formatCurrency(t.amount)}
                </span>
                <button
                  onClick={() => onDelete(t.id)}
                  className="opacity-0 group-hover:opacity-100 border-2 border-black p-1 bg-[#F5F0E8] hover:bg-black hover:text-[#F5F0E8] transition-all"
                  aria-label="Delete transaction"
                >
                  <Trash2 size={12} strokeWidth={2.5} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
