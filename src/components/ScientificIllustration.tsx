import { useState } from 'react';
import { Dna, HeartPulse, Leaf, Microscope, Trees } from 'lucide-react';
import { CourseId } from '../types/bioquest';

interface ScientificIllustrationProps {
  src: string;
  alt: string;
  courseId: CourseId;
  className?: string;
}

function getCourseIcon(courseId: CourseId) {
  switch (courseId) {
    case 'cell-biology':
      return Microscope;
    case 'genetics':
      return Dna;
    case 'ecology':
      return Trees;
    case 'animal-physiology':
      return HeartPulse;
    case 'plant-physiology':
      return Leaf;
  }
}

export function ScientificIllustration({
  src,
  alt,
  courseId,
  className = '',
}: ScientificIllustrationProps) {
  const [hasError, setHasError] = useState(false);
  const Icon = getCourseIcon(courseId);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#DDF5E8] text-[#176B4D] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Icon className="w-10 h-10 opacity-85" strokeWidth={1.6} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`object-cover bg-[#F7F8F3] ${className}`}
    />
  );
}
