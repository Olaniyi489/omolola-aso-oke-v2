import Product from '@/models/Product';
import dbConnect from '@/lib/db';
import EditProductForm from './edit-form';

export default async function Page({ params }) {
    await dbConnect();
    // Ensure we await params in Next.js 15+ if needed, though usually standard in 14
    const { id } = await params;
    const product = await Product.findById(id).lean();

    if (!product) {
        return <div>Product not found</div>;
    }

    // Convert _id and dates to string to pass to client component
    product._id = product._id.toString();
    product.createdAt = product.createdAt.toString();

    return <EditProductForm params={{ id }} product={product} />;
}
