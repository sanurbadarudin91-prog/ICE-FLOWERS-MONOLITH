import { useChatStore } from '@/store/useChatStore';

export const Sidebar = () => {
  const { rooms, currentRoomId, switchRoom, addRoom } = useChatStore();

  return (
    <nav className="w-64 bg-slate-900 text-white p-6 h-screen flex flex-col">
      <h1 className="text-2xl font-bold mb-8 text-cyan-400">ICE-FLOWERS</h1>
      <button 
        onClick={() => addRoom('New Chat')}
        className="mb-4 w-full bg-cyan-600 p-2 rounded text-sm hover:bg-cyan-700"
      >
        + New Chat
      </button>
      <ul className="space-y-4 flex-1 overflow-y-auto">
        {rooms.map(room => (
          <li key={room.id}>
            <button 
              onClick={() => switchRoom(room.id)}
              className={`block w-full text-left p-2 rounded ${currentRoomId === room.id ? 'bg-slate-800' : 'hover:text-cyan-300'}`}
            >
              {room.name}
            </button>
          </li>
        ))}
      </ul>
      <div className="text-xs text-slate-500 pt-8 border-t border-slate-700">
        v1.0.0-PRO
      </div>
    </nav>
  );
};
