import React from 'react';
import { Sparkles, Users } from 'lucide-react';
import { Link } from 'wouter';

export function Header({ onReset }) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center justify-between px-4 sm:px-8">
        <Link href="/" className="flex items-center gap-2 cursor-pointer" onClick={onReset}>
          <div className="bg-primary/20 p-1.5 rounded-md">
            <Users className="h-5 w-5 text-primary" />
          </div>
          <span className="font-bold text-lg tracking-tight">TeamForge</span>
        </Link>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground bg-muted px-3 py-1 rounded-full border border-border/50">
            <Sparkles className="h-3.5 w-3.5" />
            <span>AI Match Engine Active</span>
          </div>
        </div>
      </div>
    </header>
  );
}
