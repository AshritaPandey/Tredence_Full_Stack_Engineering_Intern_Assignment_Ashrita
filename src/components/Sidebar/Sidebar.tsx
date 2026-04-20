import { Play, ClipboardList, Zap, Flag, ShieldCheck } from 'lucide-react';

export const Sidebar = () => {
  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  const nodeTemplates = [
    { type: 'start', label: 'Start Node', icon: Play, color: 'var(--node-start)', desc: 'Initiate a new workflow' },
    { type: 'task', label: 'Task Node', icon: ClipboardList, color: 'var(--node-task)', desc: 'Assign work to HR' },
    { type: 'approval', label: 'Approval Node', icon: ShieldCheck, color: 'var(--node-approval)', desc: 'Get manager sign-off' },
    { type: 'automated', label: 'Automated Node', icon: Zap, color: 'var(--node-automated)', desc: 'Trigger system events' },
    { type: 'end', label: 'End Node', icon: Flag, color: 'var(--node-end)', desc: 'Resolve the process' },
  ];

  return (
    <aside className="sidebar w-72 glass border-r flex flex-col z-10">
      <div className="p-6 border-b">
        <h2 className="text-xs font-bold text-muted uppercase tracking-widest m-0">Workflow Components</h2>
        <p className="text-[11px] text-muted mt-1 leading-relaxed">Drag and drop nodes to build your workflow automation.</p>
      </div>
      
      <div className="p-4 flex flex-col gap-2 overflow-y-auto">
        {nodeTemplates.map((node) => (
          <div
            key={node.type}
            className="dndnode glass p-3 pr-4 rounded-xl flex items-center gap-3 cursor-grab hover:border-primary transition-all active:scale-95 group"
            onDragStart={(event) => onDragStart(event, node.type)}
            draggable
          >
            <div 
              className="w-10 h-10 rounded-lg flex items-center justify-center transition-colors"
              style={{ backgroundColor: `${node.color}15`, color: node.color }}
            >
              <node.icon size={20} />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold group-hover:text-primary transition-colors">{node.label}</span>
              <span className="text-[10px] text-muted">{node.desc}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-auto p-4 border-t">
        <div className="bg-bg-tertiary p-3 rounded-lg border border-border-color">
          <p className="text-[10px] font-bold text-muted uppercase leading-none m-0">Storage</p>
          <div className="mt-2 h-1.5 w-full bg-bg-accent rounded-full overflow-hidden">
            <div className="h-full bg-primary w-1/3" />
          </div>
          <p className="text-[10px] text-muted mt-2">12/32 Workflows used</p>
        </div>
      </div>

      <style>{`
        .sidebar-icon-wrapper {
          padding: 10px;
          border-radius: 10px;
          display: flex;
        }
        .mt-4 { margin-top: 1rem; }
      `}</style>
    </aside>
  );
};
