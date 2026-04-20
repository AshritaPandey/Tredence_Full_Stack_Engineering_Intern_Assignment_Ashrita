import { useReactFlow, Panel } from 'reactflow';
import { 
  Maximize, 
  Minimize, 
  Maximize2, 
  RefreshCw, 
  MousePointer2
} from 'lucide-react';
import { useWorkflowStore } from '../../store/workflowStore';

export const CanvasHUD = () => {
  const { zoomIn, zoomOut, fitView, setNodes } = useReactFlow();
  const { nodes } = useWorkflowStore();

  const onLayout = () => {
    // Simple vertical layout
    const newNodes = nodes.map((node, index) => ({
      ...node,
      position: { x: 250, y: index * 150 + 50 }
    }));
    setNodes(newNodes);
    setTimeout(() => fitView({ duration: 800 }), 50);
  };

  return (
    <Panel position="bottom-center" className="hud-container glass flex items-center gap-2 p-2 rounded-2xl mb-4">
      <div className="hud-group flex items-center gap-1 border-r pr-2 h-8">
        <button className="hud-btn" onClick={() => zoomIn()} title="Zoom In"><Maximize size={16} /></button>
        <button className="hud-btn" onClick={() => zoomOut()} title="Zoom Out"><Minimize size={16} /></button>
        <button className="hud-btn" onClick={() => fitView()} title="Fit View"><Maximize2 size={16} /></button>
      </div>

      <div className="hud-group flex items-center gap-1 border-r pr-2 h-8">
        <button className="hud-btn" onClick={onLayout} title="Auto Layout"><RefreshCw size={16} /></button>
      </div>

      <div className="hud-info flex items-center gap-2 pl-2">
        <div className="flex items-center gap-1 text-xs font-medium text-secondary">
          <MousePointer2 size={12} />
          {nodes.length} Nodes
        </div>
      </div>

      <style>{`
        .hud-container {
          width: 380px;
          box-shadow: 0 10px 40px -10px rgba(0,0,0,0.5);
          border: 1px solid var(--glass-border);
          transition: border-color 0.3s, transform 0.3s;
          margin-bottom: 24px;
        }
        .hud-container:hover {
          border-color: var(--primary);
          box-shadow: 0 10px 40px -5px rgba(0,0,0,0.6);
        }
        .hud-btn {
          background: transparent;
          border: none;
          color: var(--text-secondary);
          padding: 6px;
          border-radius: 8px;
          cursor: pointer;
          display: flex;
          transition: all 0.2s;
        }
        .hud-btn:hover {
          background: var(--bg-accent);
          color: var(--primary);
        }
        .border-r { border-right: 1px solid var(--border-color); }
        .h-8 { height: 2rem; }
        .pl-2 { padding-left: 0.5rem; }
        .pr-2 { padding-right: 0.5rem; }
      `}</style>
    </Panel>
  );
};
