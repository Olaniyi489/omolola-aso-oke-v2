'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AddToCart({ product }) {
    const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || '');
    const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || '');
    const router = useRouter();

    const handleAddToCart = () => {
        // Basic LocalStorage Cart Implementation for now
        const cartItem = {
            productId: product._id,
            name: product.name,
            price: product.price,
            image: product.images?.[0],
            size: selectedSize,
            color: selectedColor,
            quantity: 1
        };

        const existingCart = JSON.parse(localStorage.getItem('cart') || '[]');

        const existingItemIndex = existingCart.findIndex(
            item => item.productId === cartItem.productId && item.size === cartItem.size && item.color === cartItem.color
        );

        if (existingItemIndex > -1) {
            existingCart[existingItemIndex].quantity += 1;
        } else {
            existingCart.push(cartItem);
        }

        localStorage.setItem('cart', JSON.stringify(existingCart));

        // Dispatch event for header to update (if we implement that listener)
        window.dispatchEvent(new Event('cart-updated'));

        alert('Added to cart!'); // Temporary feedback
    };

    return (
        <div className="space-y-6">
            {/* Options */}
            <div className="space-y-4">
                {product.sizes?.length > 0 && (
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-widest text-stone-900 mb-2">Size</h3>
                        <div className="flex gap-2">
                            {product.sizes.map(size => (
                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    className={`w-12 h-12 flex items-center justify-center border transition-all
                    ${selectedSize === size
                                            ? 'bg-stone-900 text-white border-stone-900'
                                            : 'bg-white text-stone-600 border-stone-300 hover:border-stone-900'}`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {product.colors?.length > 0 && (
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-widest text-stone-900 mb-2">Color</h3>
                        <div className="flex gap-2">
                            {product.colors.map(color => (
                                <button
                                    key={color}
                                    onClick={() => setSelectedColor(color)}
                                    className={`px-4 py-2 border transition-all text-sm
                    ${selectedColor === color
                                            ? 'bg-stone-900 text-white border-stone-900'
                                            : 'bg-white text-stone-600 border-stone-300 hover:border-stone-900'}`}
                                >
                                    {color}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Action */}
            <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="w-full bg-brand-gold text-stone-900 py-4 font-bold uppercase tracking-widest hover:bg-white hover:text-brand-gold hover:border hover:border-brand-gold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
        </div>
    );
}
