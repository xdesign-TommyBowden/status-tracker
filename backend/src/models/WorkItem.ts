export type WorkItemStatus = 'In Progress' | 'Completed' | 'Pending';

export interface WorkItem {
  id: string;
  name: string;
  dateReceived: string; // ISO date string
  workType: string;
  status: WorkItemStatus;
  product: 'ISA' | 'SIPP';
}
