import { create } from 'zustand';
import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
} from 'reactflow';
import type {
  Connection,
  Edge,
  EdgeChange,
  NodeChange,
  OnNodesChange,
  OnEdgesChange,
  OnConnect,
} from 'reactflow';
import type { WorkflowNode } from '../types/workflowTypes';

interface ValidationError {
  id: string;
  message: string;
  type: 'node' | 'global';
}

interface WorkflowState {
  nodes: WorkflowNode[];
  edges: Edge[];
  selectedNodeId: string | null;
  activeNodeId: string | null;
  isSimulating: boolean;
  validationErrors: ValidationError[];
  onNodesChange: OnNodesChange;
  onEdgesChange: OnEdgesChange;
  onConnect: OnConnect;
  setNodes: (nodes: WorkflowNode[]) => void;
  setEdges: (edges: Edge[]) => void;
  setSelectedNodeId: (id: string | null) => void;
  setActiveNodeId: (id: string | null) => void;
  setIsSimulating: (simulating: boolean) => void;
  updateNodeData: (id: string, data: Partial<WorkflowNode['data']>) => void;
  addNode: (node: WorkflowNode) => void;
  deleteElements: (nodes: any[], edges: Edge[]) => void;
  validateWorkflow: () => void;
  loadTemplate: (templateId: string) => void;
  exportWorkflow: () => void;
}

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
  nodes: [],
  edges: [],
  selectedNodeId: null,
  activeNodeId: null,
  isSimulating: false,
  validationErrors: [],

  onNodesChange: (changes: NodeChange[]) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes) as WorkflowNode[],
    });
    get().validateWorkflow();
  },

  onEdgesChange: (changes: EdgeChange[]) => {
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
    get().validateWorkflow();
  },

  onConnect: (connection: Connection) => {
    set({
      edges: addEdge(connection, get().edges),
    });
    get().validateWorkflow();
  },

  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),
  setSelectedNodeId: (id) => set({ selectedNodeId: id }),
  setActiveNodeId: (id) => set({ activeNodeId: id }),
  setIsSimulating: (simulating) => set({ isSimulating: simulating }),

  updateNodeData: (id, data) => {
    set({
      nodes: get().nodes.map((node) =>
        node.id === id ? { ...node, data: { ...node.data, ...data } } : node
      ),
    });
    get().validateWorkflow();
  },

  addNode: (node) => {
    set({ nodes: [...get().nodes, node] });
    get().validateWorkflow();
  },

  deleteElements: (nodesToDelete, edgesToDelete) => {
    const nodeIds = nodesToDelete.map(n => n.id);
    const edgeIds = edgesToDelete.map(e => e.id);
    
    set({
      nodes: get().nodes.filter(n => !nodeIds.includes(n.id)),
      edges: get().edges.filter(e => !edgeIds.includes(e.id)),
      selectedNodeId: get().selectedNodeId && nodeIds.includes(get().selectedNodeId!) ? null : get().selectedNodeId
    });
    get().validateWorkflow();
  },

  validateWorkflow: () => {
    const { nodes, edges } = get();
    const errors: ValidationError[] = [];

    // Check for Start node
    const startNode = nodes.find(n => n.id.includes('start') || n.data.type === 'start');
    if (!startNode) {
      errors.push({ id: 'global', message: 'Workflow must have a Start node', type: 'global' });
    }

    // Check for End node
    const endNode = nodes.find(n => n.id.includes('end') || n.data.type === 'end');
    if (!endNode) {
      errors.push({ id: 'global', message: 'Workflow should have an End node', type: 'global' });
    }

    // Check for disconnected nodes
    const connectedNodeIds = new Set();
    edges.forEach(e => {
      connectedNodeIds.add(e.source);
      connectedNodeIds.add(e.target);
    });

    nodes.forEach(node => {
      const isConnected = connectedNodeIds.has(node.id);
      if (!isConnected && nodes.length > 1) {
        errors.push({ id: node.id, message: 'Node is disconnected', type: 'node' });
      }

      // Config check
      const d = node.data;
      const isMissingConfig = (
        (d.type === 'task' && !d.assignee) ||
        (d.type === 'approval' && !d.role) ||
        (d.type === 'automated' && !d.actionId)
      );

      if (isMissingConfig) {
        errors.push({ id: node.id, message: 'Missing configuration', type: 'node' });
      }
    });

    set({ validationErrors: errors });
  },

  loadTemplate: (templateId) => {
    const templates: Record<string, { nodes: WorkflowNode[], edges: Edge[] }> = {
      onboarding: {
        nodes: [
          { id: 'start_1', type: 'start', position: { x: 250, y: 50 }, data: { label: 'Employee Joined', type: 'start' } },
          { id: 'task_1', type: 'task', position: { x: 250, y: 200 }, data: { label: 'Collect Documents', type: 'task', assignee: 'HR Executive' } },
          { id: 'approval_1', type: 'approval', position: { x: 250, y: 350 }, data: { label: 'Manager Review', type: 'approval', role: 'HR Manager' } },
          { id: 'automated_1', type: 'automated', position: { x: 250, y: 500 }, data: { label: 'Send Welcome Kit', type: 'automated', actionId: 'email_onboarding' } },
          { id: 'end_1', type: 'end', position: { x: 250, y: 650 }, data: { label: 'Onboarding Complete', type: 'end', message: 'Welcome to the team!' } },
        ],
        edges: [
          { id: 'e1', source: 'start_1', target: 'task_1', type: 'dataflow' },
          { id: 'e2', source: 'task_1', target: 'approval_1', type: 'dataflow' },
          { id: 'e3', source: 'approval_1', target: 'automated_1', type: 'dataflow' },
          { id: 'e4', source: 'automated_1', target: 'end_1', type: 'dataflow' },
        ],
      },
      leave: {
        nodes: [
          { id: 'start_2', type: 'start', position: { x: 250, y: 50 }, data: { label: 'Leave Request', type: 'start' } },
          { id: 'approval_2', type: 'approval', position: { x: 250, y: 200 }, data: { label: 'Supervisor Approval', type: 'approval', role: 'Department Head' } },
          { id: 'automated_2', type: 'automated', position: { x: 250, y: 350 }, data: { label: 'Update Balance', type: 'automated', actionId: 'sync_data' } },
          { id: 'end_2', type: 'end', position: { x: 250, y: 500 }, data: { label: 'Leave Processed', type: 'end', message: 'Enjoy your time off!' } },
        ],
        edges: [
          { id: 'e5', source: 'start_2', target: 'approval_2', type: 'dataflow' },
          { id: 'e6', source: 'approval_2', target: 'automated_2', type: 'dataflow' },
          { id: 'e7', source: 'automated_2', target: 'end_2', type: 'dataflow' },
        ],
      }
    };

    const template = templates[templateId];
    if (template) {
      set({ 
        nodes: template.nodes, 
        edges: template.edges, 
        selectedNodeId: null 
      });
      get().validateWorkflow();
    }
  },

  exportWorkflow: () => {
    const { nodes, edges } = get();
    const data = JSON.stringify({ nodes, edges }, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `workflow-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }
}));
