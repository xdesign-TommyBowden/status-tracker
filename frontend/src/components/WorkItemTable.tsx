

import React from 'react';
import { WorkItem } from '../../../backend/src/models/WorkItem';
import styles from './WorkItemTable.module.css';

interface WorkItemTableProps {
  items: WorkItem[];
}

const statusColorClass = (status: WorkItem['status']) => {
  switch (status) {
    case 'Completed':
      return styles.statusCompleted;
    case 'In Progress':
      return styles.statusInProgress;
    case 'Pending':
    default:
      return styles.statusPending;
  }
};

export const WorkItemTable: React.FC<WorkItemTableProps> = ({ items }) => (
  <table className={styles.table}>
    <thead>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Date Received</th>
        <th>Work Type</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody>
      {items.map(item => (
        <tr key={item.id}>
          <td>{item.id}</td>
          <td>{item.name}</td>
          <td>{item.dateReceived}</td>
          <td>{item.workType}</td>
          <td>
            <span className={styles.statusCell}>
              <span className={statusColorClass(item.status)} />
              {item.status}
            </span>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);
export default WorkItemTable;
