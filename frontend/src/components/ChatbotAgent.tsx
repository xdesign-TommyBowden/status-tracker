import React, { useState, useImperativeHandle, forwardRef, useRef, useEffect } from 'react';
import styles from './ChatbotAgent.module.css';
import { WorkItem } from '../../../backend/src/models/WorkItem';

interface ChatbotAgentProps {
  items: WorkItem[];
  onResult?: (matched: WorkItem[]) => void;
}


// Helper: fuzzy match
function fuzzyIncludes(hay: string, needle: string) {
  return hay.toLowerCase().includes(needle.toLowerCase());
}

// Helper: extract keywords from natural language
function extractKeywords(query: string) {
  // Remove common stopwords and split
  const stopwords = ['show', 'me', 'all', 'the', 'of', 'to', 'for', 'find', 'list', 'tasks', 'items', 'work', 'item', 'is', 'are', 'with', 'that', 'which', 'a', 'an', 'on', 'in', 'by', 'status', 'type', 'named', 'called', 'about', 'please'];
  return query
    .toLowerCase()
    .replace(/[?.,!]/g, '')
    .split(/\s+/)
    .filter(word => word && !stopwords.includes(word));
}

const getWorkItemMatches = (items: WorkItem[], query: string): WorkItem[] => {
  const keywords = extractKeywords(query);
  if (keywords.length === 0) return [];

  // Try to match by status
  const statusOptions = ['completed', 'pending', 'in progress'];
  const statusKeyword = keywords.find(k => statusOptions.includes(k));
  if (statusKeyword) {
    return items.filter(i => i.status.toLowerCase() === statusKeyword);
  }

  // Try to match by account number (id)
  for (const k of keywords) {
    // Remove non-alphanumeric for loose matching (e.g., "WP1029384" or "1029384")
    const normK = k.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
    const byId = items.filter(i => {
      const normId = i.id.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
      return normId.includes(normK);
    });
    if (byId.length > 0) return byId;
  }

  // Try to match by workType
  for (const k of keywords) {
    const byType = items.filter(i => fuzzyIncludes(i.workType, k));
    if (byType.length > 0) return byType;
  }

  // Try to match by name
  for (const k of keywords) {
    const byName = items.filter(i => fuzzyIncludes(i.name, k));
    if (byName.length > 0) return byName;
  }

  // Fallback: fuzzy match any field
  for (const k of keywords) {
    const byAny = items.filter(i =>
      fuzzyIncludes(i.id, k) ||
      fuzzyIncludes(i.name, k) ||
      fuzzyIncludes(i.workType, k) ||
      fuzzyIncludes(i.status, k)
    );
    if (byAny.length > 0) return byAny;
  }

  return [];
};

const getWorkItemInfo = (items: WorkItem[], query: string) => {
  // If only one item, allow context-aware Q&A
  if (items.length === 1) {
    const item = items[0];
    const q = query.toLowerCase();
    // Work type question
    if (/work type|type of work|what.*type/i.test(q)) {
      return `The work type is ${item.workType}.`;
    }
    // Status question
    if (/status|current status|what.*status/i.test(q)) {
      return `The current status is ${item.status}.`;
    }
    // Account number
    if (/account number|account|number/i.test(q)) {
      return `The account number is ${item.id}.`;
    }
    // Name
    if (/name|who.*for|who.*is/i.test(q)) {
      return `This work item is for ${item.name}.`;
    }
    // Date received
    if (/date received|when.*received|received on/i.test(q)) {
      return `This work item was received on ${item.dateReceived}.`;
    }
    // How many days in pending
    if (/how many days.*pending|pending.*how long|long.*pending/i.test(q)) {
      // Find the pending step
      const pendingStep = (item as any).timeline?.find?.((t: any) => t.status === 'Pending');
      let pendingDate = pendingStep?.date || item.dateReceived;
      let now = new Date();
      let start = new Date(pendingDate);
      let days = Math.max(0, Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)));
      if (item.status !== 'Pending') {
        // If not currently pending, try to find how long it was pending
        const inProgressStep = (item as any).timeline?.find?.((t: any) => t.status === 'In Progress');
        if (inProgressStep) {
          let end = new Date(inProgressStep.date);
          days = Math.max(0, Math.floor((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)));
        }
      }
      if (days === 0) {
        return 'This work item was in "Pending" for less than a day.';
      }
      return `This work item was in "Pending" for ${days} day${days === 1 ? '' : 's'}.`;
    }
    // Timeline
    if (/timeline|history|steps|progress/i.test(q)) {
      const timeline = (item as any).timeline;
      if (timeline && timeline.length > 0) {
        return timeline.map((t: any) => `${t.status} on ${t.date}: ${t.note}`).join('\n');
      }
    }
  }
  // Default: fallback to matching logic
  const matches = getWorkItemMatches(items, query);
  if (matches.length > 0) {
    return matches.map(i => `${i.name} (${i.workType}) received on ${i.dateReceived} is currently ${i.status}.`).join('\n');
  }
  return "Sorry, I couldn't find any work item matching that status or name.";
};


const ChatbotAgent = forwardRef(({ items, onResult }: ChatbotAgentProps, ref) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ from: 'user' | 'bot'; text: string }[]>([]);
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  // Focus input when chat window opens
  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus();
    }
  }, [open]);

  useImperativeHandle(ref, () => ({
    ask: (query: string) => {
      const matches = getWorkItemMatches(items, query);
      if (onResult) onResult(matches);
      return getWorkItemInfo(items, query);
    }
  }));

  const handleSend = () => {
    if (!input.trim()) return;
  const userMsg: { from: 'user' | 'bot'; text: string } = { from: 'user', text: input };
    const matches = getWorkItemMatches(items, input);
    if (onResult) onResult(matches);
    const answer = getWorkItemInfo(items, input);
  const botMsg: { from: 'user' | 'bot'; text: string } = { from: 'bot', text: answer };
    setMessages(msgs => [...msgs, userMsg, botMsg]);
    setInput('');
  };

  // Floating button with chat icon
  return (
    <>
      <button
        className={styles.fab}
        aria-label="Open chatbot"
        onClick={() => setOpen(true)}
        style={{ display: open ? 'none' : 'flex' }}
      >
        {/* Scone SVG icon */}
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="16" cy="24" rx="12" ry="6" fill="#facc15" stroke="#eab308" strokeWidth="2"/>
          <ellipse cx="16" cy="16" rx="10" ry="7" fill="#fde68a" stroke="#eab308" strokeWidth="2"/>
          <ellipse cx="16" cy="10" rx="7" ry="5" fill="#fff7ed" stroke="#eab308" strokeWidth="2"/>
          <circle cx="13" cy="15" r="1" fill="#eab308"/>
          <circle cx="19" cy="13" r="1" fill="#eab308"/>
          <circle cx="16" cy="18" r="1" fill="#eab308"/>
        </svg>
      </button>
      <div
        className={
          open
            ? `${styles.chatbotModal} ${styles.chatbotModalOpen}`
            : styles.chatbotModal
        }
        style={{ display: open ? 'flex' : 'none' }}
      >
        <div className={styles.chatbotHeader}>
          <span>Scone-Bot</span>
          <button className={styles.closeBtn} onClick={() => setOpen(false)} aria-label="Close chatbot">×</button>
        </div>
        <div className={styles.chatbotBox}>
          <div className={styles.chatWindow} style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
            <div
              className={styles.botMsg}
              style={{ alignSelf: 'flex-start', opacity: 0.85, fontStyle: 'italic', marginBottom: '0.7rem' }}
            >
              Hi! I’m Scone-Bot. Ask me about any work item status or type.
            </div>
            {messages.map((m, i) => (
              <div
                key={i}
                className={m.from === 'user' ? styles.userMsg : styles.botMsg}
                style={{ alignSelf: m.from === 'user' ? 'flex-end' : 'flex-start' }}
              >
                {m.text}
              </div>
            ))}
          </div>
          <div className={styles.inputRow}>
            <input
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder="Ask about a status or work item..."
            />
            <button onClick={handleSend}>Send</button>
          </div>
        </div>
      </div>
    </>
  );
});

export default ChatbotAgent;
