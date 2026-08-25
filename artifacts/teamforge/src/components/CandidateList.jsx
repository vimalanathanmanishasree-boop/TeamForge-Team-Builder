import React from 'react';
import { CandidateCard } from './CandidateCard';

export function CandidateList({ candidates, onAdd, requiredRoles }) {
  // Show top 6 candidates
  const displayCandidates = candidates.slice(0, 6);

  if (candidates.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-muted-foreground">
        <p>No more candidates available.</p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto pr-2 space-y-4">
      {displayCandidates.map(candidate => (
        <CandidateCard 
          key={candidate.id} 
          candidate={candidate} 
          onAdd={() => onAdd(candidate)}
          requiredRoles={requiredRoles}
        />
      ))}
    </div>
  );
}
