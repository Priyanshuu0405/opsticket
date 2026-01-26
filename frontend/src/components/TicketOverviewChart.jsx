import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const TicketOverviewChart = ({ data }) => {
  // Data: { open: 18, active: 26, closed: 29 }
  const chartData = [
    { name: 'Open', value: data?.open || 0, color: '#90CAF9' },
    { name: 'Active', value: data?.active || 0, color: '#FFF59D' },
    { name: 'Closed', value: data?.closed || 0, color: '#A5D6A7' },
  ];

  return (
    <div className="card col-span-2">
      <div className="card-title">Ticket Overview</div>
      <div style={{ display: 'flex', gap: 15, fontSize: '0.8em', marginBottom: 10 }}>
        {chartData.map(entry => (
          <div key={entry.name} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: entry.color }}></div>
            {entry.name}
          </div>
        ))}
      </div>
      <div style={{ height: 150, width: '100%', display: 'flex', justifyContent: 'center' }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="100%"
              startAngle={180}
              endAngle={0}
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 20px' }}>
         <div>{data?.open}</div>
         <div style={{marginTop: -20}}>{data?.active}</div>
         <div>{data?.closed}</div>
      </div>
    </div>
  );
};

export default TicketOverviewChart;
