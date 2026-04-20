import type { Node } from 'reactflow';

export type WorkflowNode = Node & {
  data: {
    label: string;
    description?: string;
    type: 'start' | 'task' | 'approval' | 'automated' | 'end';
    assignee?: string;
    dueDate?: string;
    role?: string;
    threshold?: number;
    actionId?: string;
    actionParams?: Record<string, string>;
    message?: string;
    summaryFlag?: boolean;
    metadata?: Record<string, string>;
  };
};
