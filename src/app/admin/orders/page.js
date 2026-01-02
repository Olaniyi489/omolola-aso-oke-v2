import dbConnect from '@/lib/db';
import Order from '@/models/Order';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function AdminOrdersPage() {
    await dbConnect();
    const orders = await Order.find().sort({ createdAt: -1 });

    return (
        <div>
            <h1 className="text-3xl font-bold text-stone-800 mb-8">Orders</h1>

            <div className="bg-white shadow-sm overflow-hidden">
                <table className="w-full text-left text-sm text-stone-600">
                    <thead className="bg-stone-50 text-stone-900 font-semibold border-b border-stone-200">
                        <tr>
                            <th className="py-3 px-4">Order ID</th>
                            <th className="py-3 px-4">Customer</th>
                            <th className="py-3 px-4">Email</th>
                            <th className="py-3 px-4">Total</th>
                            <th className="py-3 px-4">Status</th>
                            <th className="py-3 px-4">Date</th>
                            <th className="py-3 px-4 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map(order => (
                            <tr key={order._id} className="border-b border-stone-100 hover:bg-stone-50">
                                <td className="py-3 px-4 font-mono">...{order._id.toString().slice(-6)}</td>
                                <td className="py-3 px-4 font-medium text-stone-900">{order.guestInfo?.name || 'User'}</td>
                                <td className="py-3 px-4">{order.guestInfo?.email}</td>
                                <td className="py-3 px-4">₦ {order.totalAmount.toLocaleString()}</td>
                                <td className="py-3 px-4">
                                    <span className={`inline-block px-2 py-1 rounded text-xs font-bold 
                        ${order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                                            order.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-stone-200 text-stone-800'}`}>
                                        {order.status}
                                    </span>
                                </td>
                                <td className="py-3 px-4">{new Date(order.createdAt).toLocaleDateString()}</td>
                                <td className="py-3 px-4 text-right">
                                    <Link href={`/admin/orders/${order._id}`} className="text-brand-blue hover:underline">View</Link>
                                </td>
                            </tr>
                        ))}
                        {orders.length === 0 && (
                            <tr>
                                <td colSpan="7" className="py-8 text-center text-stone-500">No orders received yet.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
