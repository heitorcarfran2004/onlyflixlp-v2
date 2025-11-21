'use client';

import { Button } from '@/components/ui/button';

interface AgeGateProps {
  onConfirm: () => void;
}

export function AgeGate({ onConfirm }: AgeGateProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white p-4">
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">
          Você é maior de 18 anos?
        </h1>
        <Button
          onClick={onConfirm}
          size="lg"
          className="h-14 px-12 text-lg w-full max-w-sm uppercase font-bold"
        >
          Sim, sou maior de 18 anos
        </Button>
      </div>
    </div>
  );
}
