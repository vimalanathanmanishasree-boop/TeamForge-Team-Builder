import React, { useState } from 'react';
import { Sparkles, ArrowRight, Lightbulb } from 'lucide-react';

const SAMPLE_PROMPTS = [
  "An AI Study Assistant that generates personalized quizzes based on lecture notes.",
  "A Campus Emergency app that alerts students and security in real-time.",
  "A Sustainable Campus tracker to gamify energy savings for dorms."
];

export function ProjectInputScreen({ onSubmit, isProcessing }) {
  const [prompt, setPrompt] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!prompt.trim() || isProcessing) return;
    onSubmit(prompt);
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center min-h-[calc(100vh-3.5rem)] px-4 py-12 animate-in fade-in duration-500">
      <div className="w-full max-w-2xl text-center space-y-6">
        <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-2xl mb-2">
          <Sparkles className="h-8 w-8 text-primary" />
        </div>
        
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground">
          Turn Ideas into <span className="text-primary">Balanced Teams</span>
        </h1>
        
        <p className="text-lg text-muted-foreground max-w-xl mx-auto">
          Describe your project idea in plain English. Our engine will extract the required roles and instantly match you with the best available students.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 to-blue-500/30 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative flex items-center bg-card border border-border shadow-sm rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-primary focus-within:border-primary transition-all">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., A mobile app for trading textbooks on campus..."
              className="flex-1 bg-transparent border-none py-4 px-6 text-base sm:text-lg focus:outline-none placeholder:text-muted-foreground/50"
              disabled={isProcessing}
            />
            <button
              type="submit"
              disabled={!prompt.trim() || isProcessing}
              className="bg-primary text-primary-foreground font-semibold px-6 py-4 flex items-center gap-2 hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? (
                <>
                  <div className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  <span>Forging...</span>
                </>
              ) : (
                <>
                  <span>Forge My Team</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        </form>

        <div className="pt-8 flex flex-col items-center gap-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
            <Lightbulb className="h-4 w-4" />
            <span>Try a sample idea:</span>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {SAMPLE_PROMPTS.map((sample, i) => (
              <button
                key={i}
                onClick={() => setPrompt(sample)}
                className="text-xs sm:text-sm bg-muted/50 hover:bg-muted border border-border/50 rounded-full px-4 py-2 transition-colors text-left max-w-[280px] sm:max-w-md truncate"
                title={sample}
              >
                {sample}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
