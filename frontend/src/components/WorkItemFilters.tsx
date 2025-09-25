
import React from 'react';
import styles from './WorkItemFilters.module.css';

interface WorkItemFiltersProps {
  status: string;
  name: string;
  workType: string;
  dateReceived: string;
  onChange: (field: string, value: string) => void;
}

export const WorkItemFilters: React.FC<WorkItemFiltersProps> = ({ status, name, workType, dateReceived, onChange }) => (
  <div className={styles.filters}>
    <label>
      Status:
      <select value={status} onChange={e => onChange('status', e.target.value)}>
        <option value="">All</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
        <option value="Pending">Pending</option>
      </select>
    </label>
    <label>
      Name:
      <input value={name} onChange={e => onChange('name', e.target.value)} />
    </label>
    <label>
      Work Type:
      <input value={workType} onChange={e => onChange('workType', e.target.value)} />
    </label>
    <label>
      Date Received:
      <input type="date" value={dateReceived} onChange={e => onChange('dateReceived', e.target.value)} />
    </label>
  </div>
);
export default WorkItemFilters;
