import React from 'react';
import { Handle, Position } from 'reactflow';
import type { LucideIcon } from 'lucide-react';
import { useWorkflowStore } from '../../store/workflowStore';
import { AlertCircle, MoreHorizontal } from 'lucide-react';

interface BaseNodeProps {
  title: string;
  icon: LucideIcon;
  color: string;
  selected?: boolean;
  children?: React.ReactNode;
  type: string;
  id?: string;
  data?: any;
}

export const BaseNode: React.FC<BaseNodeProps> = ({ 
  title, 
  icon: Icon, 
  color, 
  selected, 
  children,
  type,
  id,
  data
}) => {
  const { activeNodeId, isSimulating, validationErrors } = useWorkflowStore();
  const isActive = activeNodeId === id;
  const isDimmed = isSimulating && !isActive;
  
  const nodeErrors = validationErrors.filter(e => e.id === id);
  const isError = nodeErrors.length > 0;
  
  // Logic for status
  const isConfigured = type === 'start' || (data && (
    (type === 'task' && data.assignee) ||
    (type === 'approval' && data.role) ||
    (type === 'automated' && data.actionId) ||
    (type === 'end' && data.message)
  ));

  let status: 'Ready' | 'Draft' | 'Error' = 'Draft';
  if (isError) status = 'Error';
  else if (isConfigured) status = 'Ready';

  return (
    <div 
      className={`node-card glass ${selected ? 'selected' : ''} ${isActive ? 'active' : ''} ${isDimmed ? 'dimmed' : ''} ${isError ? 'error-glow' : ''}`} 
    >
      <div className="node-card-header flex items-center justify-between px-3 py-2 border-b border-glass-border">
        <div className="flex items-center gap-2">
            <span className="text-[9px] uppercase font-bold tracking-widest text-muted">{type}</span>
            <div className={`status-tag ${status.toLowerCase()}`}>
              <div className="dot" />
              {status}
            </div>
        </div>
        <button className="text-muted hover:text-primary transition-colors bg-transparent border-none cursor-pointer">
          <MoreHorizontal size={14} />
        </button>
      </div>

      <div className="node-card-body p-4">
        <div className="flex items-start gap-3">
          <div 
            className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg"
            style={{ backgroundColor: `${color}15`, color: color, border: `1px solid ${color}30` }}
          >
            <Icon size={20} />
          </div>
          <div className="flex-1 overflow-hidden">
            <h3 className="m-0 text-sm font-bold truncate leading-tight">{title}</h3>
            {children && <div className="node-metadata mt-2">{children}</div>}
          </div>
        </div>
      </div>

      {isError && (
        <div className="error-banner flex items-center gap-2 px-3 py-1.5 bg-error-glow text-error text-[10px] font-bold border-t border-error-glow">
          <AlertCircle size={12} />
          {nodeErrors[0].message}
        </div>
      )}

      {/* Handles with magnetic hit area */}
      {type !== 'start' && (
        <Handle
          type="target"
          position={Position.Left}
          className="custom-handle target"
          style={{ left: -6 }}
        />
      )}
      {type !== 'end' && (
        <Handle
          type="source"
          position={Position.Right}
          className="custom-handle source"
          style={{ right: -6 }}
        />
      )}

      <style>{`
        .node-card {
          min-width: 260px;
          border-radius: 16px;
          transition: all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          box-shadow: 0 10px 30px -5px rgba(0,0,0,0.4);
          overflow: hidden;
          background: var(--bg-secondary);
        }
        .node-card.selected { border-color: var(--primary); box-shadow: 0 0 20px var(--primary-glow); }
        .node-card.active { border-color: var(--primary); animation: node-active-pulse 2s infinite; }
        .node-card.error-glow { border-color: var(--error); box-shadow: 0 0 15px var(--error-glow); }
        
        .node-metadata { font-size: 11px; color: var(--text-secondary); line-height: 1.4; }
        .node-metadata strong { color: var(--text-muted); font-weight: 500; margin-right: 4px; }
        
        .status-tag {
          font-size: 9px; font-weight: 800; display: flex; align-items: center; gap: 4px;
          padding: 2px 8px; border-radius: 20px; background: var(--bg-tertiary);
        }
        .status-tag .dot { width: 4px; height: 4px; border-radius: 50%; }
        .status-tag.ready { color: var(--success); }
        .status-tag.ready .dot { background: var(--success); box-shadow: 0 0 5px var(--success); }
        .status-tag.draft { color: var(--warning); }
        .status-tag.draft .dot { background: var(--warning); }
        .status-tag.error { color: var(--error); }
        .status-tag.error .dot { background: var(--error); }

        .custom-handle {
          width: 8px !important; height: 8px !important;
          background: var(--bg-primary) !important;
          border: 2px solid var(--text-muted) !important;
          transition: all 0.2s;
        }
        .custom-handle:hover {
          width: 12px !important; height: 12px !important;
          background: var(--primary) !important;
          border-color: var(--primary-glow) !important;
        }
        .custom-handle::after { content: ""; position: absolute; top: -15px; left: -15px; right: -15px; bottom: -15px; }

        @keyframes node-active-pulse {
          0% { box-shadow: 0 0 0 0 var(--primary-glow); }
          50% { box-shadow: 0 0 25px 5px var(--primary-glow); }
          100% { box-shadow: 0 0 0 0 var(--primary-glow); }
        }
      `}</style>
    </div>
  );
};
