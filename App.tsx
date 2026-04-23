import { Wallet } from 'lucide-react';
import { getCurrentDateDisplay } from '../utils/dateUtils';

export default function Header() {
  const dateDisplay = getCurrentDateDisplay();

  return (
    <header className="border-b-2 border-black bg-[#F5F0E8] px-6 py-5 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="border-2 border-black bg-black p-2">
          <Wallet size={22} color="#F5F0E8" strokeWidth={2.5} />
        </div>
        <div>
          <h1 className="text-2xl font-black tracking-tight text-black uppercase leading-none">
            Expense Tracker
          </h1>
          <p className="text-xs font-medium text-[#6B5B4E] uppercase tracking-widest mt-0.5">
            Personal Finance Dashboard
          </p>
        </div>
      </div>
      <div className="text-right">
        <p className="text-sm font-black text-black uppercase tracking-wide">
          Welcome back
        </p>
        <p className="text-xs font-medium text-[#6B5B4E] mt-0.5">{dateDisplay}</p>
      </div>
    </header>
  );
}
