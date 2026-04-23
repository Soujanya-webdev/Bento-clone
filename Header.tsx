import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { Transaction } from '../types';
import { getCurrentWeekDays, isSameDay } from '../utils/dateUtils';

interface Props {
  transactions: Transaction[];
}

interface ChartData {
  day: string;
  amount: number;
  isToday: boolean;
}

interface TooltipPayload {
  value: number;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayload[];
  label?: string;
}

const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="border-2 border-black bg-[#FFFDF7] px-3 py-2" style={{ boxShadow: '2px 2px 0px #000' }}>
        <p className="text-xs font-black uppercase tracking-widest text-black">{label}</p>
        <p className="text-sm font-black text-black mt-0.5">
          ${payload[0].value.toFixed(2)}
        </p>
      </div>
    );
  }
  return null;
};

export default function WeeklyChart({ transactions }: Props) {
  const weekDays = getCurrentWeekDays();
  const today = new Date();

  const data: ChartData[] = weekDays.map(({ day, date }) => {
    const amount = transactions
      .filter(t => t.type === 'expense' && isSameDay(new Date(t.date), date))
      .reduce((acc, t) => acc + t.amount, 0);

    return {
      day,
      amount,
      isToday: isSameDay(date, today),
    };
  });

  return (
    <div
      className="border-2 border-black bg-[#FFFDF7] p-5"
      style={{ boxShadow: '4px 4px 0px #000000' }}
    >
      <div className="flex items-center justify-between mb-4 pb-3 border-b-2 border-black">
        <h2 className="text-xs font-black uppercase tracking-widest text-[#6B5B4E]">
          Weekly Spending
        </h2>
        <span className="text-[10px] font-black uppercase tracking-widest text-[#6B5B4E] border-2 border-black px-2 py-0.5 bg-[#F5F0E8]">
          Expenses Only
        </span>
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} barSize={32} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="#00000020" strokeDasharray="0" />
          <XAxis
            dataKey="day"
            axisLine={{ stroke: '#000000', strokeWidth: 2 }}
            tickLine={false}
            tick={{ fontSize: 11, fontWeight: 900, fill: '#1A1A1A', textTransform: 'uppercase' }}
          />
          <YAxis
            axisLine={{ stroke: '#000000', strokeWidth: 2 }}
            tickLine={false}
            tick={{ fontSize: 10, fontWeight: 700, fill: '#6B5B4E' }}
            tickFormatter={v => `$${v}`}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: '#F5F0E820' }} />
          <Bar dataKey="amount" radius={0} stroke="#000000" strokeWidth={2}>
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={entry.isToday ? '#1A1A1A' : '#D4C5A9'}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <div className="flex items-center gap-4 mt-3 pt-3 border-t-2 border-black">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 border-2 border-black bg-[#1A1A1A]" />
          <span className="text-[10px] font-black uppercase tracking-widest text-[#6B5B4E]">Today</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 border-2 border-black bg-[#D4C5A9]" />
          <span className="text-[10px] font-black uppercase tracking-widest text-[#6B5B4E]">Other Days</span>
        </div>
      </div>
    </div>
  );
}
