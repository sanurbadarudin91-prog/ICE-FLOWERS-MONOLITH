import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

interface Room {
  id: string;
  name: string;
  messages: Message[];
}

interface ChatState {
  rooms: Room[];
  currentRoomId: string | null;
  addRoom: (name: string) => void;
  switchRoom: (id: string) => void;
  addMessage: (message: Message) => void;
  deleteRoom: (id: string) => void;
}

export const useChatStore = create<ChatState>()(
  persist(
    (set) => ({
      rooms: [{ id: 'default', name: 'General', messages: [] }],
      currentRoomId: 'default',
      addRoom: (name) => set((state) => ({
        rooms: [...state.rooms, { id: Date.now().toString(), name, messages: [] }]
      })),
      switchRoom: (id) => set({ currentRoomId: id }),
      addMessage: (message) => set((state) => ({
        rooms: state.rooms.map((room) =>
          room.id === state.currentRoomId
            ? { ...room, messages: [...room.messages, message] }
            : room
        ),
      })),
      deleteRoom: (id) => set((state) => ({
        rooms: state.rooms.filter((room) => room.id !== id),
        currentRoomId: state.currentRoomId === id ? state.rooms[0]?.id : state.currentRoomId
      })),
    }),
    { name: 'chat-storage' }
  )
);
