import { WorkItem } from '../models/WorkItem';

// In-memory mock data
const mockWorkItems: WorkItem[] = [
  {
    id: '1',
    name: 'Design Homepage',
    dateReceived: '2025-09-20',
    workType: 'Design',
    status: 'In Progress',
  },
  {
    id: '2',
    name: 'Implement Auth',
    dateReceived: '2025-09-21',
    workType: 'Development',
    status: 'Pending',
  },
  {
    id: '3',
    name: 'Write Tests',
    dateReceived: '2025-09-22',
    workType: 'QA',
    status: 'Completed',
  },
  {
    id: '4',
    name: 'Client Review',
    dateReceived: '2025-09-23',
    workType: 'Review',
    status: 'Pending',
  },
  {
    id: '5',
    name: 'Deploy to Production',
    dateReceived: '2025-09-24',
    workType: 'DevOps',
    status: 'In Progress',
  },
  {
    id: '6',
    name: 'Accessibility Audit',
    dateReceived: '2025-09-25',
    workType: 'QA',
    status: 'Completed',
  },
  {
    id: '7',
    name: 'Update Documentation',
    dateReceived: '2025-09-25',
    workType: 'Documentation',
    status: 'Pending',
  },
  {
    id: '8',
    name: 'Refactor Components',
    dateReceived: '2025-09-26',
    workType: 'Development',
    status: 'In Progress',
  },
  {
    id: '9',
    name: 'Performance Tuning',
    dateReceived: '2025-09-26',
    workType: 'Optimization',
    status: 'Completed',
  },
  {
    id: '10',
    name: 'Team Sync',
    dateReceived: '2025-09-27',
    workType: 'Meeting',
    status: 'Pending',
  },
  {
    id: '11',
    name: 'Security Review',
    dateReceived: '2025-09-27',
    workType: 'Security',
    status: 'In Progress',
  },
  {
    id: '12',
    name: 'API Integration',
    dateReceived: '2025-09-28',
    workType: 'Development',
    status: 'Completed',
  },
  {
    id: '13',
    name: 'User Feedback Analysis',
    dateReceived: '2025-09-28',
    workType: 'Research',
    status: 'Pending',
  },
  {
    id: '14',
    name: 'Sprint Planning',
    dateReceived: '2025-09-29',
    workType: 'Meeting',
    status: 'Completed',
  },
  {
    id: '15',
    name: 'Mobile UI Polish',
    dateReceived: '2025-09-29',
    workType: 'Design',
    status: 'In Progress',
  },
  {
    id: '16',
    name: 'Database Migration',
    dateReceived: '2025-09-30',
    workType: 'DevOps',
    status: 'Pending',
  },
  {
    id: '17',
    name: 'SEO Optimization',
    dateReceived: '2025-09-30',
    workType: 'Marketing',
    status: 'Completed',
  },
  {
    id: '18',
    name: 'Legal Compliance Check',
    dateReceived: '2025-10-01',
    workType: 'Legal',
    status: 'Pending',
  },
  {
    id: '19',
    name: 'Incident Response Drill',
    dateReceived: '2025-10-01',
    workType: 'Security',
    status: 'In Progress',
  },
  {
    id: '20',
    name: 'Customer Demo',
    dateReceived: '2025-10-02',
    workType: 'Sales',
    status: 'Completed',
  },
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
