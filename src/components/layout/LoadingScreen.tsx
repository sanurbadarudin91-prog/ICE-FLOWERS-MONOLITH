import React from 'react';
import Image from 'next/image';

export const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-slate-950 z-50">
      <div className="animate-pulse flex flex-col items-center">
        <Image 
          src="/assets/logo.svg" 
          alt="ICE-FLOWERS Logo" 
          width={128} 
          height={128} 
          className="mb-4 object-contain" 
        />
        <div className="text-cyan-400 font-mono tracking-widest text-sm uppercase">Initializing System...</div>
      </div>
    </div>
  );
};
