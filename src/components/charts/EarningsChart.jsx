import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

export default function EarningsChart({ data, height = 240 }) {
  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -14, bottom: 0 }}>
          <defs>
            <linearGradient id="goldRewardsFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#F5B51B" stopOpacity={0.42} />
              <stop offset="95%" stopColor="#F5B51B" stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="blueRewardsFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#1677FF" stopOpacity={0.32} />
              <stop offset="95%" stopColor="#1677FF" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
          <XAxis
            dataKey="date"
            stroke="#737373"
            tick={{ fill: '#A5A5A5', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            stroke="#737373"
            tick={{ fill: '#A5A5A5', fontSize: 11 }}
            tickFormatter={(v) => `$${v}`}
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
            formatter={(val, name) => [`$${Number(val).toFixed(2)}`, name]}
          />
          <Area
            type="monotone"
            dataKey="staking"
            name="Staking ROI"
            stroke="#F5B51B"
            strokeWidth={2.2}
            fill="url(#goldRewardsFill)"
          />
          <Area
            type="monotone"
            dataKey="referral"
            name="Referral Commission"
            stroke="#1677FF"
            strokeWidth={2}
            fill="url(#blueRewardsFill)"
          />
          <Area
            type="monotone"
            dataKey="leadership"
            name="Leadership Royalty"
            stroke="#16C784"
            strokeWidth={2}
            fill="none"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
