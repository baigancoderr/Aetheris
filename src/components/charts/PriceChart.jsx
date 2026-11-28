import { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { TrendingUp } from 'lucide-react';
import GlassCard from '../common/GlassCard';
import { PRICE_HISTORY_BY_RANGE, PROTOCOL_METRICS } from '../../data/mockData';

const RANGES = ['1D', '7D', '30D', '1M', '3M', '1Y'];

export default function PriceChart() {
  const [range, setRange] = useState('1D');
  const data = PRICE_HISTORY_BY_RANGE[range] || PRICE_HISTORY_BY_RANGE['1D'];

  return (
    <GlassCard className="h-full flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <TrendingUp className="w-4 h-4 text-[#F5B51B]" />
            <span>$AETHX Price Chart</span>
            <span className="text-xs font-normal text-[#A5A5A5]">· Demo Data</span>
          </div>
          <div className="mt-1.5 flex items-baseline gap-2.5">
            <span className="text-2xl sm:text-3xl font-bold text-white tabular-nums">
              ${PROTOCOL_METRICS.currentDemoPrice.toFixed(4)}
            </span>
            <span className="text-xs font-semibold text-[#16C784] tabular-nums">
              +{PROTOCOL_METRICS.priceChange24h}% (24h Demo)
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-[#080808] border border-white/10 self-start sm:self-auto overflow-x-auto max-w-full">
          {RANGES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setRange(item)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                range === item
                  ? 'bg-gold-gradient text-[#0A0804]'
                  : 'text-[#A5A5A5] hover:text-white'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 h-[230px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <defs>
              <linearGradient id="aethxPriceFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#F5B51B" stopOpacity={0.38} />
                <stop offset="95%" stopColor="#F5B51B" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
            <XAxis
              dataKey="time"
              stroke="#737373"
              tick={{ fill: '#A5A5A5', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              domain={[0.24, 0.275]}
              stroke="#737373"
              tick={{ fill: '#A5A5A5', fontSize: 11 }}
              tickFormatter={(v) => `$${v.toFixed(3)}`}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#101010',
                border: '1px solid rgba(245,181,27,0.5)',
                borderRadius: '12px',
                fontSize: '12px',
                color: '#FFFFFF',
              }}
              formatter={(value) => [`$${Number(value).toFixed(4)} USDT`, '$AETHX']}
            />
            <Area
              type="monotone"
              dataKey="price"
              stroke="#F5B51B"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#aethxPriceFill)"
              activeDot={{ r: 5, fill: '#FFE08A', stroke: '#F5B51B', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}
