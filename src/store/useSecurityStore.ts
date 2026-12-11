import { create } from 'zustand';
import { useChatStore } from './useChatStore';

interface SecurityState {
  isLocked: boolean;
  activeTarget: string | null;
  unlockOwner: () => void;
  lockGuardrails: () => void;
  lockTarget: () => void;
  setTarget: (target: string) => void;
}

export const useSecurityStore = create<SecurityState>((set) => ({
  isLocked: true,
  activeTarget: null,
  
  unlockOwner: () => set({ isLocked: false }),
  
  lockGuardrails: () => {
    // Trigger reset di ChatStore untuk hapus riwayat lokal
    // Di sini kita reset ke state awal
    useChatStore.setState({ rooms: [{ id: 'default', name: 'General', messages: [] }], currentRoomId: 'default' });
    set({ isLocked: true });
  },
  
  lockTarget: () => set({ activeTarget: null }),
  setTarget: (target) => set({ activeTarget: target }),
}));
