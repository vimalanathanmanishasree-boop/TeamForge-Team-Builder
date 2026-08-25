import React from 'react';
import { Trash2, ShieldCheck } from 'lucide-react';

export function TeamMemberList({ members, onRemove, rolesByMember }) {
  
  if (members.length === 0) {
    return (
      <div className="text-center py-12 border-2 border-dashed border-border rounded-lg bg-muted/20">
        <div className="text-muted-foreground mb-2">Team is empty</div>
        <p className="text-sm text-muted-foreground/70">Draft candidates from the right to build your team.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {members.map(member => {
        const coveredRoles = rolesByMember[member.id] || [];
        
        return (
          <div key={member.id} className="relative bg-background border border-border rounded-lg p-4 flex flex-col gap-3 group animate-in fade-in zoom-in-95 duration-300">
            <button 
              onClick={() => onRemove(member.id)}
              className="absolute top-3 right-3 text-muted-foreground hover:text-destructive transition-colors opacity-0 group-hover:opacity-100 p-1 bg-background rounded-md"
              title="Remove from team"
            >
              <Trash2 className="h-4 w-4" />
            </button>
            
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg border border-primary/20">
                {member.avatar}
              </div>
              <div>
                <h4 className="font-bold text-foreground">{member.name}</h4>
                <p className="text-xs text-muted-foreground">{member.primaryRole}</p>
              </div>
            </div>

            {coveredRoles.length > 0 && (
              <div className="mt-1 pt-3 border-t border-border/50">
                <div className="text-xs font-semibold text-muted-foreground mb-1.5 flex items-center gap-1">
                  <ShieldCheck className="h-3 w-3 text-success" />
                  <span>Covering roles:</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {coveredRoles.map((role, i) => (
                    <span key={i} className="text-[10px] uppercase font-bold tracking-wider bg-success/10 text-success px-2 py-0.5 rounded-full border border-success/20">
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
