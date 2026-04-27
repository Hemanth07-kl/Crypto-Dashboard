import React, { useMemo } from 'react';
import { LineChart, Line, ResponsiveContainer, YAxis } from 'recharts';

export const Sparkline = React.memo(({ data, color }) => {
  const chartData = useMemo(() => {
    if (!data || !Array.isArray(data)) return [];
    return data.map((price, i) => ({ value: price, index: i }));
  }, [data]);

  if (chartData.length === 0) return <div className="w-[100px] h-[40px] bg-gray-100 dark:bg-gray-800 rounded"></div>;

  const min = Math.min(...data);
  const max = Math.max(...data);

  return (
    <div style={{ width: 100, height: 40 }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <YAxis domain={[min, max]} hide />
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke={color} 
            strokeWidth={1.5} 
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
});

Sparkline.displayName = 'Sparkline';
