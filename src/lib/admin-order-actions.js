'use server';

import dbConnect from '@/lib/db';
import Order from '@/models/Order';
import { revalidatePath } from 'next/cache';
import { getSession } from '@/lib/auth';

async function checkAdmin() {
    const session = await getSession();
    if (!session || session.role !== 'admin') {
        throw new Error('Unauthorized');
    }
}

export async function updateOrderStatus(id, newStatus) {
    await checkAdmin();
    await dbConnect();

    await Order.findByIdAndUpdate(id, { status: newStatus });

    revalidatePath(`/admin/orders/${id}`);
    revalidatePath('/admin/orders');
    revalidatePath('/admin');
}
