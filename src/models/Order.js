import mongoose from 'mongoose';

const OrderItemSchema = new mongoose.Schema({
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    name: { type: String, required: true }, // Snapshot of product name
    price: { type: Number, required: true }, // Snapshot of price at purchase
    quantity: { type: Number, required: true, min: 1 },
    size: String,
    color: String,
    image: String,
});

const OrderSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Optional for guest checkout? (requirements imply logged in for history, but typically guest is nice)
    guestInfo: { // If not logged in
        name: String,
        email: String,
        phone: String,
    },
    orderItems: [OrderItemSchema],
    shippingAddress: {
        street: String,
        city: String,
        state: String,
        zip: String,
        country: String,
    },
    totalAmount: { type: Number, required: true },
    status: {
        type: String,
        enum: ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'],
        default: 'Pending',
    },
    createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Order || mongoose.model('Order', OrderSchema);
