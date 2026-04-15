import React from 'react';
import { InlineMath, BlockMath } from 'react-katex';

interface MathTextProps {
  text: string;
  block?: boolean;
}

export const MathText: React.FC<MathTextProps> = ({ text, block = false }) => {
  // Simple parser to find $...$ or $$...$$
  // For this boilerplate, we assume the text is already LaTeX if it starts with \ or contains math symbols
  // Or we can just wrap the whole thing if it's meant to be math
  
  if (block) {
    return <div className="math-display"><BlockMath math={text} /></div>;
  }
  
  return <InlineMath math={text} />;
};
