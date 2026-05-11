'use client';

import { useState } from 'react';
import { ReactNode } from 'react';

interface CarouselProps {
  children: ReactNode[];
}

export default function Carousel({ children }: CarouselProps) {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((current + 1) % children.length);
  const prev = () => setCurrent((current - 1 + children.length) % children.length);

  return (
    <div>
      <div>{children[current]}</div>
      <button onClick={prev}>Previous</button>
      <button onClick={next}>Next</button>
    </div>
  );
}
