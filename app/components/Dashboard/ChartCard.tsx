'use client';

import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, LineChart, Line } from 'recharts';

interface ChartCardProps {
  title: string;
  data: any[];
  type: 'bar' | 'line';
}

export default function ChartCard({ title, data, type }: ChartCardProps) {
  return (
    <div className="card animate-slide-up">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-primary">{title}</h3>
      </div>
      
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          {type === 'bar' ? (
            <BarChart data={data}>
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Bar dataKey="value" fill="#2dd4bf" radius={4} />
            </BarChart>
          ) : (
            <LineChart data={data}>
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Line type="monotone" dataKey="value" stroke="#2dd4bf" strokeWidth={3} dot={{ fill: '#2dd4bf' }} />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
}
