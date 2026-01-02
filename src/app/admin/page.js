import Link from 'next/link';
import dbConnect from '@/lib/db';
import Order from '@/models/Order';
import Product from '@/models/Product';
import { getSession } from '@/lib/auth';

// Force dynamic to ensure data is fresh
export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
    await dbConnect();

    // Fetch stats concurrently
    const [productCount, orderCount, recentOrders] = await Promise.all([
        Product.countDocuments(),
        Order.countDocuments(),
        Order.find().sort({ createdAt: -1 }).limit(5).lean(),
    ]);

    return (
        <div>
            <h1 className="text-3xl font-bold text-stone-800 mb-8">Dashboard Overview</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <div className="bg-white p-6 shadow-sm border-l-4 border-brand-blue">
                    <h3 className="text-stone-500 text-sm font-semibold uppercase tracking-wider">Total Products</h3>
                    <p className="text-4xl font-bold text-stone-900 mt-2">{productCount}</p>
                </div>
                <div className="bg-white p-6 shadow-sm border-l-4 border-brand-gold">
                    <h3 className="text-stone-500 text-sm font-semibold uppercase tracking-wider">Total Orders</h3>
                    <p className="text-4xl font-bold text-stone-900 mt-2">{orderCount}</p>
                </div>
                <div className="bg-white p-6 shadow-sm border-l-4 border-brand-burgundy">
                    <h3 className="text-stone-500 text-sm font-semibold uppercase tracking-wider">Total Revenue</h3>
                    <p className="text-4xl font-bold text-stone-900 mt-2">₦ 0.00</p>
                </div>
            </div>

            <div className="bg-white shadow-sm p-6">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-stone-800">Recent Orders</h2>
                    <Link href="/admin/orders" className="text-brand-blue hover:underline text-sm font-semibold">View All</Link>
                </div>

                {recentOrders.length === 0 ? (
                    <p className="text-stone-500 italic">No orders yet.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-stone-600">
                            <thead className="bg-stone-50 text-stone-900 font-semibold border-b border-stone-200">
                                <tr>
                                    <th className="py-3 px-4">Order ID</th>
                                    <th className="py-3 px-4">Customer</th>
                                    <th className="py-3 px-4">Total</th>
                                    <th className="py-3 px-4">Status</th>
                                    <th className="py-3 px-4">Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentOrders.map(order => (
                                    <tr key={order._id} className="border-b border-stone-100 hover:bg-stone-50">
                                        <td className="py-3 px-4 font-mono">...{order._id.toString().slice(-6)}</td>
                                        <td className="py-3 px-4">{order.guestInfo?.name || 'User'}</td>
                                        <td className="py-3 px-4">₦ {order.totalAmount.toLocaleString()}</td>
                                        <td className="py-3 px-4">
                                            <span className={`inline-block px-2 py-1 rounded text-xs font-bold 
                        ${order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                                                    order.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-stone-200 text-stone-800'}`}>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="py-3 px-4">{new Date(order.createdAt).toLocaleDateString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
