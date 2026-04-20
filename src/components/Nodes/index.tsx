import { BaseNode } from './BaseNode';
import { Play, ClipboardList, CheckCircle2, Zap, Flag } from 'lucide-react';
import type { NodeProps } from 'reactflow';

export const StartNode = ({ id, data, selected }: NodeProps) => (
  <BaseNode id={id} data={data} title={data.label || 'Start Workflow'} icon={Play} color="var(--node-start)" selected={selected} type="start">
    {data.description && <p>{data.description}</p>}
  </BaseNode>
);

export const TaskNode = ({ id, data, selected }: NodeProps) => (
  <BaseNode id={id} data={data} title={data.label || 'Human Task'} icon={ClipboardList} color="var(--node-task)" selected={selected} type="task">
    <div className="flex flex-col gap-1">
      {data.assignee && <div><strong>Assignee:</strong> {data.assignee}</div>}
      {data.dueDate && <div><strong>Due:</strong> {data.dueDate}</div>}
    </div>
  </BaseNode>
);

export const ApprovalNode = ({ id, data, selected }: NodeProps) => (
  <BaseNode id={id} data={data} title={data.label || 'Approval Step'} icon={CheckCircle2} color="var(--node-approval)" selected={selected} type="approval">
    <div className="flex flex-col gap-1">
      {data.role && <div><strong>Approver:</strong> {data.role}</div>}
      {data.threshold && <div><strong>Threshold:</strong> {data.threshold}%</div>}
    </div>
  </BaseNode>
);

export const AutomatedNode = ({ id, data, selected }: NodeProps) => (
  <BaseNode id={id} data={data} title={data.label || 'Auto Action'} icon={Zap} color="var(--node-automated)" selected={selected} type="automated">
    <div className="flex flex-col gap-1">
      {data.actionId && <div><strong>Action:</strong> {data.actionId}</div>}
    </div>
  </BaseNode>
);

export const EndNode = ({ id, data, selected }: NodeProps) => (
  <BaseNode id={id} data={data} title={data.label || 'End Workflow'} icon={Flag} color="var(--node-end)" selected={selected} type="end">
    {data.message && <p>{data.message}</p>}
  </BaseNode>
);

export const nodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automated: AutomatedNode,
  end: EndNode,
};
