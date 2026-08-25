/**
 * Deterministic scoring engine for matching students to a project
 * total = 0.50*skill + 0.20*availability + 0.15*experience + 0.15*interest
 */

export function calculateMatchScore(student, projectInfo) {
  const { requiredRoles = [], requiredSkills = [], projectType = "" } = projectInfo;
  
  // 1. Skill Score (0 to 100) - Weight: 50%
  // Based on the percentage of required skills the student has
  let skillScore = 0;
  let matchedSkills = [];
  if (requiredSkills.length > 0) {
    matchedSkills = student.skills.filter(skill => 
      requiredSkills.some(reqSkill => 
        reqSkill.toLowerCase() === skill.toLowerCase() || 
        reqSkill.toLowerCase().includes(skill.toLowerCase()) ||
        skill.toLowerCase().includes(reqSkill.toLowerCase())
      )
    );
    skillScore = (matchedSkills.length / requiredSkills.length) * 100;
    if (skillScore > 100) skillScore = 100;
  } else {
    // If no specific skills required, default to 50 or boost if roles match
    skillScore = 50;
  }

  // 2. Availability Score (0 to 100) - Weight: 20%
  let availabilityScore = 60;
  const avail = student.availability.toLowerCase();
  if (avail.includes("evenings") || avail.includes("weekends") || avail.includes("15+")) {
    availabilityScore = 100;
  }

  // 3. Experience Score (0 to 100) - Weight: 15%
  let experienceScore = 50; // default beginner
  const exp = student.experienceLevel.toLowerCase();
  if (exp === "intermediate") experienceScore = 75;
  if (exp === "advanced") experienceScore = 100;

  // 4. Interest Score (0 to 100) - Weight: 15%
  let interestScore = 40;
  if (projectType) {
    const isInterested = student.interests.some(interest => 
      interest.toLowerCase().includes(projectType.toLowerCase()) || 
      projectType.toLowerCase().includes(interest.toLowerCase())
    );
    if (isInterested) interestScore = 100;
  }

  // Bonus: Does their role fit a required role? 
  // We handle this loosely here to boost the score if they match a needed role.
  let roleBonus = 0;
  const matchesRole = student.preferredRoles.some(role => 
    requiredRoles.some(reqRole => reqRole.toLowerCase() === role.toLowerCase())
  );
  if (matchesRole) {
    roleBonus = 15; // Give them a bump so they bubble up
  }

  // Calculate Weighted Total
  let totalScore = (
    (skillScore * 0.50) +
    (availabilityScore * 0.20) +
    (experienceScore * 0.15) +
    (interestScore * 0.15)
  ) + roleBonus;

  if (totalScore > 100) totalScore = 100;

  return {
    totalScore: Math.round(totalScore),
    matchedSkills,
    breakdown: {
      skillScore: Math.round(skillScore),
      availabilityScore,
      experienceScore,
      interestScore
    }
  };
}

export function rankCandidates(students, teamMembers, projectInfo) {
  // Exclude current team members
  const teamIds = new Set(teamMembers.map(m => m.id));
  const availableStudents = students.filter(s => !teamIds.has(s.id));

  // Calculate scores
  const scored = availableStudents.map(student => {
    const scoreData = calculateMatchScore(student, projectInfo);
    return {
      ...student,
      match: scoreData
    };
  });

  // Sort descending
  return scored.sort((a, b) => b.match.totalScore - a.match.totalScore);
}
