// src/security/useSecurity.ts
import { useState } from 'react';
export const useSecurity = () => {
  const [status, setStatus] = useState<'locked' | 'unlocked'>('unlocked');
  const lock = async () => {
    await fetch('/api/chat', { method: 'POST', body: JSON.stringify({ message: '/lock-guardrails' }) });
    setStatus('locked');
  };
  return { status, lock };
};
