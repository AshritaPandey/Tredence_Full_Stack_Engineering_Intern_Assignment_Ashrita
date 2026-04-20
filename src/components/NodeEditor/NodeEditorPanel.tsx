import { useWorkflowStore } from '../../store/workflowStore';
import { X, Trash2, Settings, Users, Zap, CheckCircle } from 'lucide-react';

export const NodeEditorPanel = () => {
  const { selectedNodeId, nodes, updateNodeData, setSelectedNodeId, deleteElements } = useWorkflowStore();
  
  const selectedNode = nodes.find(n => n.id === selectedNodeId);

  if (!selectedNodeId || !selectedNode) {
    return (
      <aside className="property-panel glass border-l flex flex-col items-center justify-center p-8 text-center bg-bg-primary">
        <div className="w-16 h-16 rounded-3xl bg-bg-tertiary flex items-center justify-center mb-4 border border-border-color">
          <Settings size={32} className="text-muted opacity-20" />
        </div>
        <h3 className="text-sm font-bold text-text-primary m-0">No Node Selected</h3>
        <p className="text-xs text-muted mt-2 max-w-[180px]">Select a component on the canvas to configure its properties.</p>
        <style>{` .property-panel { width: 380px; } `}</style>
      </aside>
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    let finalValue: any = value;
    if (type === 'number') finalValue = parseFloat(value);
    updateNodeData(selectedNodeId, { [name]: finalValue });
  };

  const status = selectedNode.data.assignee || selectedNode.data.role || selectedNode.data.actionId || selectedNode.type === 'start' ? 'Ready' : 'Draft';

  return (
    <aside className="property-panel glass border-l flex flex-col bg-bg-primary z-50">
      <div className="panel-header px-6 py-4 flex items-center justify-between border-b bg-bg-secondary">
        <div>
          <h2 className="text-sm font-bold m-0 leading-tight">Node Properties</h2>
          <span className="text-[10px] text-muted font-mono uppercase">ID: {selectedNodeId}</span>
        </div>
        <button onClick={() => setSelectedNodeId(null)} className="p-2 hover:bg-bg-accent rounded-lg transition-colors border-none bg-transparent cursor-pointer text-muted">
          <X size={18} />
        </button>
      </div>

      <div className="panel-body flex-1 overflow-y-auto p-6 flex flex-col gap-8">
        {/* Status Badge Card */}
        <div className="flex items-center justify-between p-4 bg-bg-tertiary rounded-2xl border border-glass-border shadow-sm">
          <div className="flex flex-col gap-1">
            <span className="text-[9px] font-bold text-muted uppercase tracking-widest leading-none">Global Status</span>
            <div className={`flex items-center gap-2 text-xs font-bold ${status === 'Ready' ? 'text-success' : 'text-warning'}`}>
               <div className={`w-2 h-2 rounded-full ${status === 'Ready' ? 'bg-success' : 'bg-warning'}`} />
               {status}
            </div>
          </div>
          <div className="px-2 py-1 rounded bg-bg-accent text-[10px] font-bold text-muted uppercase">v1.2.0</div>
        </div>

        {/* General Settings */}
        <div className="group-section">
          <div className="flex items-center gap-2 mb-4">
             <Settings size={14} className="text-primary" />
             <h4 className="text-[10px] font-bold text-muted uppercase tracking-widest m-0">General Settings</h4>
          </div>
          <div className="flex flex-col gap-4 p-4 glass rounded-2xl bg-bg-secondary border-glass-border">
            <div className="form-item">
              <label>Step Title</label>
              <input type="text" name="label" value={selectedNode.data.label || ''} onChange={handleInputChange} className="shell-input" />
            </div>
            <div className="form-item">
              <label>Step Description</label>
              <textarea name="description" value={selectedNode.data.description || ''} onChange={handleInputChange} className="shell-input min-h-[80px]" />
            </div>
          </div>
        </div>

        {/* Dynamic Section: Assignees */}
        {(selectedNode.type === 'task' || selectedNode.type === 'approval') && (
          <div className="group-section">
            <div className="flex items-center gap-2 mb-4">
               <Users size={14} className="text-primary" />
               <h4 className="text-[10px] font-bold text-muted uppercase tracking-widest m-0">Assignments</h4>
            </div>
            <div className="flex flex-col gap-4 p-4 glass rounded-2xl bg-bg-secondary border-glass-border">
              <div className="form-item">
                <label>{selectedNode.type === 'task' ? 'Default Assignee' : 'Approver Role'}</label>
                <select name={selectedNode.type === 'task' ? 'assignee' : 'role'} value={selectedNode.data.assignee || selectedNode.data.role || ''} onChange={handleInputChange} className="shell-input">
                  <option value="">Choose User/Role...</option>
                  <option value="HR Manager">HR Manager</option>
                  <option value="HR Executive">HR Executive</option>
                  <option value="Department Head">Department Head</option>
                  <option value="Finance VP">Finance VP</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Dynamic Section: Automation */}
        {selectedNode.type === 'automated' && (
          <div className="group-section">
            <div className="flex items-center gap-2 mb-4">
               <Zap size={14} className="text-primary" />
               <h4 className="text-[10px] font-bold text-muted uppercase tracking-widest m-0">Automation Config</h4>
            </div>
            <div className="flex flex-col gap-4 p-4 glass rounded-2xl bg-bg-secondary border-glass-border">
              <div className="form-item">
                <label>System Action</label>
                <select name="actionId" value={selectedNode.data.actionId || ''} onChange={handleInputChange} className="shell-input">
                  <option value="">Select Action...</option>
                  <option value="email_onboarding">Send Onboarding Kit</option>
                  <option value="create_ad_user">Create Active Directory User</option>
                  <option value="prov_laptop">Provision Hardware Assets</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Dynamic Section: End Finish */}
        {selectedNode.type === 'end' && (
          <div className="group-section">
            <div className="flex items-center gap-2 mb-4">
               <CheckCircle size={14} className="text-primary" />
               <h4 className="text-[10px] font-bold text-muted uppercase tracking-widest m-0">Resolution</h4>
            </div>
            <div className="flex flex-col gap-4 p-4 glass rounded-2xl bg-bg-secondary border-glass-border">
              <div className="form-item">
                <label>Completion Message</label>
                <textarea name="message" value={selectedNode.data.message || ''} onChange={handleInputChange} className="shell-input" />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="panel-footer p-6 border-t bg-bg-secondary">
        <button 
          className="w-full py-3 rounded-xl bg-error-glow text-error border-none font-bold text-xs flex items-center justify-center gap-2 hover:bg-error transition-all hover:text-white cursor-pointer"
          onClick={() => deleteElements([selectedNode], [])}
        >
          <Trash2 size={16} />
          Remove Node from Canvas
        </button>
      </div>

      <style>{`
        .property-panel { width: 380px; }
        .form-item { display: flex; flex-direction: column; gap: 8px; }
        .form-item label { font-size: 11px; font-weight: 700; color: var(--text-secondary); }
        .shell-input {
          background: var(--bg-primary);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          padding: 10px 14px;
          color: var(--text-primary);
          font-size: 13px;
          font-family: inherit;
          transition: all 0.2s;
          outline: none;
        }
        .shell-input:focus { border-color: var(--primary); box-shadow: 0 0 0 1px var(--primary-glow); }
        select.shell-input { cursor: pointer; }
        textarea.shell-input { resize: vertical; }
      `}</style>
    </aside>
  );
};
