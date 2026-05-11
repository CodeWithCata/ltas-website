import { ReactNode } from 'react';

interface StaggerRevealProps {
  children: ReactNode[];
  staggerDelay?: number;
}

export default function StaggerReveal({ children, staggerDelay = 100 }: StaggerRevealProps) {
  return (
    <div>
      {Array.isArray(children) && children.map((child, index) => (
        <div key={index} style={{ animationDelay: `${index * staggerDelay}ms` }}>
          {child}
        </div>
      ))}
    </div>
  );
}
