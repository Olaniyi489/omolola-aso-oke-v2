import dbConnect from '@/lib/db';
import Order from '@/models/Order';
import { getSession } from '@/lib/auth';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function UserOrdersPage() {
    const session = await getSession();
    if (!session) return <div className="p-20 text-center">Please login to view your orders.</div>;

    await dbConnect();
    // Find orders by user email (since we attached it to session/guest purchase flow might record user if logged in)
    // For simplicity based on our implementation, let's find by guestInfo.email OR user object ID if we saved it.
    // We didn't explicitly save user ID in placeOrder action (my bad?), let's rely on email for now as it matches requirements.

    const orders = await Order.find({ "guestInfo.email": session.email }).sort({ createdAt: -1 });

    return (
        <div className="max-w-4xl mx-auto py-20 px-4">
            <h1 className="text-3xl font-bold text-stone-900 mb-8">Your Order History</h1>

            <div className="space-y-6">
                {orders.length === 0 ? (
                    <p className="text-stone-500">You haven't placed any orders yet.</p>
                ) : (
                    orders.map(order => (
                        <div key={order._id} className="bg-white p-6 shadow-sm border border-stone-200">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="font-bold text-stone-900">Order #{order._id.toString().slice(-6)}</h3>
                                    <p className="text-sm text-stone-500">{new Date(order.createdAt).toLocaleDateString()}</p>
                                </div>
                                <span className={`inline-block px-3 py-1 rounded text-xs font-bold 
                        ${order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                                        order.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-stone-200 text-stone-800'}`}>
                                    {order.status}
                                </span>
                            </div>

                            <div className="space-y-2 mb-4">
                                {order.orderItems.map((item, idx) => (
                                    <div key={idx} className="flex justify-between text-sm text-stone-600">
                                        <span>{item.name} <span className="text-stone-400">x{item.quantity}</span></span>
                                        <span>₦ {(item.price * item.quantity).toLocaleString()}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t border-stone-100 pt-4 flex justify-between font-bold text-lg text-stone-900">
                                <span>Total</span>
                                <span>₦ {order.totalAmount.toLocaleString()}</span>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
