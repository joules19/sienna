export function TableLoader({ label = 'Loading...' }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-3">
      <div className="w-10 h-10 border-4 border-gray-100 border-t-[#8C5E3C] rounded-full animate-spin" />
      <span className="font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">
        {label}
      </span>
    </div>
  );
}
