import { useRouter } from 'next/router';
import React from 'react';
import dynamic from 'next/dynamic';
const ChatbotAgent = dynamic(() => import('../../components/ChatbotAgent'), { ssr: false });

// Mocked work item timeline data
const mockTimeline = [
  { status: 'Pending', date: '2025-09-20', note: 'Work item created.' },
  { status: 'In Progress', date: '2025-09-22', note: 'Processing started.' },
  { status: 'Completed', date: '2025-09-25', note: 'Work item completed.' },
];

// Mocked work item details
const mockWorkItems = [
  { id: 'WP1029384', name: 'Olivia Smith', dateReceived: '2025-09-20', workType: 'ISA', status: 'In Progress', details: 'ISA transfer for Olivia Smith. Documents received and under review.', timeline: [ { status: 'Pending', date: '2025-09-20', note: 'Work item created.' }, { status: 'In Progress', date: '2025-09-22', note: 'Processing started.' } ] },
  { id: 'WP2938475', name: 'Liam Johnson', dateReceived: '2025-09-21', workType: 'Transfer In', status: 'Completed', details: 'Transfer In for Liam Johnson. All steps completed.', timeline: [ { status: 'Pending', date: '2025-09-21', note: 'Work item created.' }, { status: 'In Progress', date: '2025-09-22', note: 'Processing started.' }, { status: 'Completed', date: '2025-09-24', note: 'Transfer completed.' } ] },
  { id: 'WP3847562', name: 'Emma Williams', dateReceived: '2025-09-22', workType: 'Transfer Out', status: 'Pending', details: 'Transfer Out for Emma Williams. Awaiting documents.', timeline: [ { status: 'Pending', date: '2025-09-22', note: 'Work item created.' } ] },
  { id: 'WP4756283', name: 'Noah Brown', dateReceived: '2025-09-23', workType: 'SIPP', status: 'Completed', details: 'SIPP for Noah Brown. All steps completed.', timeline: [ { status: 'Pending', date: '2025-09-23', note: 'Work item created.' }, { status: 'In Progress', date: '2025-09-24', note: 'Processing started.' }, { status: 'Completed', date: '2025-09-25', note: 'SIPP completed.' } ] },
  { id: 'WP5647382', name: 'Ava Jones', dateReceived: '2025-09-24', workType: 'Pension Drawdown', status: 'In Progress', details: 'Pension Drawdown for Ava Jones. Awaiting approval.', timeline: [ { status: 'Pending', date: '2025-09-24', note: 'Work item created.' }, { status: 'In Progress', date: '2025-09-25', note: 'Processing started.' } ] },
  { id: 'WP6574839', name: 'William Garcia', dateReceived: '2025-09-25', workType: 'ISA', status: 'Pending', details: 'ISA for William Garcia. Awaiting documents.', timeline: [ { status: 'Pending', date: '2025-09-25', note: 'Work item created.' } ] },
  { id: 'WP7483920', name: 'Sophia Miller', dateReceived: '2025-09-25', workType: 'Transfer In', status: 'Completed', details: 'Transfer In for Sophia Miller. All steps completed.', timeline: [ { status: 'Pending', date: '2025-09-25', note: 'Work item created.' }, { status: 'In Progress', date: '2025-09-26', note: 'Processing started.' }, { status: 'Completed', date: '2025-09-27', note: 'Transfer completed.' } ] },
  { id: 'WP8392017', name: 'James Davis', dateReceived: '2025-09-26', workType: 'Transfer Out', status: 'In Progress', details: 'Transfer Out for James Davis. Awaiting approval.', timeline: [ { status: 'Pending', date: '2025-09-26', note: 'Work item created.' }, { status: 'In Progress', date: '2025-09-27', note: 'Processing started.' } ] },
  { id: 'WP9201746', name: 'Isabella Martinez', dateReceived: '2025-09-26', workType: 'SIPP', status: 'Pending', details: 'SIPP for Isabella Martinez. Awaiting documents.', timeline: [ { status: 'Pending', date: '2025-09-26', note: 'Work item created.' } ] },
  { id: 'WP1029385', name: 'Benjamin Rodriguez', dateReceived: '2025-09-27', workType: 'Pension Drawdown', status: 'Completed', details: 'Pension Drawdown for Benjamin Rodriguez. All steps completed.', timeline: [ { status: 'Pending', date: '2025-09-27', note: 'Work item created.' }, { status: 'In Progress', date: '2025-09-28', note: 'Processing started.' }, { status: 'Completed', date: '2025-09-29', note: 'Drawdown completed.' } ] },
  { id: 'WP2938476', name: 'Mia Hernandez', dateReceived: '2025-09-27', workType: 'ISA', status: 'In Progress', details: 'ISA for Mia Hernandez. Documents received and under review.', timeline: [ { status: 'Pending', date: '2025-09-27', note: 'Work item created.' }, { status: 'In Progress', date: '2025-09-28', note: 'Processing started.' } ] },
  { id: 'WP3847563', name: 'Lucas Lopez', dateReceived: '2025-09-28', workType: 'Transfer In', status: 'Pending', details: 'Transfer In for Lucas Lopez. Awaiting documents.', timeline: [ { status: 'Pending', date: '2025-09-28', note: 'Work item created.' } ] },
  { id: 'WP4756284', name: 'Charlotte Gonzalez', dateReceived: '2025-09-28', workType: 'Transfer Out', status: 'Completed', details: 'Transfer Out for Charlotte Gonzalez. All steps completed.', timeline: [ { status: 'Pending', date: '2025-09-28', note: 'Work item created.' }, { status: 'In Progress', date: '2025-09-29', note: 'Processing started.' }, { status: 'Completed', date: '2025-09-30', note: 'Transfer completed.' } ] },
  { id: 'WP5647383', name: 'Henry Wilson', dateReceived: '2025-09-29', workType: 'SIPP', status: 'Pending', details: 'SIPP for Henry Wilson. Awaiting documents.', timeline: [ { status: 'Pending', date: '2025-09-29', note: 'Work item created.' } ] },
  { id: 'WP6574840', name: 'Amelia Anderson', dateReceived: '2025-09-29', workType: 'Pension Drawdown', status: 'Completed', details: 'Pension Drawdown for Amelia Anderson. All steps completed.', timeline: [ { status: 'Pending', date: '2025-09-29', note: 'Work item created.' }, { status: 'In Progress', date: '2025-09-30', note: 'Processing started.' }, { status: 'Completed', date: '2025-10-01', note: 'Drawdown completed.' } ] },
  { id: 'WP7483921', name: 'Elijah Thomas', dateReceived: '2025-09-30', workType: 'ISA', status: 'Pending', details: 'ISA for Elijah Thomas. Awaiting documents.', timeline: [ { status: 'Pending', date: '2025-09-30', note: 'Work item created.' } ] },
  { id: 'WP8392018', name: 'Harper Taylor', dateReceived: '2025-09-30', workType: 'Transfer In', status: 'In Progress', details: 'Transfer In for Harper Taylor. Awaiting approval.', timeline: [ { status: 'Pending', date: '2025-09-30', note: 'Work item created.' }, { status: 'In Progress', date: '2025-10-01', note: 'Processing started.' } ] },
  { id: 'WP9201747', name: 'Jack Moore', dateReceived: '2025-10-01', workType: 'Transfer Out', status: 'Completed', details: 'Transfer Out for Jack Moore. All steps completed.', timeline: [ { status: 'Pending', date: '2025-10-01', note: 'Work item created.' }, { status: 'In Progress', date: '2025-10-02', note: 'Processing started.' }, { status: 'Completed', date: '2025-10-03', note: 'Transfer completed.' } ] },
  { id: 'WP1029386', name: 'Evelyn Jackson', dateReceived: '2025-10-01', workType: 'SIPP', status: 'In Progress', details: 'SIPP for Evelyn Jackson. Documents received and under review.', timeline: [ { status: 'Pending', date: '2025-10-01', note: 'Work item created.' }, { status: 'In Progress', date: '2025-10-02', note: 'Processing started.' } ] },
  { id: 'WP2938477', name: 'Alexander White', dateReceived: '2025-10-02', workType: 'Pension Drawdown', status: 'Pending', details: 'Pension Drawdown for Alexander White. Awaiting documents.', timeline: [ { status: 'Pending', date: '2025-10-02', note: 'Work item created.' } ] },
];

const statusColors = {
  'Pending': '#fbbf24',
  'In Progress': '#6366f1',
  'Completed': '#10b981',
};

const WorkItemDetailPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const found = mockWorkItems.find(w => w.id === id) || mockWorkItems[0]; // fallback for demo
  // Ensure type matches WorkItem (status: WorkItemStatus)
  const workItem = { ...found, status: found.status as 'In Progress' | 'Completed' | 'Pending' };

  // Ensure completed step is present if status is Completed
  let timeline = workItem.timeline;
  if (workItem.status === 'Completed' && !timeline.some(t => t.status === 'Completed')) {
    timeline = [
      ...timeline,
      {
        status: 'Completed',
        date: workItem.dateReceived, // You may want to use a different date if available
        note: 'Work item completed.'
      }
    ];
  }
  // Remove 'In Progress' step if status is Pending
  if (workItem.status === 'Pending') {
    timeline = timeline.filter(t => t.status !== 'In Progress');
  }

  return (
    <>
    <div style={{
      maxWidth: 640,
      margin: '2.5rem auto',
      background: 'rgba(255,255,255,0.98)',
      borderRadius: 22,
      boxShadow: '0 8px 32px 0 rgba(60,72,88,0.13)',
      padding: '2.5rem 2.5rem 2rem 2.5rem',
  fontFamily: "'Montserrat', 'Inter', 'Segoe UI', Arial, sans-serif",
      color: '#1e293b',
      letterSpacing: '0.01em',
    }}>
      <h2 style={{
        color: '#6366f1',
  fontFamily: "'Montserrat', 'Inter', 'Segoe UI', Arial, sans-serif",
        fontWeight: 800,
        fontSize: '2.1rem',
        marginBottom: '1.2rem',
        letterSpacing: '0.03em',
      }}>Work Item Details</h2>
      <div style={{
        marginBottom: '1.7rem',
        background: '#f8fafc',
        borderRadius: 14,
        padding: '1.2rem 1.5rem',
        boxShadow: '0 1px 6px 0 rgba(60,72,88,0.06)',
        fontSize: '1.13rem',
        lineHeight: 1.7,
      }}>
        <div><span style={{ fontWeight: 700, color: '#64748b' }}>Account number:</span> <span style={{ color: '#6366f1', fontWeight: 600 }}>{workItem.id}</span></div>
        <div><span style={{ fontWeight: 700, color: '#64748b' }}>Name:</span> {workItem.name}</div>
        <div><span style={{ fontWeight: 700, color: '#64748b' }}>Work type:</span> {workItem.workType}</div>
        <div><span style={{ fontWeight: 700, color: '#64748b' }}>Date received:</span> {workItem.dateReceived}</div>
        <div><span style={{ fontWeight: 700, color: '#64748b' }}>Status:</span> <span style={{ color: statusColors[workItem.status], fontWeight: 700 }}>{workItem.status}</span></div>
      </div>
      <div style={{ marginBottom: '1.7rem' }}>
        <div style={{ fontWeight: 700, color: '#64748b', marginBottom: 4 }}>Details</div>
        <div style={{ marginTop: '0.3rem', color: '#334155', fontSize: '1.08rem', background: '#f1f5f9', borderRadius: 10, padding: '0.9rem 1.2rem' }}>{workItem.details}</div>
      </div>
      <div>
        <div style={{ fontWeight: 700, color: '#64748b', marginBottom: 8 }}>Status Timeline</div>
        <ul style={{ listStyle: 'none', padding: 0, marginTop: '0.7rem' }}>
          {timeline.map((step, idx) => (
            <li key={idx} style={{ display: 'flex', alignItems: 'center', marginBottom: 22 }}>
              <span style={{
                display: 'inline-block',
                width: 18,
                height: 18,
                borderRadius: '50%',
                background: statusColors[step.status],
                marginRight: 16,
                border: '2.5px solid #e0e7ef',
                boxShadow: '0 1px 4px 0 rgba(60,72,88,0.07)',
              }}></span>
              <div>
                <div style={{ fontWeight: 700, color: statusColors[step.status], fontSize: '1.08rem' }}>{step.status}</div>
                <div style={{ fontSize: '1.01rem', color: '#64748b', marginTop: 2 }}>{step.date} — {step.note}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
    {/* Chatbot agent for this work item */}
    <div style={{ position: 'fixed', bottom: 0, right: 0, zIndex: 2000 }}>
      <ChatbotAgent items={[workItem]} />
    </div>
    </>
  );
};

export default WorkItemDetailPage;
