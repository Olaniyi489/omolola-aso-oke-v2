'use client';

import { useTransition } from 'react';
import { updateOrderStatus } from '@/lib/admin-order-actions';

export default function OrderStatusUpdater({ orderId, currentStatus }) {
    const [isPending, startTransition] = useTransition();

    const handleChange = (e) => {
        const newStatus = e.target.value;
        startTransition(async () => {
            await updateOrderStatus(orderId, newStatus);
        });
    };

    return (
        <select
            value={currentStatus}
            onChange={handleChange}
            disabled={isPending}
            className={`border p-2 rounded text-sm font-semibold
        ${currentStatus === 'Delivered' ? 'bg-green-50 text-green-800 border-green-200' :
                    currentStatus === 'Pending' ? 'bg-yellow-50 text-yellow-800 border-yellow-200' : 'bg-white border-stone-300'}
      `}
        >
            <option value="Pending">Pending</option>
            <option value="Processing">Processing</option>
            <option value="Shipped">Shipped</option>
            <option value="Delivered">Delivered</option>
            <option value="Cancelled">Cancelled</option>
        </select>
    );
}
