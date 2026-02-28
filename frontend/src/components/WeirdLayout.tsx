import { type ReactNode } from 'react';

interface WeirdLayoutProps {
  children: ReactNode;
}

export default function WeirdLayout({ children }: WeirdLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/5 to-background">
      <div className="weird-grain" />
      {children}
    </div>
  );
}
