import React from 'react';
import { Plus, User, Star } from 'lucide-react';

export function CandidateCard({ candidate, onAdd, requiredRoles }) {
  const { match } = candidate;
  
  // Highlight if they fill a required role
  const fillsNeededRole = candidate.preferredRoles.some(r => requiredRoles.includes(r));

  return (
    <div className="group relative bg-background border border-border hover:border-primary/50 rounded-lg p-4 transition-all hover:shadow-md flex flex-col gap-3">
      
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground font-bold flex-shrink-0 border border-border">
            {candidate.avatar}
          </div>
          <div>
            <h4 className="font-bold text-sm text-foreground">{candidate.name}</h4>
            <p className="text-xs text-muted-foreground">{candidate.primaryRole}</p>
          </div>
        </div>
        
        <div className="flex flex-col items-end">
          <div className="flex items-center gap-1 bg-primary/10 text-primary px-2 py-1 rounded-md">
            <Star className="h-3 w-3 fill-current" />
            <span className="text-xs font-bold">{match.totalScore}</span>
          </div>
        </div>
      </div>

      <div className="text-xs text-muted-foreground line-clamp-2">
        {candidate.experienceSummary}
      </div>

      {match.matchedSkills.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-1">
          {match.matchedSkills.slice(0, 3).map((skill, i) => (
            <span key={i} className="text-[10px] bg-muted px-1.5 py-0.5 rounded text-muted-foreground border border-border/50">
              {skill}
            </span>
          ))}
          {match.matchedSkills.length > 3 && (
            <span className="text-[10px] text-muted-foreground ml-1">+{match.matchedSkills.length - 3}</span>
          )}
        </div>
      )}

      <div className="mt-2 flex items-center justify-between border-t border-border/50 pt-3">
        <div className="text-xs font-medium flex items-center gap-1.5">
          <span className={`w-2 h-2 rounded-full ${candidate.availability.includes('15+') || candidate.availability.includes('Evenings') ? 'bg-success' : 'bg-warning'}`}></span>
          <span className="text-muted-foreground">{candidate.availability}</span>
        </div>
        <button 
          onClick={onAdd}
          className="bg-secondary hover:bg-primary hover:text-primary-foreground text-secondary-foreground h-7 px-3 text-xs font-semibold rounded-md transition-colors flex items-center gap-1"
        >
          <Plus className="h-3 w-3" />
          <span>Draft</span>
        </button>
      </div>

    </div>
  );
}
