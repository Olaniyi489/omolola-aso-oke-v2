import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    images: [{ type: String }], // Array of image URLs (or paths)
    category: { type: String, required: true },
    sizes: [{ type: String }], // e.g., ["S", "M", "L", "XL", "Custom"]
    colors: [{ type: String }], // e.g., ["Blue", "Gold"]
    stock: { type: Number, default: 0 },
    isFeatured: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Product || mongoose.model('Product', ProductSchema);
