import React, { useState, useEffect } from 'react';
import { extractProjectDetails } from './services/aiService';
import studentsData from './data/students.json';
import { Header } from './components/Header';
import { ProjectInputScreen } from './components/ProjectInputScreen';
import { WorkspaceScreen } from './components/WorkspaceScreen';

function App() {
  const [appState, setAppState] = useState('input'); // 'input', 'processing', 'workspace'
  const [projectInfo, setProjectInfo] = useState(null);
  const [teamMembers, setTeamMembers] = useState([]);
  
  const allStudents = studentsData;

  const handleProjectSubmit = async (prompt) => {
    setAppState('processing');
    try {
      const details = await extractProjectDetails(prompt);
      setProjectInfo(details);
      
      // Setup demo state if "AI Study Assistant" is detected
      // The prompt asks to "begin with a strong but incomplete team so removing the UI/UX contributor shows a clear gap"
      // Let's seed initial members for AI Study Assistant.
      if (details.projectType === "Education Technology" && details.requiredRoles.includes("UI/UX Designer")) {
        const initialIds = ["1", "2", "3", "4"]; // Frontend, Backend, AI/ML, UI/UX (Casey)
        const initialTeam = allStudents.filter(s => initialIds.includes(s.id));
        setTeamMembers(initialTeam);
      } else {
        setTeamMembers([]); // Empty team for others
      }
      
      setAppState('workspace');
    } catch (error) {
      console.error("Failed to extract details", error);
      // Fallback
      setProjectInfo({
        projectType: "General Tech",
        requiredRoles: ["Frontend Developer", "Backend Developer", "UI/UX Designer"],
        requiredSkills: ["JavaScript", "React", "Node.js", "Figma"]
      });
      setTeamMembers([]);
      setAppState('workspace');
    }
  };

  const handleReset = () => {
    setAppState('input');
    setProjectInfo(null);
    setTeamMembers([]);
  };

  const handleAddMember = (candidate) => {
    if (!teamMembers.find(m => m.id === candidate.id)) {
      setTeamMembers([...teamMembers, candidate]);
    }
  };

  const handleRemoveMember = (id) => {
    setTeamMembers(teamMembers.filter(m => m.id !== id));
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background text-foreground font-sans">
      <Header onReset={handleReset} />
      
      <main className="flex-1 flex flex-col">
        {(appState === 'input' || appState === 'processing') && (
          <ProjectInputScreen 
            onSubmit={handleProjectSubmit} 
            isProcessing={appState === 'processing'} 
          />
        )}
        
        {appState === 'workspace' && projectInfo && (
          <WorkspaceScreen 
            projectInfo={projectInfo}
            teamMembers={teamMembers}
            allStudents={allStudents}
            onAddMember={handleAddMember}
            onRemoveMember={handleRemoveMember}
          />
        )}
      </main>
    </div>
  );
}

export default App;
