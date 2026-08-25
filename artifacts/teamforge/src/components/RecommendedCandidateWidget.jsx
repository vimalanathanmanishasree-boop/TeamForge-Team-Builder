import React from 'react';
import { Zap, Plus, CheckCircle2 } from 'lucide-react';

export function RecommendedCandidateWidget({ candidate, gap, onAdd }) {
  if (!candidate) return null;

  return (
    <div className="bg-gradient-to-br from-primary/10 to-transparent border border-primary/30 rounded-xl p-5 shadow-sm relative overflow-hidden">
      <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
      
      <div className="flex items-center gap-2 mb-4">
        <Zap className="h-4 w-4 text-primary fill-current" />
        <h3 className="text-sm font-bold text-primary uppercase tracking-wider">Top Pick for {gap}</h3>
      </div>

      <div className="flex items-center gap-4 mb-4">
        <div className="h-12 w-12 rounded-full bg-background flex items-center justify-center text-foreground font-bold border-2 border-primary/50 shadow-sm shadow-primary/20">
          {candidate.avatar}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-bold text-base text-foreground truncate">{candidate.name}</h4>
          <p className="text-xs text-muted-foreground truncate">{candidate.experienceLevel} • {candidate.primaryRole}</p>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-xl font-black text-foreground">{candidate.match.totalScore}</span>
          <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold">Match</span>
        </div>
      </div>

      <div className="mb-4">
        <div className="text-xs text-muted-foreground/80 mb-1.5 flex items-center gap-1">
          <CheckCircle2 className="h-3 w-3 text-success" />
          <span>Key matching skills:</span>
        </div>
        <div className="flex flex-wrap gap-1">
          {candidate.match.matchedSkills.slice(0, 4).map((skill, i) => (
            <span key={i} className="text-[10px] bg-background px-1.5 py-0.5 rounded text-foreground border border-border shadow-sm">
              {skill}
            </span>
          ))}
        </div>
      </div>

      <button 
        onClick={onAdd}
        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm shadow-sm"
      >
        <Plus className="h-4 w-4" />
        <span>Draft to Team</span>
      </button>
    </div>
  );
}
