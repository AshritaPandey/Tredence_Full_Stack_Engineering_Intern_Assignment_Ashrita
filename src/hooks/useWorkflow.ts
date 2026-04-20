import { useCallback } from 'react';
import { useReactFlow } from 'reactflow';
import { useWorkflowStore } from '../store/workflowStore';
import type { WorkflowNode } from '../types/workflowTypes';

export const useWorkflow = () => {
  const reactFlowInstance = useReactFlow();
  const { 
    nodes, 
    edges, 
    addNode, 
    deleteElements, 
    loadTemplate, 
    exportWorkflow,
    validateWorkflow 
  } = useWorkflowStore();

  const handleAddNode = useCallback((type: string, position: { x: number, y: number }) => {
    const newNode: WorkflowNode = {
      id: `${type}_${Math.random().toString(36).substr(2, 9)}`,
      type,
      position,
      data: { 
        label: `New ${type.charAt(0).toUpperCase() + type.slice(1)}`, 
        type: type as any 
      },
    };
    addNode(newNode);
  }, [addNode]);

  const handleDeleteNode = useCallback((nodeId: string) => {
    const nodeToDelete = nodes.find(n => n.id === nodeId);
    if (nodeToDelete) {
      deleteElements([nodeToDelete], []);
    }
  }, [nodes, deleteElements]);

  const resetCanvas = useCallback(() => {
    reactFlowInstance.setNodes([]);
    reactFlowInstance.setEdges([]);
    validateWorkflow();
  }, [reactFlowInstance, validateWorkflow]);

  return {
    nodes,
    edges,
    addNode: handleAddNode,
    deleteNode: handleDeleteNode,
    loadTemplate,
    exportWorkflow,
    resetCanvas,
    validateWorkflow
  };
};
