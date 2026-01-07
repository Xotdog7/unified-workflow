import React, { useState } from 'react';

const MOCK_HISTORY = [
  { id: '550e8400-e29b-41d4-a716-446655440000', workflowId: 'simple-demo', status: 'COMPLETED', time: '2026-01-08 10:00:00' },
  { id: '660e8400-e29b-41d4-a716-446655440022', workflowId: 'demo-workflow', status: 'FAILED', time: '2026-01-08 10:15:23' },
  { id: '770e8400-e29b-41d4-a716-446655440033', workflowId: 'custom-workflow', status: 'PENDING', time: '2026-01-08 11:30:12' },
  { id: '880e8400-e29b-41d4-a716-446655440044', workflowId: 'simple-demo', status: 'COMPLETED', time: '2026-01-08 12:45:00' },
  { id: '990e8400-e29b-41d4-a716-446655440055', workflowId: 'data-pipeline', status: 'PENDING', time: '2026-01-08 13:20:05' },
];

const ExecutionHistory = () => {
  const [filter, setFilter] = useState('ALL');

  const filteredHistory = MOCK_HISTORY.filter(item => {
    if (filter === 'ALL') return true;
    return item.status === filter;
  });

  return (
    <div className="card full-width" style={{marginTop: '20px'}}>
      <h3>Execution History</h3>
      
      <div style={{marginBottom: '15px'}}>
        <label style={{marginRight: '10px', fontWeight: 'bold'}}>Filter Status:</label>
        <select 
          value={filter} 
          onChange={(e) => setFilter(e.target.value)}
          style={{padding: '5px', borderRadius: '4px', border: '1px solid #ddd'}}
        >
          <option value="ALL">All Statuses</option>
          <option value="PENDING">Pending</option>
          <option value="COMPLETED">Completed</option>
          <option value="FAILED">Failed</option>
        </select>
      </div>

      <div style={{overflowX: 'auto'}}>
        <table style={{width: '100%', borderCollapse: 'collapse'}}>
          <thead>
            <tr style={{background: '#f8f9fa', textAlign: 'left'}}>
              <th style={{padding: '10px', borderBottom: '2px solid #dee2e6'}}>Run ID</th>
              <th style={{padding: '10px', borderBottom: '2px solid #dee2e6'}}>Workflow</th>
              <th style={{padding: '10px', borderBottom: '2px solid #dee2e6'}}>Status</th>
              <th style={{padding: '10px', borderBottom: '2px solid #dee2e6'}}>Time</th>
            </tr>
          </thead>
          <tbody>
            {filteredHistory.map(run => (
              <tr key={run.id} style={{borderBottom: '1px solid #dee2e6'}}>
                <td style={{padding: '10px', fontFamily: 'monospace', fontSize: '0.9em'}}>{run.id}</td>
                <td style={{padding: '10px'}}>{run.workflowId}</td>
                <td style={{padding: '10px'}}>
                  <span className={`status-badge ${run.status.toLowerCase()}`} style={{fontSize: '0.8em', marginBottom: 0}}>
                    {run.status}
                  </span>
                </td>
                <td style={{padding: '10px', color: '#666'}}>{run.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {filteredHistory.length === 0 && (
          <div style={{padding: '20px', textAlign: 'center', color: '#666', fontStyle: 'italic'}}>
            No execution history found for this filter.
          </div>
        )}
      </div>
    </div>
  );
};

export default ExecutionHistory;
