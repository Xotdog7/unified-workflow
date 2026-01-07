import React, { useEffect, useState } from 'react';
import { getWorkflowStatus, getWorkflowData } from '../services/api';

const DataViewer = ({ data }) => {
  if (data === null || data === undefined) return <span style={{color: '#868e96', fontStyle: 'italic'}}>null</span>;
  
  if (typeof data !== 'object') {
    return <span>{String(data)}</span>;
  }
  
  if (Array.isArray(data)) {
    if (data.length === 0) return <span style={{color: '#868e96'}}>[ ]</span>;
    return (
      <div className="data-table-container">
        {data.map((item, index) => (
          <div key={index} className="data-row">
            <span className="data-key" style={{minWidth: '50px'}}>#{index}:</span>
            <span className="data-value"><DataViewer data={item} /></span>
          </div>
        ))}
      </div>
    );
  }

  if (Object.keys(data).length === 0) return <span style={{color: '#868e96'}}>{"{ }"}</span>;

  return (
    <div className="data-table-container">
      {Object.entries(data).map(([key, value]) => (
        <div key={key} className="data-row">
          <span className="data-key">{key}:</span>
          <span className="data-value">
            <DataViewer data={value} />
          </span>
        </div>
      ))}
    </div>
  );
};

const WorkflowStatus = ({ runId, onClose }) => {
  const [status, setStatus] = useState(null);
  const [resultData, setResultData] = useState(null);

  useEffect(() => {
    if (!runId) return;
    
    const fetchData = async (id) => {
      try {
        const data = await getWorkflowData(id);
        setResultData(data);
      } catch (err) {
        console.error('Failed to get result data', err);
      }
    };

    // Poll status every 1 second
    const interval = setInterval(async () => {
      try {
        const data = await getWorkflowStatus(runId);
        setStatus(data);
        
        if (data.status === 'COMPLETED' || data.status === 'FAILED') {
          clearInterval(interval);
          if (data.status === 'COMPLETED') {
            fetchData(runId);
          }
        }
      } catch (err) {
        console.error('Failed to get status', err);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [runId]);

  if (!status) return <div>Initializing...</div>;

  return (
    <div className="status-panel">
      <div className="header">
        <h2>Run: {runId}</h2>
        <button onClick={onClose}>Close</button>
      </div>
      
      <div className={`status-badge ${status.status?.toLowerCase()}`}>
        Status: {status.status}
      </div>

      <div className="status-details">
        <h3>Status Details</h3>
        <DataViewer data={status} />
      </div>

      {resultData && (
        <div className="result-data" style={{marginTop: '20px'}}>
          <h3 style={{borderBottom: '2px solid #007bff', paddingBottom: '10px', marginBottom: '15px'}}>
            Workflow Execution Result
          </h3>
          <DataViewer data={resultData} />
        </div>
      )}
    </div>
  );
};

export default WorkflowStatus;
