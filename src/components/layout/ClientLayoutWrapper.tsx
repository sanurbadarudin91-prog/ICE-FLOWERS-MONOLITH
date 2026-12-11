'use client';
import { useState, useEffect } from 'react';
import { Sidebar } from "@/components/layout/Sidebar";
import { LoadingScreen } from "@/components/layout/LoadingScreen";
import { useSecurityStore } from "@/store/useSecurityStore";

export default function ClientLayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isLoading, setIsLoading] = useState(true);
  const { isLocked } = useSecurityStore();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {isLoading && <LoadingScreen />}
      
      {/* Security Status Bar */}
      <div className={`fixed top-0 right-0 p-2 text-xs font-mono z-40 ${isLocked ? 'text-red-500' : 'text-cyan-400'}`}>
        STATUS: {isLocked ? 'LOCKED' : 'UNLOCKED'}
      </div>

      <Sidebar />
      <main className="flex-1 p-8 overflow-y-auto">{children}</main>
    </>
  );
}
