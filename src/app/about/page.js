import Link from 'next/link';

export const metadata = {
    title: 'Our Story | Omolola Aso Oke',
    description: 'The legacy of weaving tradition into modern royalty.',
};

export default function AboutPage() {
    return (
        <div className="bg-stone-50 min-h-screen">
            {/* Hero */}
            <section className="relative h-[60vh] bg-stone-900 flex items-center justify-center text-center px-4 overflow-hidden">
                <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1523825036634-aab3cce05919?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center"></div>
                <div className="relative z-10 max-w-3xl mx-auto text-white">
                    <p className="text-brand-gold uppercase tracking-widest text-sm font-bold mb-4">The Legacy</p>
                    <h1 className="text-5xl md:text-6xl font-bold font-serif mb-6">Weaving Heritage</h1>
                    <p className="text-xl md:text-2xl font-light text-stone-200">
                        More than fabric. It is our identity, our culture, our crown.
                    </p>
                </div>
            </section>

            {/* Content */}
            <section className="py-20 px-4">
                <div className="max-w-4xl mx-auto prose prose-lg text-stone-700">
                    <p className="lead text-2xl font-serif text-brand-blue mb-8">
                        Omolola Aso Oke was born from a desire to preserve the rich Yoruba tradition of handwoven textiles while reinterpreting them for the contemporary African royalty.
                    </p>

                    <p>
                        "Aso Oke" (Top Cloth) has traditionally been the fabric of prestige among the Yoruba people of Nigeria. Worn for weddings, chieftaincy titles, and momentous celebrations, it signifies honor and wealth.
                    </p>

                    <p>
                        At Omolola, we collaborate directly with master weavers in Iseyin and Oyo, ensuring every thread carries the authenticity of generations past. We blend these timeless techniques with modern cuts and luxurious finishes to create Agbada, Iro & Buba, and accessories that stand apart.
                    </p>

                    <div className="my-12 border-l-4 border-brand-gold pl-6 italic text-stone-900 font-serif text-xl">
                        "We do not just sell clothes. We clothe you in glory."
                    </div>

                    <p>
                        Each piece in our collection is a testament to patience. A single Agbada can take weeks to weave and sew, resulting in a garment that is not just worn, but cherished.
                    </p>
                </div>
            </section>

            {/* CTA */}
            <section className="bg-brand-blue text-white py-20 text-center">
                <div className="max-w-2xl mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-6">Wear Your Culture</h2>
                    <p className="text-stone-300 mb-10 text-lg">Experience the elegance of authentic Aso Oke today.</p>
                    <Link href="/shop" className="bg-brand-gold text-stone-900 px-8 py-4 uppercase tracking-widest font-bold hover:bg-white transition-colors">
                        Shop the Collection
                    </Link>
                </div>
            </section>
        </div>
    );
}
