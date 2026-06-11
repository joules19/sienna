"use client";

import { cn } from '@/lib/utils';

interface Props {
  sizes: string[];
  selected: string | null;
  onSelect: (size: string) => void;
  className?: string;
}

export function SizeSelector({ sizes, selected, onSelect, className }: Props) {
  if (!sizes || sizes.length === 0) return null;

  const isOneSize = sizes.length === 1 && sizes[0] === 'One Size';

  if (isOneSize) {
    return (
      <p className="font-barlow text-xs text-gray-400 uppercase tracking-wider">One Size</p>
    );
  }

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <div className="flex items-center justify-between">
        <span className="font-barlow text-xs font-bold uppercase tracking-wider text-gray-600">Size</span>
        {selected && (
          <span className="font-barlow text-xs text-brand font-bold">{selected}</span>
        )}
        {!selected && (
          <span className="font-barlow text-[10px] text-gray-400">Please select a size</span>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {sizes.map(size => (
          <button
            key={size}
            onClick={() => onSelect(size)}
            aria-label={`Size ${size}`}
            aria-pressed={selected === size}
            className={cn(
              'min-w-[42px] h-9 px-2.5 font-barlow text-xs font-bold border transition-all duration-100',
              selected === size
                ? 'bg-black text-cream border-black shadow-retro-sm translate-x-[1px] translate-y-[1px]'
                : 'bg-cream text-gray-700 border-gray-300 hover:border-black hover:bg-gray-50'
            )}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
}
