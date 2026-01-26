import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const VolumeChart = ({ data }) => {
  // Transform API data to Recharts format
  // API: { dates: [], generated: [], solved: [] }
  const chartData = data?.dates?.map((date, index) => ({
    name: date,
    generated: data.generated[index],
    solved: data.solved[index]
  })) || [];

  return (
    <div className="card col-span-2">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 15 }}>
        <div className="card-title">Ticket Volume</div>
        <div style={{ fontSize: '0.8em', display: 'flex', gap: 10 }}>
          <span style={{ color: '#ccc' }}>● Ticket Generated</span>
          <span style={{ color: '#FF6B6B' }}>● Ticket Solved</span>
        </div>
      </div>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} barSize={10}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" axisLine={false} tickLine={false} />
            <YAxis axisLine={false} tickLine={false} />
            <Tooltip cursor={{fill: 'transparent'}} />
            <Bar dataKey="generated" stackId="a" fill="#E0E0E0" radius={[5, 5, 0, 0]} />
            <Bar dataKey="solved" stackId="b" fill="#FF6B6B" radius={[5, 5, 0, 0]} /> {/* Red for visibility per design */}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default VolumeChart;
