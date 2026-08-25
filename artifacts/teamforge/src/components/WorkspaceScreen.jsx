import React, { useMemo } from 'react';
import { ProjectSummaryCard } from './ProjectSummaryCard';
import { GapAlertBanner } from './GapAlertBanner';
import { CoverageMeter } from './CoverageMeter';
import { TeamMemberList } from './TeamMemberList';
import { RecommendedCandidateWidget } from './RecommendedCandidateWidget';
import { CandidateList } from './CandidateList';
import { calculateCoverage } from '../utils/coverageEngine';
import { rankCandidates } from '../utils/matchingEngine';

export function WorkspaceScreen({ projectInfo, teamMembers, allStudents, onAddMember, onRemoveMember }) {
  
  const coverage = useMemo(() => {
    return calculateCoverage(teamMembers, projectInfo.requiredRoles);
  }, [teamMembers, projectInfo.requiredRoles]);

  const candidates = useMemo(() => {
    return rankCandidates(allStudents, teamMembers, projectInfo);
  }, [allStudents, teamMembers, projectInfo]);

  // If there's a primary gap, find the best candidate that fills it
  const recommendedCandidate = useMemo(() => {
    if (!coverage.primaryGap) return null;
    return candidates.find(c => c.preferredRoles.includes(coverage.primaryGap)) || candidates[0];
  }, [coverage.primaryGap, candidates]);

  return (
    <div className="container mx-auto px-4 sm:px-8 py-8 animate-in slide-in-from-bottom-4 duration-500">
      
      {!coverage.isComplete && coverage.primaryGap && (
        <GapAlertBanner gap={coverage.primaryGap} />
      )}

      {coverage.isComplete && (
        <div className="mb-6 bg-success/15 border border-success/30 text-success-foreground px-4 py-3 rounded-lg flex items-center justify-center gap-2 animate-in fade-in zoom-in-95">
          <span className="text-xl">🎉</span>
          <span className="font-semibold">Team Assembly Complete! You have 100% role coverage.</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 mt-6">
        
        {/* Left Column: Project & Team */}
        <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-6">
          <ProjectSummaryCard projectInfo={projectInfo} />
          
          <div className="bg-card border border-border shadow-sm rounded-xl p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-xl font-bold text-foreground">Current Team</h2>
                <p className="text-sm text-muted-foreground">{teamMembers.length} members assembled</p>
              </div>
              <CoverageMeter coverage={coverage} />
            </div>

            <TeamMemberList 
              members={teamMembers} 
              onRemove={onRemoveMember} 
              rolesByMember={coverage.rolesByMember} 
            />
          </div>
        </div>

        {/* Right Column: Candidates & Recommendations */}
        <div className="lg:col-span-5 xl:col-span-4 flex flex-col gap-6">
          
          {recommendedCandidate && !coverage.isComplete && (
            <RecommendedCandidateWidget 
              candidate={recommendedCandidate} 
              gap={coverage.primaryGap}
              onAdd={() => onAddMember(recommendedCandidate)} 
            />
          )}

          <div className="bg-card border border-border shadow-sm rounded-xl p-6 flex-1 flex flex-col min-h-[400px]">
            <div className="mb-4">
              <h2 className="text-lg font-bold text-foreground">Top Matches</h2>
              <p className="text-sm text-muted-foreground">Scored by skill, availability, and interest</p>
            </div>
            
            <CandidateList 
              candidates={candidates} 
              onAdd={onAddMember}
              requiredRoles={projectInfo.requiredRoles}
            />
          </div>

        </div>
      </div>
    </div>
  );
}
