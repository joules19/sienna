import { Category } from '@/lib/types';
import { cn } from '@/lib/utils';

interface DeviceSVGProps {
  category: Category;
  className?: string;
  size?: number;
}

export function DeviceSVG({ category, className, size = 56 }: DeviceSVGProps) {
  const strokeColor = "currentColor";
  
  if (category === 'phones') return (
    <svg width={size * 0.55} height={size} viewBox="0 0 14 25" fill="none" stroke={strokeColor} strokeWidth="0.9" className={className} aria-hidden="true">
      <rect x="1" y="1" width="12" height="23" rx="2"/>
      <line x1="4.5" y1="3" x2="9.5" y2="3" stroke={strokeColor} strokeWidth="0.7" strokeLinecap="round"/>
      <circle cx="7" cy="20.5" r="1" fill="currentColor" stroke="none"/>
    </svg>
  );
  
  if (category === 'macbooks' || category === 'laptops') return (
    <svg width={size * 1.5} height={size} viewBox="0 0 42 28" fill="none" stroke={strokeColor} strokeWidth="0.9" className={className} aria-hidden="true">
      <rect x="3" y="2" width="36" height="22" rx="1.5"/>
      <rect x="0" y="24" width="42" height="4" rx="1"/>
      <rect x="16" y="24" width="10" height="1" rx="0.5" fill="currentColor" stroke="none"/>
    </svg>
  );
  
  if (category === 'desktops') return (
    <svg width={size * 1.2} height={size} viewBox="0 0 32 28" fill="none" stroke={strokeColor} strokeWidth="0.9" className={className} aria-hidden="true">
      <rect x="1" y="1" width="30" height="20" rx="1.5"/>
      <path d="M11 24h10M16 21v3" strokeLinecap="round"/>
      <circle cx="16" cy="10" r="6" strokeWidth="0.6"/>
    </svg>
  );
  
  // accessories
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke={strokeColor} strokeWidth="0.9" className={className} aria-hidden="true">
      <circle cx="14" cy="14" r="11"/>
      <circle cx="14" cy="14" r="4.5"/>
      <path d="M14 3v11M14 14l8 6" strokeLinecap="round" strokeWidth="0.7"/>
    </svg>
  );
}
