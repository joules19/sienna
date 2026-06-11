import { TableLoader } from '@/components/ui/TableLoader';

export default function Loading() {
  return (
    <div className="p-5 sm:p-8 flex flex-col gap-6">
      <div>
        <div className="h-8 w-40 bg-gray-100 animate-pulse rounded" />
        <div className="h-3.5 w-28 bg-gray-100 animate-pulse rounded mt-2" />
      </div>
      <div className="bg-white border-2 border-gray-100">
        <TableLoader label="Fetching products..." />
      </div>
    </div>
  );
}
