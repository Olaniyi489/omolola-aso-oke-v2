'use client';

import Link from 'next/link';
import { useEffect } from 'react';

export default function SuccessPage() {
    useEffect(() => {
        localStorage.removeItem('cart');
        window.dispatchEvent(new Event('cart-updated'));
    }, []);

    return (
        <div className="min-h-screen flex items-center justify-center bg-stone-50 px-4">
            <div className="text-center max-w-lg">
                <h1 className="text-4xl font-bold text-brand-gold mb-6">Order Placed Successfully!</h1>
                <p className="text-stone-600 mb-8 text-lg">
                    Thank you for shopping with Omolola Aso Oke. We have sent a confirmation email to you.
                </p>
                <Link href="/shop" className="bg-stone-900 text-white px-8 py-4 uppercase tracking-widest font-bold hover:bg-brand-blue transition-colors">
                    Continue Shopping
                </Link>
            </div>
        </div>
    );
}
