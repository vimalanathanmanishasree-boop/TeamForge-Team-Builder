import React from 'react';

export function CoverageMeter({ coverage }) {
  const { coveragePercentage, coveredRoles, missingRoles } = coverage;
  
  // Color based on completion
  let barColor = "bg-warning";
  if (coveragePercentage < 50) barColor = "bg-destructive";
  if (coveragePercentage === 100) barColor = "bg-success";

  return (
    <div className="flex flex-col gap-2 min-w-[200px]">
      <div className="flex justify-between items-end text-sm">
        <span className="font-semibold text-foreground">Role Coverage</span>
        <span className="font-bold font-mono">{coveragePercentage}%</span>
      </div>
      
      <div className="h-2.5 w-full bg-secondary rounded-full overflow-hidden border border-border/50">
        <div 
          className={`h-full ${barColor} transition-all duration-700 ease-out`} 
          style={{ width: `${coveragePercentage}%` }}
        />
      </div>
      
      <div className="text-xs text-muted-foreground flex justify-between">
        <span>{coveredRoles.length} Covered</span>
        <span>{missingRoles.length} Missing</span>
      </div>
    </div>
  );
}
