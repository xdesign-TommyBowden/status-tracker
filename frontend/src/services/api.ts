
import { WorkItem } from '../../../backend/src/models/WorkItem';

const API_BASE =
  process.env.NODE_ENV === 'development'
    ? 'http://localhost:4000/api/work-items'
    : '/api/work-items';

export async function fetchWorkItems(): Promise<WorkItem[]> {
  const res = await fetch(API_BASE);
  if (!res.ok) throw new Error('Failed to fetch work items');
  return res.json();
}

export async function updateWorkItemStatus(id: string, status: string): Promise<void> {
  const res = await fetch(API_BASE, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, status }),
  });
  if (!res.ok) throw new Error('Failed to update work item status');
}
