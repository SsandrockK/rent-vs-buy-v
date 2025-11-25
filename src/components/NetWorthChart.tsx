/**
 * Interactive Net Worth Chart
 *
 * Shows net worth over time for buying vs renting
 * with live updates as assumptions change
 */

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine, Area } from 'recharts';
import { motion } from 'framer-motion';
import type { YearlySnapshot } from '../types/results';

interface NetWorthChartProps {
  yearlyData: YearlySnapshot[];
  yearsInHome: number;
  recommendBuying: boolean;
}

export function NetWorthChart({ yearlyData, yearsInHome, recommendBuying }: NetWorthChartProps) {
  // Format data for Recharts
  const chartData = yearlyData.map(snapshot => ({
    year: snapshot.year,
    'Buy Net Worth': Math.round(snapshot.buyNetWorth),
    'Rent Net Worth': Math.round(snapshot.rentNetWorth),
  }));

  // Custom tooltip with warm colors
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const buyValue = payload[0].value;
      const rentValue = payload[1].value;
      const difference = buyValue - rentValue;

      return (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-4 rounded-lg shadow-xl border-2 border-orange-200"
        >
          <p className="font-bold text-gray-900 mb-2">Year {label}</p>
          <div className="space-y-1 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
              <span className="text-gray-600">Buy:</span>
              <span className="font-semibold text-gray-900">
                ${buyValue.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-purple-500"></div>
              <span className="text-gray-600">Rent:</span>
              <span className="font-semibold text-gray-900">
                ${rentValue.toLocaleString()}
              </span>
            </div>
            <div className="pt-2 mt-2 border-t border-orange-200">
              <span className="text-gray-600">Difference:</span>
              <span className={`ml-2 font-bold ${difference >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                {difference >= 0 ? '+' : ''}${difference.toLocaleString()}
              </span>
            </div>
          </div>
        </motion.div>
      );
    }
    return null;
  };

  // Find max value for Y axis
  const maxValue = Math.max(
    ...yearlyData.map(d => Math.max(d.buyNetWorth, d.rentNetWorth))
  );

  return (
    <motion.div
      className="w-full"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <ResponsiveContainer width="100%" height={400}>
        <LineChart
          data={chartData}
          margin={{ top: 5, right: 30, left: 60, bottom: 5 }}
        >
          <defs>
            {/* Gradient for Buy line */}
            <linearGradient id="buyGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
            </linearGradient>
            {/* Gradient for Rent line */}
            <linearGradient id="rentGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" stroke="#fecaca" opacity={0.3} />
          <XAxis
            dataKey="year"
            label={{ value: 'Years', position: 'insideBottom', offset: -5, fill: '#6b7280' }}
            stroke="#9ca3af"
            style={{ fontSize: '12px' }}
          />
          <YAxis
            stroke="#9ca3af"
            style={{ fontSize: '12px' }}
            tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ paddingTop: '20px' }}
            iconType="circle"
          />

          {/* Reference line at the selected timeline with warm color */}
          <ReferenceLine
            x={yearsInHome}
            stroke="#f97316"
            strokeDasharray="5 5"
            strokeWidth={2}
            label={{
              value: `Your timeline (${yearsInHome} yrs)`,
              position: 'top',
              fill: '#ea580c',
              fontSize: 12,
              fontWeight: 'bold',
            }}
          />

          {/* Area fills for visual appeal */}
          <Area
            type="monotone"
            dataKey="Buy Net Worth"
            stroke="none"
            fill="url(#buyGradient)"
          />
          <Area
            type="monotone"
            dataKey="Rent Net Worth"
            stroke="none"
            fill="url(#rentGradient)"
          />

          {/* Lines with smooth animation */}
          <Line
            type="monotone"
            dataKey="Buy Net Worth"
            stroke="#10b981"
            strokeWidth={3}
            dot={false}
            activeDot={{ r: 7, fill: '#059669', strokeWidth: 2, stroke: '#fff' }}
            animationDuration={800}
            animationEasing="ease-in-out"
          />
          <Line
            type="monotone"
            dataKey="Rent Net Worth"
            stroke="#a855f7"
            strokeWidth={3}
            dot={false}
            activeDot={{ r: 7, fill: '#9333ea', strokeWidth: 2, stroke: '#fff' }}
            animationDuration={800}
            animationEasing="ease-in-out"
          />
        </LineChart>
      </ResponsiveContainer>

      {/* Chart explanation with warm colors */}
      <div className="mt-4 p-4 bg-orange-50 rounded-lg border border-orange-200 text-sm text-gray-700">
        <p>
          <strong className="text-gray-900">How to read this chart:</strong> The lines show your projected net worth over time
          under each scenario. The orange dotted line marks your planned timeline ({yearsInHome} years).
          {recommendBuying ? (
            <span className="text-emerald-700 font-medium"> The emerald line (buying) is higher at your timeline, so buying comes out ahead.</span>
          ) : (
            <span className="text-purple-700 font-medium"> The purple line (renting) is higher at your timeline, so renting comes out ahead.</span>
          )}
        </p>
      </div>
    </motion.div>
  );
}
