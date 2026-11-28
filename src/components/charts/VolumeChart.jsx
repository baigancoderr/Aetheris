import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

export default function VolumeChart({
  data,
  xKey = 'band',
  barKey = 'aethx',
  barLabel = 'Allocated $AETHX',
  barColor = '#F5B51B',
  secondaryKey,
  secondaryLabel,
  secondaryColor = '#1677FF',
  height = 240,
  valuePrefix = '',
}) {
  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 8, left: -12, bottom: 0 }}>
          <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
          <XAxis
            dataKey={xKey}
            stroke="#737373"
            tick={{ fill: '#A5A5A5', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            stroke="#737373"
            tick={{ fill: '#A5A5A5', fontSize: 11 }}
            tickFormatter={(v) =>
              v >= 1_000_000
                ? `${valuePrefix}${(v / 1_000_000).toFixed(1)}M`
                : v >= 1_000
                ? `${valuePrefix}${(v / 1_000).toFixed(0)}K`
                : `${valuePrefix}${v}`
            }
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
            formatter={(val, name) => [`${valuePrefix}${Number(val).toLocaleString()}`, name]}
          />
          <Bar dataKey={barKey} name={barLabel} fill={barColor} radius={[6, 6, 0, 0]} />
          {secondaryKey && (
            <Bar
              dataKey={secondaryKey}
              name={secondaryLabel}
              fill={secondaryColor}
              radius={[6, 6, 0, 0]}
            />
          )}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
