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
    fontFamily: 'Montserrat, Inter, Segoe UI, Arial, sans-serif',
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
      <WorkItemTable items={filtered} />
      <ChatbotAgent ref={chatbotRef} items={items} onResult={handleAgentResult} />
    </div>
  );
};

export default MainPage;
