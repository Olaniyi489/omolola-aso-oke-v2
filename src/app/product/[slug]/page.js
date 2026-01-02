import Image from 'next/image';
import Product from '@/models/Product';
import dbConnect from '@/lib/db';
import AddToCart from '@/components/AddToCart';
import { notFound } from 'next/navigation';

export async function generateMetadata({ params }) {
    const { slug } = await params;
    await dbConnect();
    const product = await Product.findOne({ slug });
    if (!product) return { title: 'Product Not Found' };

    return {
        title: `${product.name} | Omolola Aso Oke`,
        description: product.description.substring(0, 160),
    };
}

export default async function ProductPage({ params }) {
    const { slug } = await params;
    await dbConnect();

    // Convert to plain object to pass to client component key props etc if needed
    const productDoc = await Product.findOne({ slug }).lean();

    if (!productDoc) {
        notFound();
    }

    // Serializable product
    const product = {
        ...productDoc,
        _id: productDoc._id.toString(),
        createdAt: productDoc.createdAt.toString(),
    };

    return (
        <div className="bg-white min-h-screen py-12 md:py-20">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
                    {/* Gallery Section - Simple for now */}
                    <div className="space-y-4">
                        <div className="aspect-[3/4] bg-stone-100 relative overflow-hidden">
                            {product.images && product.images[0] ? (
                                <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                            ) : (
                                <div className="absolute inset-0 flex items-center justify-center text-stone-400">No Image</div>
                            )}
                        </div>
                        {/* Thumbnails would go here */}
                    </div>

                    {/* Product Info */}
                    <div className="flex flex-col justify-center">
                        <p className="text-sm text-stone-500 uppercase tracking-widest mb-2">{product.category}</p>
                        <h1 className="text-4xl font-bold text-stone-900 mb-4">{product.name}</h1>
                        <p className="text-2xl text-brand-gold font-serif mb-8">₦ {product.price.toLocaleString()}</p>

                        <div className="prose prose-stone mb-10 text-stone-600 leading-relaxed">
                            <p>{product.description}</p>
                        </div>

                        <AddToCart product={product} />

                        {/* Additional Details */}
                        <div className="mt-12 border-t border-stone-200 pt-8 space-y-4">
                            <div className="flex justify-between text-sm text-stone-600">
                                <span>Delivery</span>
                                <span className="font-medium">Ships within 3-5 days</span>
                            </div>
                            <div className="flex justify-between text-sm text-stone-600">
                                <span>Material</span>
                                <span className="font-medium">Authentic Aso Oke</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
