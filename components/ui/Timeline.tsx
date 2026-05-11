import { ReactNode } from 'react';

interface TimelineItem {
  title: string;
  description?: string;
}

interface TimelineProps {
  items: TimelineItem[];
  children?: ReactNode;
}

export default function Timeline({ items }: TimelineProps) {
  return (
    <div>
      {items.map((item, index) => (
        <div key={index}>
          <h4>{item.title}</h4>
          {item.description && <p>{item.description}</p>}
        </div>
      ))}
    </div>
  );
}
