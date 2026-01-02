import Link from 'next/link';
import dbConnect from '@/lib/db';
import Product from '@/models/Product';
import { deleteProduct } from '@/lib/admin-actions'; // We need to wrap this in a client component or use a form for deletion

// We'll create a simple server component for list, but delete needs interaction. 
// For simplicity in "Server Actions", we can just use a form with `action` attribute.

export const dynamic = 'force-dynamic';

export default async function AdminProductsPage() {
    await dbConnect();
    const products = await Product.find().sort({ createdAt: -1 });

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-stone-800">Products</h1>
                <Link href="/admin/products/new" className="bg-brand-blue text-white px-4 py-2 rounded-none hover:bg-brand-burgundy transition-colors uppercase tracking-widest text-sm font-bold">
                    + Add Product
                </Link>
            </div>

            <div className="bg-white shadow-sm overflow-hidden">
                <table className="w-full text-left text-sm text-stone-600">
                    <thead className="bg-stone-50 text-stone-900 font-semibold border-b border-stone-200">
                        <tr>
                            <th className="py-3 px-4">Name</th>
                            <th className="py-3 px-4">Category</th>
                            <th className="py-3 px-4">Price</th>
                            <th className="py-3 px-4">Stock</th>
                            <th className="py-3 px-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product) => (
                            <tr key={product._id} className="border-b border-stone-100 hover:bg-stone-50">
                                <td className="py-3 px-4 font-medium text-stone-900">{product.name}</td>
                                <td className="py-3 px-4">{product.category}</td>
                                <td className="py-3 px-4">₦ {product.price.toLocaleString()}</td>
                                <td className="py-3 px-4">{product.stock}</td>
                                <td className="py-3 px-4 text-right space-x-4">
                                    <Link href={`/admin/products/edit/${product._id}`} className="text-brand-blue hover:underline">Edit</Link>
                                    <form action={async () => {
                                        'use server';
                                        await deleteProduct(product._id);
                                    }} className="inline">
                                        <button type="submit" className="text-red-600 hover:underline">Delete</button>
                                    </form>
                                </td>
                            </tr>
                        ))}
                        {products.length === 0 && (
                            <tr>
                                <td colSpan="5" className="py-8 text-center text-stone-500">No products found. Add one to get started.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
