import React, { useState, useImperativeHandle, forwardRef } from 'react';
import styles from './ChatbotAgent.module.css';
import { WorkItem } from '../../../backend/src/models/WorkItem';

interface ChatbotAgentProps {
  items: WorkItem[];
  onResult?: (matched: WorkItem[]) => void;
}

const getWorkItemMatches = (items: WorkItem[], query: string): WorkItem[] => {
  const lower = query.toLowerCase();
  const byStatus = items.filter(i => i.status.toLowerCase() === lower);
  if (byStatus.length > 0) return byStatus;
  const byName = items.filter(i => i.name.toLowerCase().includes(lower));
  if (byName.length > 0) return byName;
  return [];
};

const getWorkItemInfo = (items: WorkItem[], query: string) => {
  const matches = getWorkItemMatches(items, query);
  if (matches.length > 0) {
    return matches.map(i => `${i.name} (${i.workType}) received on ${i.dateReceived} is currently ${i.status}.`).join('\n');
  }
  return "Sorry, I couldn't find any work item matching that status or name.";
};

const ChatbotAgent = forwardRef(({ items, onResult }: ChatbotAgentProps, ref) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ from: 'user' | 'bot'; text: string }[]>([]);

  useImperativeHandle(ref, () => ({
    ask: (query: string) => {
      const matches = getWorkItemMatches(items, query);
      if (onResult) onResult(matches);
      return getWorkItemInfo(items, query);
    }
  }));

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages(msgs => [...msgs, { from: 'user', text: input }]);
    const matches = getWorkItemMatches(items, input);
    if (onResult) onResult(matches);
    const answer = getWorkItemInfo(items, input);
    setMessages(msgs => [...msgs, { from: 'user', text: input }, { from: 'bot', text: answer }]);
    setInput('');
  };

  return (
    <div className={styles.chatbotBox}>
      <div className={styles.chatWindow}>
        {messages.map((m, i) => (
          <div key={i} className={m.from === 'user' ? styles.userMsg : styles.botMsg}>{m.text}</div>
        ))}
      </div>
      <div className={styles.inputRow}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSend()}
          placeholder="Ask about a status or work item..."
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
});

export default ChatbotAgent;
