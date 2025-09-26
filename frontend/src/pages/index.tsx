import React, { useEffect, useState, useRef } from 'react';
import WorkItemTable from '../components/WorkItemTable';
import WorkItemFilters from '../components/WorkItemFilters';
import ErrorAlert from '../components/ErrorAlert';
import ChatbotAgent from '../components/ChatbotAgent';
import { fetchWorkItems } from '../services/api';
import { subscribeToWorkItemUpdates } from '../services/realtime';
import { WorkItem } from '../../../backend/src/models/WorkItem';

const MainPage: React.FC = () => {
  const [items, setItems] = useState<WorkItem[]>([]);
  const [filtered, setFiltered] = useState<WorkItem[]>([]);
  const [status, setStatus] = useState('');
  const [name, setName] = useState('');
  const [workType, setWorkType] = useState('');
  const [dateReceived, setDateReceived] = useState('');
  const [error, setError] = useState('');

  const filterItems = (all: WorkItem[]) => {
    let result = all;
    if (status) result = result.filter(i => i.status === status);
    if (name) result = result.filter(i => i.name.toLowerCase().includes(name.toLowerCase()));
    if (workType) result = result.filter(i => i.workType.toLowerCase().includes(workType.toLowerCase()));
    if (dateReceived) result = result.filter(i => i.dateReceived.startsWith(dateReceived));
    setFiltered(result);
  };

  useEffect(() => {
    fetchWorkItems()
      .then(data => {
        setItems(data);
        filterItems(data);
      })
      .catch(e => setError(e.message));
    subscribeToWorkItemUpdates(() => {
      fetchWorkItems().then(data => {
        setItems(data);
        filterItems(data);
      });
    });
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    filterItems(items);
    // eslint-disable-next-line
  }, [status, name, workType, dateReceived]);

  const handleFilterChange = (field: string, value: string) => {
    if (field === 'status') setStatus(value);
    if (field === 'name') setName(value);
    if (field === 'workType') setWorkType(value);
    if (field === 'dateReceived') setDateReceived(value);
  };

  const titleStyle: React.CSSProperties = {
  fontFamily: "'Montserrat', 'Inter', 'Segoe UI', Arial, sans-serif",
    fontWeight: 900,
    fontSize: '2.2rem',
    letterSpacing: '0.04em',
    color: '#1e293b',
    margin: '2.5rem auto 1.5rem auto',
    textAlign: 'center',
    textShadow: '0 2px 12px rgba(60,72,88,0.08)',
  };
  // Ref for chatbot agent
  const chatbotRef = useRef<any>(null);

  // Handler to update table with agent result
  const handleAgentResult = (matched: WorkItem[]) => {
    if (matched && matched.length > 0) {
      setFiltered(matched);
    }
  };

  const statusCounts = items.reduce<{ [key: string]: number }>((acc, item) => {
    acc[item.status] = (acc[item.status] || 0) + 1;
    return acc;
  }, {});
  const statusShortcuts = [
    { label: 'In Progress', value: 'In Progress', color: '#facc15', count: statusCounts['In Progress'] || 0 },
    { label: 'Pending', value: 'Pending', color: '#cbd5e1', count: statusCounts['Pending'] || 0 },
    { label: 'Completed', value: 'Completed', color: '#22c55e', count: statusCounts['Completed'] || 0 },
  ];

  return (
    <div>
      <h1 style={titleStyle}>Work Item Status Tracker</h1>
      {error && <ErrorAlert message={error} />}
      <WorkItemFilters
        status={status}
        name={name}
        workType={workType}
        dateReceived={dateReceived}
        onChange={handleFilterChange}
      />
      <div style={{ display: 'flex', justifyContent: 'center', gap: '2.2rem', margin: '2.2rem 0 1.2rem 0' }}>
        {statusShortcuts.map(s => (
          <button
            key={s.value}
            onClick={() => setStatus(status === s.value ? '' : s.value)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: status === s.value ? '#fff' : '#f8fafc',
              color: status === s.value ? '#1e293b' : '#64748b',
              border: status === s.value ? `2.5px solid ${s.color}` : '2px solid #e0e7ef',
              borderRadius: 22,
              fontWeight: 700,
              fontFamily: "'Montserrat', 'Inter', 'Segoe UI', Arial, sans-serif",
              fontSize: '1.25rem',
              padding: '1.2rem 2.6rem 1.2rem 1.3rem',
              minWidth: 260,
              minHeight: 80,
              boxShadow: status === s.value ? '0 4px 24px 0 rgba(60,72,88,0.13)' : '0 1.5px 8px 0 rgba(60,72,88,0.06)',
              cursor: 'pointer',
              outline: 'none',
              transition: 'all 0.18s',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <span style={{
              display: 'inline-block',
              width: 8,
              height: 48,
              borderRadius: 6,
              background: s.color,
              marginRight: 18,
              boxShadow: status === s.value ? `0 0 0 2px ${s.color}` : 'none',
              transition: 'box-shadow 0.18s',
            }} />
            <span style={{ flex: 1, textAlign: 'left' }}>{s.label}</span>
            <span style={{
              marginLeft: 'auto',
              fontSize: '1.45rem',
              fontWeight: 800,
              color: status === s.value ? '#1e293b' : '#64748b',
              background: '#f1f5f9',
              borderRadius: 12,
              padding: '0.3rem 1.1rem',
              minWidth: 36,
              textAlign: 'center',
              boxShadow: '0 1px 4px 0 rgba(60,72,88,0.07)',
              transition: 'background 0.18s',
            }}>{s.count}</span>
          </button>
        ))}
      </div>
      <WorkItemTable items={filtered} />
      <ChatbotAgent ref={chatbotRef} items={items} onResult={handleAgentResult} />
    </div>
  );
};

export default MainPage;
