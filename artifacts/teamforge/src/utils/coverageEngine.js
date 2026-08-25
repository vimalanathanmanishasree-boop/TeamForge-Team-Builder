/**
 * Coverage engine calculates how well the current team covers the required roles.
 */

export function calculateCoverage(teamMembers, requiredRoles = []) {
  if (!requiredRoles || requiredRoles.length === 0) {
    return {
      coveredRoles: [],
      missingRoles: [],
      primaryGap: null,
      coveragePercentage: 100,
      isComplete: true,
      rolesByMember: {}
    };
  }

  const coveredRoles = new Set();
  const rolesByMember = {};

  // Find out what roles are covered
  // We assume a member can cover multiple roles if it's in their preferredRoles, 
  // but let's map greedily: if a member matches a required role, we count it.
  teamMembers.forEach(member => {
    rolesByMember[member.id] = [];
    
    // First check primary role
    if (requiredRoles.includes(member.primaryRole)) {
      coveredRoles.add(member.primaryRole);
      rolesByMember[member.id].push(member.primaryRole);
    }

    // Then check preferred roles
    member.preferredRoles.forEach(role => {
      if (requiredRoles.includes(role)) {
        coveredRoles.add(role);
        if (!rolesByMember[member.id].includes(role)) {
          rolesByMember[member.id].push(role);
        }
      }
    });
  });

  const missingRoles = requiredRoles.filter(role => !coveredRoles.has(role));
  const primaryGap = missingRoles.length > 0 ? missingRoles[0] : null;
  const coveragePercentage = Math.round((coveredRoles.size / requiredRoles.length) * 100);
  const isComplete = coveragePercentage === 100;

  return {
    coveredRoles: Array.from(coveredRoles),
    missingRoles,
    primaryGap,
    coveragePercentage,
    isComplete,
    rolesByMember
  };
}
