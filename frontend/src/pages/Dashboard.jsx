import React, { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import StatCard from '../components/StatCard';
import VolumeChart from '../components/VolumeChart';
import TicketOverviewChart from '../components/TicketOverviewChart';
import ActivityLog from '../components/ActivityLog';
import {
  getDashboardSummary,
  getVolumeData,
  getTicketOverview,
  getOperatorPerformance,
  getLogs
} from '../services/api';

const Dashboard = () => {
  const [summary, setSummary] = useState(null);
  const [volumeData, setVolumeData] = useState(null);
  const [overviewData, setOverviewData] = useState(null);
  const [performers, setPerformers] = useState([]);
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const summaryRes = await getDashboardSummary();
        setSummary(summaryRes);

        const volumeRes = await getVolumeData();
        setVolumeData(volumeRes);

        const overviewRes = await getTicketOverview();
        setOverviewData(overviewRes);

        const perfRes = await getOperatorPerformance();
        setPerformers(perfRes);

        const logsRes = await getLogs();
        setLogs(logsRes);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      }
    };

    fetchData();
  }, []);

  if (!summary) return <div>Loading...</div>;

  return (
    <div>
      {/* SLA Breach Banner */}
      <div style={{ marginBottom: 20 }}>
         <div className="card sla-breach-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 15 }}>
               <span className="sla-breach-count">{summary.breachedCount}</span>
               <span className="sla-breach-text">Ticket <span className="breached-label">Breached SLA</span></span>
            </div>
            <div style={{ background: '#FF6B6B', padding: 10, borderRadius: '50%', color: 'white' }}>
               <ArrowUpRight size={24} />
            </div>
         </div>
      </div>

      <div className="dashboard-grid">
        {/* Top Row: Performers & Volume */}
        <div className="col-span-2">
           {/* Reusing Top Performer Logic as cards here per design */}
           <div className="card" style={{ height: '100%', justifyContent: 'flex-start' }}>
              <div className="card-title">Top Performing Operators</div>
              <div style={{ display: 'flex', gap: 10, overflowX: 'auto', marginTop: 10 }}>
                 {performers.map((p, i) => (
                    <div key={i} style={{ background: '#E0F2F1', padding: 15, borderRadius: 10, minWidth: 150 }}>
                       <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                          <img src={p.avatar} alt="av" style={{ width: 30, height: 30, borderRadius: '50%' }} />
                          <div style={{ fontWeight: 'bold', fontSize: '0.9em' }}>{p.name}</div>
                       </div>
                       <div style={{ fontSize: '0.8em', color: '#666' }}>Ticket Solved: <strong>{p.solvedCount}</strong></div>
                       <div style={{ fontSize: '0.8em', color: '#666' }}>Avg Time: {p.avgTime}</div>
                    </div>
                 ))}
              </div>
           </div>
        </div>
        <VolumeChart data={volumeData} />

        {/* Middle Row: Overview & KPIs */}
        <TicketOverviewChart data={overviewData} />

        <StatCard title="Unassigned Tickets" value={summary.unassignedCount} trend={true} />
        <StatCard title="Tickets near SLA" value={summary.nearSlaCount} trend={true} trendColor="red" />

        {/* Bottom Row: Logs */}
        <ActivityLog logs={logs} />
      </div>
    </div>
  );
};

export default Dashboard;
