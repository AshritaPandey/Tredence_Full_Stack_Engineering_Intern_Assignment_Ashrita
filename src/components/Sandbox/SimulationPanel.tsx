import { useState } from 'react';
import { useWorkflowStore } from '../../store/workflowStore';
import { simulateWorkflow } from '../../api/mockApi';
import type { SimulationResult } from '../../api/mockApi';
import { Play, Loader2, AlertCircle, CheckCircle2, History } from 'lucide-react';
import { Celebration } from './Celebration';

export const SimulationPanel = () => {
  const { nodes, edges, setActiveNodeId, setIsSimulating } = useWorkflowStore();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<SimulationResult[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [showCelebration, setShowCelebration] = useState(false);

  const handleSimulate = async () => {
    setIsLoading(true);
    setIsOpen(true);
    setErrors([]);
    setResults([]);
    setShowCelebration(false);
    setIsSimulating(true);

    const response = await simulateWorkflow(nodes, edges);
    
    setIsLoading(false);
    
    if (!response.success && response.errors) {
      setErrors(response.errors);
      setResults(response.logs);
      setIsSimulating(false);
      return;
    }

    // Step through results live on canvas
    for (let i = 0; i < response.logs.length; i++) {
      const log = response.logs[i];
      setActiveNodeId(log.nodeId);
      setResults(prev => [...prev, log]);
      await new Promise(resolve => setTimeout(resolve, 800));
    }

    setActiveNodeId(null);
    setIsSimulating(false);
    setShowCelebration(true);
  };

  return (
    <>
      <div className="simulation-trigger">
        <button className="btn-simulate glass" onClick={handleSimulate}>
          <Play size={18} fill="currentColor" />
          Test Workflow
        </button>
      </div>

      {showCelebration && <Celebration />}

      {isOpen && (
        <div className="simulation-overlay flex items-center justify-center p-4">
          <div className="glass simulation-modal p-6 flex flex-col">
            <div className="modal-header flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <History size={20} className="text-primary" />
                <h3 className="m-0">Simulation Results</h3>
              </div>
              <button 
                className="icon-close" 
                onClick={() => { setIsOpen(false); setShowCelebration(false); }}
              >
                &times;
              </button>
            </div>

            <div className="modal-body flex-1 overflow-y-auto pr-2">
              {isLoading ? (
                <div className="flex flex-col items-center justify-center p-12 gap-4">
                  <Loader2 className="animate-spin text-primary" size={40} />
                  <p className="text-secondary">Analyzing graph structure...</p>
                </div>
              ) : (
                <div className="simulation-logs flex flex-col gap-4">
                  {errors.length > 0 && (
                    <div className="error-box p-4 rounded-xl flex flex-col gap-2">
                      <div className="flex items-center gap-2 text-error font-bold">
                        <AlertCircle size={18} />
                        Workflow Errors
                      </div>
                      <ul className="m-0 pl-6 text-sm text-error">
                        {errors.map((err, i) => <li key={i}>{err}</li>)}
                      </ul>
                    </div>
                  )}

                  <div className="timeline">
                    {results.map((log, index) => (
                      <div key={index} className="timeline-item flex gap-4">
                        <div className="timeline-marker flex flex-col items-center">
                          <CheckCircle2 size={16} className="text-success" />
                          {index !== results.length - 1 && <div className="line" />}
                        </div>
                        <div className="timeline-content pb-8">
                          <span className="text-xs font-bold text-muted uppercase tracking-wider">Step {log.step}</span>
                          <h4 className="m-0 text-base font-semibold text-primary">{log.label}</h4>
                          <p className="m-0 text-sm text-secondary mt-1">{log.log}</p>
                        </div>
                      </div>
                    ))}
                    {results.length === 0 && !errors.length && (
                      <p className="text-center text-secondary py-8">No summary available.</p>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="modal-footer border-t pt-4 mt-4 flex justify-end">
              <button 
                className="btn-close glass px-6 py-2 rounded-xl font-semibold" 
                onClick={() => { setIsOpen(false); setShowCelebration(false); }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .simulation-trigger { position: absolute; bottom: 100px; left: 50%; transform: translateX(-50%); z-index: 20; }
        .btn-simulate { 
          display: flex; align-items: center; gap: 8px; 
          padding: 12px 24px; border-radius: 50px; 
          border: 1px solid var(--primary); color: white;
          font-weight: 600; cursor: pointer; transition: all 0.2s;
          background: rgba(59, 130, 246, 0.2);
        }
        .btn-simulate:hover { transform: scale(1.05); background: rgba(59, 130, 246, 0.3); }
        .simulation-overlay { 
          position: fixed; inset: 0; background: rgba(0, 0, 0, 0.6); 
          z-index: 100; backdrop-filter: blur(8px); 
        }
        .simulation-modal { 
          width: 500px; 
          max-height: 80vh; 
          min-height: 400px; 
          border-radius: 28px;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
        }
        .modal-header h3 { font-size: 1.25rem; font-weight: 700; }
        .icon-close { background: none; border: none; font-size: 32px; color: var(--text-secondary); cursor: pointer; line-height: 1; }
        .icon-close:hover { color: var(--text-primary); }
        .error-box { background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.2); }
        .animate-spin { animation: spin 1s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        
        .timeline { padding: 8px 16px 40px 8px; }
        .line { width: 2px; flex: 1; background: var(--border-color); margin: 6px 0; border-radius: 1px; }
        .text-success { color: var(--success); }
        .text-error { color: var(--error); }
        .pb-8 { padding-bottom: 2rem; }
      `}</style>
    </>
  );
};
