import { WorkItem } from '../models/WorkItem';

// In-memory mock data
const mockWorkItems: WorkItem[] = [
  { id: 'WP1029384', name: 'Olivia Smith', dateReceived: '2025-09-20', workType: 'Transfer In', status: 'In Progress', product: 'ISA' },
  { id: 'WP2938475', name: 'Liam Johnson', dateReceived: '2025-09-21', workType: 'Transfer In', status: 'Completed', product: 'SIPP' },
  { id: 'WP3847562', name: 'Emma Williams', dateReceived: '2025-09-22', workType: 'Transfer Out', status: 'Pending', product: 'ISA' },
  { id: 'WP4756283', name: 'Noah Brown', dateReceived: '2025-09-23', workType: 'Pension Drawdown', status: 'Completed', product: 'SIPP' },
  { id: 'WP5647382', name: 'Ava Jones', dateReceived: '2025-09-24', workType: 'Pension Drawdown', status: 'In Progress', product: 'ISA' },
  { id: 'WP6574839', name: 'William Garcia', dateReceived: '2025-09-25', workType: 'Transfer Out', status: 'Pending', product: 'SIPP' },
  { id: 'WP7483920', name: 'Sophia Miller', dateReceived: '2025-09-25', workType: 'Transfer In', status: 'Completed', product: 'ISA' },
  { id: 'WP8392017', name: 'James Davis', dateReceived: '2025-09-26', workType: 'Transfer Out', status: 'In Progress', product: 'SIPP' },
  { id: 'WP9201746', name: 'Isabella Martinez', dateReceived: '2025-09-26', workType: 'Transfer In', status: 'Pending', product: 'ISA' },
  { id: 'WP1029385', name: 'Benjamin Rodriguez', dateReceived: '2025-09-27', workType: 'Pension Drawdown', status: 'Completed', product: 'SIPP' },
  { id: 'WP2938476', name: 'Mia Hernandez', dateReceived: '2025-09-27', workType: 'Pension Drawdown', status: 'In Progress', product: 'ISA' },
  { id: 'WP3847563', name: 'Lucas Lopez', dateReceived: '2025-09-28', workType: 'Transfer In', status: 'Pending', product: 'SIPP' },
  { id: 'WP4756284', name: 'Charlotte Gonzalez', dateReceived: '2025-09-28', workType: 'Transfer Out', status: 'Completed', product: 'ISA' },
  { id: 'WP5647383', name: 'Henry Wilson', dateReceived: '2025-09-29', workType: 'Transfer Out', status: 'Pending', product: 'SIPP' },
  { id: 'WP6574840', name: 'Amelia Anderson', dateReceived: '2025-09-29', workType: 'Pension Drawdown', status: 'Completed', product: 'ISA' },
  { id: 'WP7483921', name: 'Elijah Thomas', dateReceived: '2025-09-30', workType: 'Transfer In', status: 'Pending', product: 'SIPP' },
  { id: 'WP8392018', name: 'Harper Taylor', dateReceived: '2025-09-30', workType: 'Transfer In', status: 'In Progress', product: 'ISA' },
  { id: 'WP9201747', name: 'Jack Moore', dateReceived: '2025-10-01', workType: 'Transfer Out', status: 'Completed', product: 'SIPP' },
  { id: 'WP1029386', name: 'Evelyn Jackson', dateReceived: '2025-10-01', workType: 'Pension Drawdown', status: 'In Progress', product: 'ISA' },
  { id: 'WP2938477', name: 'Alexander White', dateReceived: '2025-10-02', workType: 'Pension Drawdown', status: 'Pending', product: 'SIPP' },
];

export class MockWorkItemService {
  static async getAll(): Promise<WorkItem[]> {
    return mockWorkItems;
  }

  static async updateStatus(id: string, status: WorkItem['status']): Promise<void> {
    const item = mockWorkItems.find((w) => w.id === id);
    if (item) item.status = status;
  }
}
