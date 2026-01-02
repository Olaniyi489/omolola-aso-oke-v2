'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function CartPage() {
    const [cart, setCart] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Load local cart
        const localCart = JSON.parse(localStorage.getItem('cart') || '[]');
        setCart(localCart);
        setLoading(false);
    }, []);

    const updateQuantity = (index, delta) => {
        const newCart = [...cart];
        newCart[index].quantity += delta;
        if (newCart[index].quantity < 1) newCart[index].quantity = 1;
        setCart(newCart);
        localStorage.setItem('cart', JSON.stringify(newCart));
        window.dispatchEvent(new Event('cart-updated')); // Sync
    };

    const removeItem = (index) => {
        const newCart = cart.filter((_, i) => i !== index);
        setCart(newCart);
        localStorage.setItem('cart', JSON.stringify(newCart));
        window.dispatchEvent(new Event('cart-updated')); // Sync
    };

    const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    if (loading) return <div className="min-h-screen flex items-center justify-center">Loading Cart...</div>;

    return (
        <div className="bg-white min-h-screen py-20">
            <div className="max-w-6xl mx-auto px-4">
                <h1 className="text-3xl font-bold text-stone-900 mb-10">Shopping Cart</h1>

                {cart.length === 0 ? (
                    <div className="text-center py-20 bg-stone-50">
                        <p className="text-xl text-stone-500 mb-6">Your cart is empty.</p>
                        <Link href="/shop" className="bg-brand-blue text-white px-8 py-3 uppercase tracking-widest text-sm font-bold hover:bg-brand-burgundy">
                            Start Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="flex flex-col lg:flex-row gap-12">
                        {/* Cart Items */}
                        <div className="flex-1 space-y-6">
                            {cart.map((item, index) => (
                                <div key={index} className="flex gap-6 border-b border-stone-100 pb-6">
                                    <div className="w-24 h-24 bg-stone-100 relative overflow-hidden flex-shrink-0">
                                        {item.image ? (
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="absolute inset-0 flex items-center justify-center text-stone-400 text-xs">No Img</div>
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start mb-2">
                                            <h3 className="text-lg font-bold text-stone-900">{item.name}</h3>
                                            <p className="text-brand-gold font-bold">₦ {(item.price * item.quantity).toLocaleString()}</p>
                                        </div>
                                        <p className="text-sm text-stone-500 mb-4">Size: {item.size} | Color: {item.color}</p>

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center border border-stone-300">
                                                <button onClick={() => updateQuantity(index, -1)} className="px-3 py-1 text-stone-600 hover:bg-stone-100">-</button>
                                                <span className="px-3 py-1 text-sm font-medium">{item.quantity}</span>
                                                <button onClick={() => updateQuantity(index, 1)} className="px-3 py-1 text-stone-600 hover:bg-stone-100">+</button>
                                            </div>
                                            <button onClick={() => removeItem(index)} className="text-red-500 text-sm hover:underline">Remove</button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Summary */}
                        <div className="w-full lg:w-96">
                            <div className="bg-stone-50 p-8">
                                <h3 className="text-lg font-bold text-stone-900 mb-6">Order Summary</h3>

                                <div className="flex justify-between mb-4 text-stone-600">
                                    <span>Subtotal</span>
                                    <span>₦ {total.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between mb-4 text-stone-600">
                                    <span>Shipping</span>
                                    <span>Calculated at checkout</span>
                                </div>

                                <div className="border-t border-stone-200 pt-4 mt-4 flex justify-between text-lg font-bold text-stone-900 mb-8">
                                    <span>Total</span>
                                    <span>₦ {total.toLocaleString()}</span>
                                </div>

                                <Link href="/checkout" className="block w-full text-center bg-brand-gold text-stone-900 py-4 font-bold uppercase tracking-widest hover:bg-stone-900 hover:text-white transition-colors">
                                    Checkout
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
