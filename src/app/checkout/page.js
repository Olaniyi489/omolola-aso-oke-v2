'use client';

import { useState, useEffect } from 'react';
import { placeOrder } from '@/lib/order-actions';
import { useActionState } from 'react';

// Wrapper to handle cart state injection into server action
export default function CheckoutPage() {
    const [cart, setCart] = useState([]);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const localCart = JSON.parse(localStorage.getItem('cart') || '[]');
        setCart(localCart);
        setMounted(true);
    }, []);

    const placeOrderWithCart = placeOrder.bind(null, cart);
    const [state, formAction, isPending] = useActionState(placeOrderWithCart, { message: '' });

    if (!mounted) return null;

    const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    if (cart.length === 0) {
        return <div className="p-20 text-center">Your cart is empty.</div>;
    }

    return (
        <div className="bg-white min-h-screen py-20 px-4">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold text-stone-900 mb-10 text-center">Checkout</h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div>
                        <h2 className="text-xl font-bold mb-6 text-brand-blue">Shipping Information</h2>
                        <form action={formAction} id="checkout-form" className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-stone-700 mb-1">Full Name</label>
                                <input name="name" required className="w-full border border-stone-300 p-3" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-stone-700 mb-1">Email</label>
                                <input name="email" type="email" required className="w-full border border-stone-300 p-3" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-stone-700 mb-1">Phone</label>
                                <input name="phone" type="tel" required className="w-full border border-stone-300 p-3" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-stone-700 mb-1">Address</label>
                                <input name="street" required className="w-full border border-stone-300 p-3" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-stone-700 mb-1">City</label>
                                    <input name="city" required className="w-full border border-stone-300 p-3" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-stone-700 mb-1">State</label>
                                    <input name="state" required className="w-full border border-stone-300 p-3" />
                                </div>
                            </div>

                            {state?.message && <div className="text-red-500 text-sm mt-2">{state.message}</div>}
                        </form>
                    </div>

                    <div className="bg-stone-50 p-8 h-fit">
                        <h2 className="text-xl font-bold mb-6 text-brand-blue">Order Summary</h2>
                        <div className="space-y-4 mb-6">
                            {cart.map((item, i) => (
                                <div key={i} className="flex justify-between text-sm">
                                    <span>{item.name} x {item.quantity}</span>
                                    <span>₦ {(item.price * item.quantity).toLocaleString()}</span>
                                </div>
                            ))}
                        </div>
                        <div className="border-t border-stone-200 pt-4 flex justify-between font-bold text-lg mb-8">
                            <span>Total</span>
                            <span>₦ {total.toLocaleString()}</span>
                        </div>

                        <button
                            type="submit"
                            form="checkout-form"
                            disabled={isPending}
                            className="w-full bg-brand-gold text-stone-900 py-4 font-bold uppercase tracking-widest hover:bg-stone-900 hover:text-white transition-colors disabled:opacity-70"
                        >
                            {isPending ? 'Processing...' : 'Place Order'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
