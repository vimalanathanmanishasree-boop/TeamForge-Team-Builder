import React from 'react';
import { AlertTriangle } from 'lucide-react';

export function GapAlertBanner({ gap }) {
  return (
    <div className="mb-6 bg-warning/10 border-l-4 border-warning text-warning-foreground px-4 py-3 rounded-r-lg shadow-sm flex items-start sm:items-center gap-3 animate-in fade-in slide-in-from-top-2">
      <AlertTriangle className="h-5 w-5 mt-0.5 sm:mt-0 flex-shrink-0" />
      <div>
        <span className="font-bold">Critical Role Gap: </span>
        <span>Your team is missing a <span className="font-bold underline decoration-warning/50 underline-offset-2">{gap}</span>. The recommendation engine has prioritized this skill set.</span>
      </div>
    </div>
  );
}
