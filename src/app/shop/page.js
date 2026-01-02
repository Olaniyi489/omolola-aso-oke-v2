import Link from 'next/link';
import Image from 'next/image';
import Product from '@/models/Product';
import dbConnect from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function ShopPage() {
    await dbConnect();
    const products = await Product.find({ stock: { $gt: 0 } }).sort({ createdAt: -1 });

    return (
        <div className="bg-white min-h-screen pb-20">
            {/* Header */}
            <div className="bg-stone-900 text-white py-16 text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-brand-gold mb-4">The Collection</h1>
                <p className="text-stone-300 max-w-2xl mx-auto px-4">
                    Discover our exclusive range of handwoven Aso Oke, ready-to-wear Agbada, and royal accessories.
                </p>
            </div>

            {/* Grid */}
            <div className="max-w-7xl mx-auto px-4 mt-16">
                {products.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-xl text-stone-500">Our collection is currently being curated. Please check back soon.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                        {products.map((product) => (
                            <Link href={`/product/${product.slug}`} key={product._id} className="group block">
                                <div className="aspect-[3/4] bg-stone-100 relative overflow-hidden mb-6">
                                    {/* Fallback for image currently, real implementation uses next/image */}
                                    {product.images && product.images[0] ? (
                                        <div className="w-full h-full relative">
                                            {/* Using regular img tag for external URLs without figuring out domains in next.config for now, typical dev shortcut */}
                                            <img
                                                src={product.images[0]}
                                                alt={product.name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                        </div>
                                    ) : (
                                        <div className="absolute inset-0 bg-stone-200 flex items-center justify-center text-stone-400">
                                            No Image
                                        </div>
                                    )}
                                    {product.stock < 5 && (
                                        <div className="absolute top-4 right-4 bg-brand-burgundy text-white text-xs font-bold px-3 py-1 uppercase tracking-widest">
                                            Low Stock
                                        </div>
                                    )}
                                </div>

                                <div className="text-center">
                                    <h2 className="text-lg font-bold text-stone-900 group-hover:text-brand-blue transition-colors">{product.name}</h2>
                                    <p className="text-sm text-stone-500 uppercase tracking-widest mt-1 mb-2">{product.category}</p>
                                    <p className="text-brand-gold font-serif text-xl">₦ {product.price.toLocaleString()}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
