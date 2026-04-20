import { Sidebar } from './components/Sidebar/Sidebar';
import { WorkflowCanvas } from './components/Canvas/WorkflowCanvas';
import { NodeEditorPanel } from './components/NodeEditor/NodeEditorPanel';
import { SimulationPanel } from './components/Sandbox/SimulationPanel';
import { HeaderToolbar } from './components/Header/HeaderToolbar';

function App() {
  return (
    <div className="app-shell">
      <HeaderToolbar />
      <div className="main-container">
        <Sidebar />
        
        <div className="canvas-wrapper">
          <WorkflowCanvas />
          <SimulationPanel />
        </div>

        <NodeEditorPanel />
      </div>
    </div>
  );
}

export default App;
