export interface AutomationAction {
  id: string;
  label: string;
  params: string[];
}

export const getAutomations = async (): Promise<AutomationAction[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  return [
    { id: "send_email", label: "Send Email", params: ["to", "subject"] },
    { id: "generate_doc", label: "Generate Document", params: ["template", "recipient"] },
    { id: "slack_notif", label: "Slack Notification", params: ["channel", "message"] },
    { id: "update_crm", label: "Update CRM", params: ["contact_id", "status"] },
  ];
};

export interface SimulationResult {
  step: number;
  nodeId: string;
  label: string;
  status: 'success' | 'warning' | 'error';
  log: string;
}

export const simulateWorkflow = async (nodes: any[], edges: any[]): Promise<{ logs: SimulationResult[], success: boolean, errors?: string[] }> => {
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  const logs: SimulationResult[] = [];
  const errors: string[] = [];
  
  // Basic validation
  const startNode = nodes.find(n => n.type === 'start');
  if (!startNode) {
    return { logs, success: false, errors: ['No Start Node found in workflow.'] };
  }

  // Simple traversal simulation
  let currentNode = startNode;
  let step = 1;
  const visited = new Set();

  while (currentNode) {
    if (visited.has(currentNode.id)) {
      errors.push(`Cycle detected at node: ${currentNode.data.label}`);
      break;
    }
    visited.add(currentNode.id);

    logs.push({
      step,
      nodeId: currentNode.id,
      label: currentNode.data.label,
      status: 'success',
      log: `Executed: ${currentNode.data.label} (${currentNode.type})`
    });

    const outgoingEdge = edges.find(e => e.source === currentNode.id);
    if (!outgoingEdge) {
      if (currentNode.type !== 'end') {
        errors.push(`Workflow stops unexpectedly at: ${currentNode.data.label}. Missing connection.`);
      }
      break;
    }

    const nextNode = nodes.find(n => n.id === outgoingEdge.target);
    if (!nextNode) {
      errors.push(`Edge connects to non-existent node: ${outgoingEdge.target}`);
      break;
    }

    currentNode = nextNode;
    step++;
  }

  return { logs, success: errors.length === 0, errors };
};
