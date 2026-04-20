import { 
  Save, 
  Play, 
  Download, 
  AlertTriangle, 
  Check, 
  Layout, 
  Settings,
  User
} from 'lucide-react';
import { useWorkflowStore } from '../../store/workflowStore';

export const HeaderToolbar = () => {
  const { 
    validationErrors, 
    exportWorkflow, 
    loadTemplate,
  } = useWorkflowStore();

  const errorCount = validationErrors.filter(e => e.type === 'node').length;
  const globalError = validationErrors.find(e => e.type === 'global');

  return (
    <header className="header-toolbar border-b px-6 flex flex-col glass z-50">
      <div className="flex justify-between items-center h-16">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Layout size={18} className="text-bg-primary" />
            </div>
            <h1 className="text-sm font-bold m-0 tracking-tight">Workflow Designer</h1>
          </div>
          
          <div className="flex items-center gap-1 glass p-1 px-2 rounded-full border border-glass-border">
            <span className="text-[10px] uppercase font-bold text-muted px-1">Load Preset:</span>
            <select 
              className="text-xs font-semibold bg-transparent border-none text-text-secondary cursor-pointer outline-none hover:text-primary transition-colors"
              onChange={(e) => loadTemplate(e.target.value)}
              defaultValue=""
            >
              <option value="" disabled>Select Template...</option>
              <option value="onboarding">Employee Onboarding</option>
              <option value="leave">Leave Request</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="toolbar-btn secondary flex items-center gap-2">
            <Save size={16} />
            Save Draft
          </button>

          <button className={`toolbar-btn ${errorCount > 0 ? 'warning' : 'secondary'} flex items-center gap-2`}>
            {errorCount > 0 ? <AlertTriangle size={16} /> : <Check size={16} />}
            Validate {errorCount > 0 && <span className="badge">{errorCount}</span>}
          </button>

          <div className="divider w-px h-6 bg-border-color mx-2" />

          <button 
            className="toolbar-btn primary flex items-center gap-2"
            onClick={() => document.querySelector<HTMLButtonElement>('.btn-simulate')?.click()}
          >
            <Play size={16} fill="currentColor" />
            Run Workflow
          </button>

          <button 
            className="toolbar-btn secondary flex items-center gap-2"
            onClick={exportWorkflow}
          >
            <Download size={16} />
            Export JSON
          </button>

          <div className="divider w-px h-6 bg-border-color mx-2" />
          
          <button className="toolbar-btn icon-only"><Settings size={18} /></button>
          <div className="w-8 h-8 rounded-full bg-bg-tertiary flex items-center justify-center border border-border-color overflow-hidden">
             <User size={18} className="text-text-secondary" />
          </div>
        </div>
      </div>

      {globalError && (
        <div className="validation-banner bg-error-glow border-t border-error-glow text-error py-2 px-4 text-xs font-medium flex items-center gap-2 animate-slide-down">
          <AlertTriangle size={14} />
          {globalError.message}
        </div>
      )}

      <style>{`
        .header-toolbar {
          background: var(--bg-secondary);
        }
        .toolbar-btn {
          height: 36px;
          padding: 0 16px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          border: 1px solid var(--border-color);
          background: var(--bg-tertiary);
          color: var(--text-primary);
          display: flex;
          align-items: center;
        }
        .toolbar-btn:hover {
          background: var(--bg-accent);
          border-color: var(--text-muted);
        }
        .toolbar-btn.primary {
          background: var(--primary);
          border-color: var(--primary);
          color: var(--bg-primary);
        }
        .toolbar-btn.primary:hover {
          filter: brightness(1.1);
          transform: translateY(-1px);
        }
        .toolbar-btn.warning {
          border-color: var(--warning);
          color: var(--warning);
          background: var(--warning-glow);
        }
        .toolbar-btn.icon-only {
          padding: 0;
          width: 36px;
          justify-content: center;
        }
        .badge {
          background: var(--warning);
          color: var(--bg-primary);
          padding: 0 6px;
          border-radius: 10px;
          font-size: 10px;
          height: 16px;
          display: flex;
          align-items: center;
        }
        .animate-slide-down {
          animation: slideDown 0.3s ease-out;
        }
        @keyframes slideDown {
          from { transform: translateY(-100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </header>
  );
};
