import dbConnect from '@/lib/db';
import Order from '@/models/Order';
import Link from 'next/link';
import OrderStatusUpdater from './status-updater';

export default async function AdminOrderDetailPage({ params }) {
    const { id } = await params;
    await dbConnect();

    const order = await Order.findById(id).lean();

    if (!order) return <div>Order not found</div>;

    // Serialize IDs
    order._id = order._id.toString();
    order.createdAt = order.createdAt.toString();

    return (
        <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-stone-800 flex items-center gap-2">
                    <Link href="/admin/orders" className="text-stone-400 hover:text-stone-900 text-lg">←</Link>
                    Order #{order._id.slice(-6)}
                </h1>
                <OrderStatusUpdater orderId={order._id} currentStatus={order.status} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div className="bg-white p-6 shadow-sm">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-stone-500 mb-4">Customer Details</h3>
                    <p className="font-bold text-lg mb-1">{order.guestInfo?.name}</p>
                    <p className="text-stone-600 mb-1">{order.guestInfo?.email}</p>
                    <p className="text-stone-600">{order.guestInfo?.phone}</p>
                </div>
                <div className="bg-white p-6 shadow-sm">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-stone-500 mb-4">Shipping Address</h3>
                    <p className="text-stone-800">
                        {order.shippingAddress?.street}<br />
                        {order.shippingAddress?.city}, {order.shippingAddress?.state}<br />
                        {order.shippingAddress?.country}
                    </p>
                </div>
            </div>

            <div className="bg-white p-6 shadow-sm">
                <h3 className="text-sm font-bold uppercase tracking-widest text-stone-500 mb-6">Order Items</h3>
                <div className="space-y-4">
                    {order.orderItems.map((item, i) => (
                        <div key={i} className="flex justify-between items-center border-b border-stone-100 pb-4 last:border-0 last:pb-0">
                            <div className="flex gap-4 items-center">
                                <div className="w-16 h-16 bg-stone-100 flex-shrink-0">
                                    {item.image && <img src={item.image} className="w-full h-full object-cover" />}
                                </div>
                                <div>
                                    <p className="font-bold text-stone-900">{item.name}</p>
                                    <p className="text-sm text-stone-500">{item.size} / {item.color}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="font-bold text-stone-900">₦ {item.price.toLocaleString()}</p>
                                <p className="text-sm text-stone-500">Qty: {item.quantity}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="border-t border-stone-200 mt-6 pt-6 flex justify-between items-center">
                    <span className="text-lg font-bold text-stone-900">Total Amount</span>
                    <span className="text-2xl font-bold text-brand-gold">₦ {order.totalAmount.toLocaleString()}</span>
                </div>
            </div>
        </div>
    );
}
