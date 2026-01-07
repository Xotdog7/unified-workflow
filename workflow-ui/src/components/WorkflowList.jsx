import React, { useEffect, useState } from 'react';
import { getWorkflows } from '../services/api';

const WorkflowList = ({ onRun }) => {
  const [workflows, setWorkflows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchWorkflows = async () => {
      try {
        const data = await getWorkflows();
        setWorkflows(data);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setError('Failed to load workflows');
        setLoading(false);
      }
    };

    fetchWorkflows();
  }, []);

  const handleRun = async (workflowId) => {
    try {
      if (onRun) {
        onRun(workflowId);
      }
    } catch (err) {
      console.error('Failed to run workflow', err);
    }
  };

  if (loading) return <div>Loading workflows...</div>;
  if (error) return <div style={{color: 'red'}}>{error}</div>;

  return (
    <div className="workflow-list">
      <h2>Available Workflows</h2>
      <div className="grid">
        {workflows.map(wf => (
          <div key={wf.id} className="card">
            <h3>{wf.id}</h3>
            <p>{wf.description}</p>
            <p>Steps: {wf.stepCount}</p>
            <button onClick={() => handleRun(wf.id)}>Run Workflow</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkflowList;
