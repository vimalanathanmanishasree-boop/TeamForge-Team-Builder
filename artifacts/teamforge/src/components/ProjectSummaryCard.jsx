import React from 'react';
import { Target, Wrench, Layers } from 'lucide-react';

export function ProjectSummaryCard({ projectInfo }) {
  return (
    <div className="bg-card border border-border shadow-sm rounded-xl p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="bg-primary/20 p-2 rounded-lg">
          <Target className="h-5 w-5 text-primary" />
        </div>
        <h2 className="text-xl font-bold text-foreground">Project Blueprint</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
        <div>
          <div className="flex items-center gap-2 mb-2 text-sm font-semibold text-muted-foreground">
            <Layers className="h-4 w-4" />
            <h3>Required Roles</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {projectInfo.requiredRoles.map((role, i) => (
              <span key={i} className="px-2.5 py-1 bg-secondary text-secondary-foreground text-xs font-medium rounded-md border border-secondary-border/50">
                {role}
              </span>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-2 text-sm font-semibold text-muted-foreground">
            <Wrench className="h-4 w-4" />
            <h3>Target Skills</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {projectInfo.requiredSkills.map((skill, i) => (
              <span key={i} className="px-2.5 py-1 bg-muted text-muted-foreground text-xs font-medium rounded-md border border-muted-border/50">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
      
      <div className="mt-6 pt-4 border-t border-border/50">
        <span className="text-sm text-muted-foreground">Category: </span>
        <span className="text-sm font-medium text-foreground">{projectInfo.projectType}</span>
      </div>
    </div>
  );
}
