"use client";

import { Trash2 } from 'lucide-react';
import { toast } from 'sonner';

export function DeleteProductButton({ id, onSuccess }: { id: number; onSuccess?: () => void }) {
  function handleDelete() {
    toast('Delete this product? This cannot be undone.', {
      action: {
        label: 'Delete',
        onClick: async () => {
          const res = await fetch(`/api/admin/products/${id}`, { method: 'DELETE' });
          if (res.ok) { toast.success('Product deleted'); onSuccess?.(); }
          else toast.error('Failed to delete product');
        },
      },
      cancel: { label: 'Cancel', onClick: () => {} },
      duration: 8000,
    });
  }

  return (
    <button
      onClick={handleDelete}
      className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
      title="Delete"
    >
      <Trash2 size={16} />
    </button>
  );
}
