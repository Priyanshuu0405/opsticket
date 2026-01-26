import React from 'react';

const ActivityLog = ({ logs }) => {
  return (
    <div className="card col-span-4">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 }}>
        <div className="card-title">Top Performing Operators (Log)</div>
        <input
          type="text"
          placeholder="Search"
          style={{ padding: '8px 12px', borderRadius: 20, border: '1px solid #ddd', outline: 'none' }}
        />
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Time Stamp ▼</th>
              <th>User ▼</th>
              <th>Role ▼</th>
              <th>Action Type ▼</th>
              <th>Target Entity ▼</th>
              <th>IP Address ▼</th>
              <th>Status ▼</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log.id}>
                <td>
                  <div style={{ fontWeight: 'bold' }}>{new Date(log.timestamp).toLocaleDateString()}</div>
                  <div style={{ fontSize: '0.8em', color: '#999' }}>{new Date(log.timestamp).toLocaleTimeString()}</div>
                </td>
                <td>{log.user}</td>
                <td>{log.role}</td>
                <td>{log.actionType}</td>
                <td>{log.targetEntity}</td>
                <td>{log.ipAddress}</td>
                <td>
                  <span className={`status-badge status-${log.status}`}>
                    {log.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ActivityLog;
