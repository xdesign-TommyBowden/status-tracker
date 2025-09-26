

import React, { useState } from 'react';
import Link from 'next/link';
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

export const WorkItemTable: React.FC<WorkItemTableProps> = ({ items }) => {
  const [sortBy, setSortBy] = useState<'name' | 'status' | 'date' | 'workType' | 'product' | null>('name');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const handleSort = (col: 'name' | 'status' | 'date' | 'workType' | 'product') => {
    if (sortBy === col) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(col);
      setSortDir('asc');
    }
  };

  const sorted = [...items];
  if (sortBy) {
    sorted.sort((a, b) => {
      let vA, vB;
      if (sortBy === 'name') {
        vA = a.name.toLowerCase();
        vB = b.name.toLowerCase();
  } else if (sortBy === 'status') {
        // Custom order: In Progress < Pending < Completed
        const order = { 'In Progress': 1, 'Pending': 2, 'Completed': 3 };
        vA = order[a.status] || 99;
        vB = order[b.status] || 99;
      } else if (sortBy === 'product') {
        vA = a.product;
        vB = b.product;
      } else if (sortBy === 'workType') {
        vA = a.workType.toLowerCase();
        vB = b.workType.toLowerCase();
      } else if (sortBy === 'date') {
        vA = a.dateReceived;
        vB = b.dateReceived;
      }
      if (vA < vB) return sortDir === 'asc' ? -1 : 1;
      if (vA > vB) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
  }

  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>Account number</th>
          <th style={{ cursor: 'pointer', fontWeight: 400, position: 'relative' }} onClick={() => handleSort('name')}>
            <span style={{ paddingRight: '1.1em' }}>Name</span>
            {sortBy === 'name' && (
              <span style={{ position: 'absolute', right: '0.5em', top: '50%', transform: 'translateY(-50%)', fontSize: '1em' }}>
                {sortDir === 'asc' ? '▲' : '▼'}
              </span>
            )}
          </th>
          <th style={{ cursor: 'pointer', fontWeight: 400, position: 'relative' }} onClick={() => handleSort('date')}>
            <span style={{ paddingRight: '1.1em' }}>Date Received</span>
            {sortBy === 'date' && (
              <span style={{ position: 'absolute', right: '0.5em', top: '50%', transform: 'translateY(-50%)', fontSize: '1em' }}>
                {sortDir === 'asc' ? '▲' : '▼'}
              </span>
            )}
          </th>
          <th style={{ cursor: 'pointer', fontWeight: 400, position: 'relative' }} onClick={() => handleSort('product')}>
            <span style={{ paddingRight: '1.1em' }}>Product</span>
            {sortBy === 'product' && (
              <span style={{ position: 'absolute', right: '0.5em', top: '50%', transform: 'translateY(-50%)', fontSize: '1em' }}>
                {sortDir === 'asc' ? '▲' : '▼'}
              </span>
            )}
          </th>
          <th style={{ cursor: 'pointer', fontWeight: 400, position: 'relative' }} onClick={() => handleSort('workType')}>
            <span style={{ paddingRight: '1.1em' }}>Work Type</span>
            {sortBy === 'workType' && (
              <span style={{ position: 'absolute', right: '0.5em', top: '50%', transform: 'translateY(-50%)', fontSize: '1em' }}>
                {sortDir === 'asc' ? '▲' : '▼'}
              </span>
            )}
          </th>
          <th style={{ cursor: 'pointer', fontWeight: 400, position: 'relative' }} onClick={() => handleSort('status')}>
            <span style={{ paddingRight: '1.1em' }}>Status</span>
            {sortBy === 'status' && (
              <span style={{ position: 'absolute', right: '0.5em', top: '50%', transform: 'translateY(-50%)', fontSize: '1em' }}>
                {sortDir === 'asc' ? '▲' : '▼'}
              </span>
            )}
          </th>
        </tr>
      </thead>
      <tbody>
        {sorted.map(item => (
          <Link href={`/work-item/${item.id}`} key={item.id} legacyBehavior>
            <tr tabIndex={0} style={{ outline: 'none' }}>
              <td style={{ color: '#6366f1', textDecoration: 'underline', fontWeight: 500 }}>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.dateReceived}</td>
              <td>{item.product}</td>
              <td>{item.workType}</td>
              <td>
                <span className={styles.statusCell}>
                  <span className={statusColorClass(item.status)} />
                  {item.status}
                </span>
              </td>
            </tr>
          </Link>
        ))}
      </tbody>
    </table>
  );
};
export default WorkItemTable;
