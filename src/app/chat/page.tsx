'use client';
import { useState, useCallback } from 'react';
import { useChatStore } from '@/store/useChatStore';

export default function ChatPage() {
  const { currentRoomId, rooms, addMessage } = useChatStore();
  const [input, setInput] = useState('');
  const currentRoom = rooms.find(r => r.id === currentRoomId);

  const handleSend = useCallback(async () => {
    if (!input.trim() || !currentRoomId) return;
    
    // UI Feedback: Loading state
    const now = Date.now();
    addMessage({ id: now.toString(), role: 'user', content: input, timestamp: now });
    const tempInput = input;
    setInput(''); // Clear input cepat

    try {
        const res = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                roomId: currentRoomId, 
                messages: [...(currentRoom?.messages || []), { role: 'user', content: tempInput }], 
                target: 'default' 
            })
        });

        if (!res.ok) throw new Error(`Backend Error: ${res.status}`);

        const data = await res.json();
        
        // Handle HITL Approval
        if (data.status === 'AWAITING_AUTHORIZATION') {
            addMessage({ id: (now + 2).toString(), role: 'assistant', content: '⚠️ [SECURITY] Action requires Human-in-the-Loop Approval. Awaiting operator input.', timestamp: Date.now() });
            return;
        }

        const assistantNow = Date.now();
        addMessage({ id: assistantNow.toString(), role: 'assistant', content: data.response || 'No response', timestamp: assistantNow });
    } catch (err) {
        addMessage({ id: (now + 3).toString(), role: 'assistant', content: `❌ Error: ${err instanceof Error ? err.message : 'Backend unreachable'}`, timestamp: Date.now() });
    }
  }, [input, currentRoomId, currentRoom?.messages, addMessage]);

  return (
    <div className="flex flex-col h-full">
      <h1 className="text-2xl font-bold mb-4">{currentRoom?.name || 'Chat'}</h1>
      <div className="flex-1 bg-slate-900 p-4 rounded shadow overflow-y-auto mb-4">
        {currentRoom?.messages.map(m => (
            <div key={m.id} className={`mb-2 ${m.role === 'user' ? 'text-blue-400' : 'text-cyan-400'}`}>
                <strong>{m.role}:</strong> {m.content}
            </div>
        ))}
      </div>
      <div className="flex gap-2">
        <input value={input} onChange={(e) => setInput(e.target.value)} className="flex-1 p-2 bg-slate-800 rounded" placeholder="Type prompt..." />
        <button onClick={handleSend} className="bg-cyan-600 px-4 py-2 rounded">Send</button>
      </div>
    </div>
  );
}
