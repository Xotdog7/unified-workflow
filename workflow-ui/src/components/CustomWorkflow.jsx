import React, { useState } from 'react';
import { runCustomWorkflow } from '../services/api';

const CustomWorkflow = ({ onRun }) => {
  const [jsonInput, setJsonInput] = useState(JSON.stringify({
    id: "my-custom-workflow",
    description: "Created via UI",
    steps: [
      { "name": "Step 1", "description": "Do something" }
    ]
  }, null, 2));
  
  const [error, setError] = useState(null);

  const validateJson = (value) => {
    try {
      JSON.parse(value);
      setError(null);
      return true;
    } catch {
      setError("Invalid JSON format: Please ensure you are using valid JSON.");
      return false;
    }
  };

  const handleBlur = () => {
    validateJson(jsonInput);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateJson(jsonInput)) {
      return;
    }
    
    try {
      const parsed = JSON.parse(jsonInput);
      const response = await runCustomWorkflow(parsed);
      if (onRun) {
        onRun(response.runId);
      }
    } catch (err) {
      setError("Failed to submit workflow");
      console.error(err);
    }
  };

  return (
    <div className="card custom-workflow full-width">
      <h3>Run Custom Workflow</h3>
      <p>Enter workflow definition JSON:</p>
      <form onSubmit={handleSubmit}>
        <textarea
          value={jsonInput}
          onChange={(e) => {
            setJsonInput(e.target.value);
            if (error) setError(null); // Clear error when user starts fixing it
          }}
          onBlur={handleBlur}
          rows={10}
          style={{
            width: '100%', 
            fontFamily: 'monospace',
            border: error ? '2px solid red' : '1px solid #ccc',
            outline: 'none'
          }}
          placeholder='{ "id": "...", "steps": [] }'
        />
        {error && <div style={{color: 'red', marginTop: '5px', fontWeight: 'bold'}}>{error}</div>}
        <button type="submit" style={{marginTop: '10px'}} disabled={!!error}>
          Run Custom Workflow
        </button>
      </form>
    </div>
  );
};

export default CustomWorkflow;
