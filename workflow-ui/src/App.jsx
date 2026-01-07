import { useState } from 'react'
import './App.css'
import WorkflowList from './components/WorkflowList'
import WorkflowStatus from './components/WorkflowStatus'
import CustomWorkflow from './components/CustomWorkflow'
import ExecutionHistory from './components/ExecutionHistory'
import { runWorkflow } from './services/api'

function App() {
  const [activeRunId, setActiveRunId] = useState(null)

  const handleRunWorkflow = async (id) => {
    try {
      const response = await runWorkflow(id)
      setActiveRunId(response.runId)
    } catch {
      alert('Failed to start workflow')
    }
  }

  return (
    <div className="app-container">
      <header>
        <h1>Unified Workflow Dashboard</h1>
      </header>
      
      <main>
        <div className="content">
          <WorkflowList onRun={handleRunWorkflow} />
          
          <div style={{marginTop: '20px'}}>
            <CustomWorkflow onRun={(runId) => {
              setActiveRunId(runId);
            }} />
          </div>

          <ExecutionHistory />
        </div>
        
        {activeRunId && (
          <div className="modal">
            <div className="modal-content">
              <WorkflowStatus 
                runId={activeRunId} 
                onClose={() => setActiveRunId(null)} 
              />
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
