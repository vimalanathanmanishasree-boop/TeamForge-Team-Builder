/**
 * AI Service for extracting project details from natural language prompts.
 * Falls back to deterministic presets if no API key or on failure.
 */

const PRESETS = {
  "ai study assistant": {
    projectType: "Education Technology",
    requiredRoles: ["Frontend Developer", "Backend Developer", "AI/ML Engineer", "UI/UX Designer", "Product Manager"],
    requiredSkills: ["React", "Python", "Machine Learning", "Figma", "Node.js", "Prompt Engineering"]
  },
  "campus emergency": {
    projectType: "Public Safety",
    requiredRoles: ["Mobile Developer", "Backend Developer", "DevOps", "UI/UX Designer"],
    requiredSkills: ["React Native", "Firebase", "AWS", "Figma", "Geolocation"]
  },
  "sustainable campus": {
    projectType: "Environmental Tech",
    requiredRoles: ["Full Stack Developer", "Data Analyst", "Hardware Engineer", "UI/UX Designer"],
    requiredSkills: ["Vue.js", "Python", "IoT", "Data Visualization", "Figma"]
  },
  "default": {
    projectType: "General Tech",
    requiredRoles: ["Frontend Developer", "Backend Developer", "UI/UX Designer"],
    requiredSkills: ["JavaScript", "React", "Node.js", "Figma"]
  }
};

export async function extractProjectDetails(prompt) {
  // If no VITE_GEMINI_API_KEY, use deterministic fallback immediately
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  
  if (!apiKey) {
    return simulateExtraction(prompt);
  }

  try {
    // Attempt Gemini API call
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `Extract project details from the following prompt: "${prompt}". 
            Return ONLY a valid JSON object with the following schema:
            {
              "projectType": "Category of project (e.g. Education Technology, E-commerce)",
              "requiredRoles": ["Role 1", "Role 2"],
              "requiredSkills": ["Skill 1", "Skill 2", "Skill 3"]
            }
            Do not include markdown blocks or any other text.`
          }]
        }]
      })
    });

    if (!response.ok) {
      throw new Error("Gemini API error");
    }

    const data = await response.json();
    const textRes = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (textRes) {
      // clean up possible markdown formatting
      const cleanJson = textRes.replace(/```json/g, '').replace(/```/g, '').trim();
      return JSON.parse(cleanJson);
    }
    
    throw new Error("Empty response from AI");
  } catch (error) {
    console.warn("AI extraction failed, using fallback preset:", error);
    return simulateExtraction(prompt);
  }
}

function simulateExtraction(prompt) {
  const p = prompt.toLowerCase();
  
  return new Promise((resolve) => {
    setTimeout(() => {
      if (p.includes("study") || p.includes("ai") || p.includes("tutor")) {
        resolve(PRESETS["ai study assistant"]);
      } else if (p.includes("emergency") || p.includes("safety") || p.includes("alert")) {
        resolve(PRESETS["campus emergency"]);
      } else if (p.includes("sustainab") || p.includes("green") || p.includes("energy")) {
        resolve(PRESETS["sustainable campus"]);
      } else {
        resolve(PRESETS["default"]);
      }
    }, 800); // Simulate network delay
  });
}
