import Image from "next/image";
import Link from "next/link";
import dbConnect from "@/lib/db";
import Product from "@/models/Product";

export const dynamic = 'force-dynamic';

export default async function Home() {
    await dbConnect();
    // Fetch latest 3 products or featured ones
    const products = await Product.find({ stock: { $gt: 0 } })
        .sort({ createdAt: -1 })
        .limit(3)
        .lean();

    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-stone-900 text-white">
                <div className="absolute inset-0 z-0">
                    {/* Placeholder for Hero Image - functionality to add real image later */}
                    <div className="w-full h-full bg-gradient-to-r from-brand-blue to-stone-900 opacity-80" />
                    {/* If you have a specific hero image, you can put it here inside an Image component or div bg */}
                </div>

                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-brand-gold">
                        Omolola Aso Oke
                    </h1>
                    <p className="text-xl md:text-2xl mb-10 font-light tracking-wide text-stone-200">
                        Weaving Tradition into Modern Royalty.
                    </p>
                    <div className="flex flex-col md:flex-row gap-4 justify-center">
                        <Link href="/shop" className="bg-brand-gold text-stone-950 px-8 py-4 uppercase tracking-widest font-bold hover:bg-white transition-colors">
                            Shop Collection
                        </Link>
                        <Link href="/about" className="border border-white text-white px-8 py-4 uppercase tracking-widest font-bold hover:bg-white hover:text-stone-950 transition-colors">
                            Our Story
                        </Link>
                    </div>
                </div>
            </section>

            {/* Featured Section */}
            <section className="py-24 px-4 bg-white">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-brand-blue mb-4">Latest Arrivals</h2>
                        <div className="w-24 h-1 bg-brand-gold mx-auto"></div>
                        <p className="mt-6 text-stone-600 max-w-2xl mx-auto">
                            Handwoven with precision, designed for the distinct. Explore our latest arrivals of authentic Aso Oke attire.
                        </p>
                    </div>

                    {products.length === 0 ? (
                        <div className="text-center text-stone-500 py-12">
                            <p>Our new collection is coming soon!</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {products.map((product) => (
                                <Link href={`/product/${product.slug}`} key={product._id} className="group cursor-pointer block">
                                    <div className="aspect-[3/4] bg-stone-100 relative overflow-hidden mb-4">
                                        {product.images && product.images[0] ? (
                                            <img
                                                src={product.images[0]}
                                                alt={product.name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                        ) : (
                                            <div className="absolute inset-0 bg-stone-200 flex items-center justify-center text-stone-400">
                                                No Image
                                            </div>
                                        )}
                                    </div>
                                    <h3 className="text-xl font-bold text-stone-900 group-hover:text-brand-blue transition-colors">{product.name}</h3>
                                    <p className="text-brand-burgundy font-medium mt-1">₦ {product.price.toLocaleString()}</p>
                                </Link>
                            ))}
                        </div>
                    )}

                    <div className="text-center mt-12">
                        <Link href="/shop" className="inline-block border-b-2 border-stone-900 pb-1 text-stone-900 hover:text-brand-gold hover:border-brand-gold transition-colors uppercase tracking-widest text-sm font-bold">
                            View All Products
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
