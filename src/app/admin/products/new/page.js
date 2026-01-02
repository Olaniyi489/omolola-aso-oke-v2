'use client';

import { useActionState } from 'react';
import { createProduct } from '@/lib/admin-actions';
import { useRouter } from 'next/navigation';

const initialState = {
    message: '',
};

export default function NewProductPage() {
    const [state, formAction, isPending] = useActionState(createProduct, initialState);
    const router = useRouter();

    return (
        <div className="max-w-2xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold text-stone-800">New Product</h1>
                <button onClick={() => router.back()} className="text-stone-500 hover:text-stone-900">Cancel</button>
            </div>

            <div className="bg-white shadow-sm p-8">
                <form action={formAction} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-stone-700 mb-1">Product Name</label>
                        <input name="name" type="text" required className="w-full border border-stone-300 p-3 focus:border-brand-gold focus:outline-none" />
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-stone-700 mb-1">Price (₦)</label>
                            <input name="price" type="number" required min="0" className="w-full border border-stone-300 p-3 focus:border-brand-gold focus:outline-none" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-stone-700 mb-1">Stock Quantity</label>
                            <input name="stock" type="number" required min="0" className="w-full border border-stone-300 p-3 focus:border-brand-gold focus:outline-none" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-stone-700 mb-1">Category</label>
                        <select name="category" required className="w-full border border-stone-300 p-3 focus:border-brand-gold focus:outline-none bg-white">
                            <option value="">Select Category</option>
                            <option value="Agbada">Agbada</option>
                            <option value="Iro & Buba">Iro & Buba</option>
                            <option value="Caps & Gele">Caps & Gele</option>
                            <option value="Fabric">Fabric (Yards)</option>
                            <option value="Accessories">Accessories</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-stone-700 mb-1">Description</label>
                        <textarea name="description" rows="5" required className="w-full border border-stone-300 p-3 focus:border-brand-gold focus:outline-none"></textarea>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-stone-700 mb-1">Image URLs (Comma separated)</label>
                        <input name="images" type="text" placeholder="https://example.com/img1.jpg, https://example.com/img2.jpg" className="w-full border border-stone-300 p-3 focus:border-brand-gold focus:outline-none" />
                        <p className="text-xs text-stone-500 mt-1">For demo purposes, simply paste public image URLs here.</p>
                    </div>

                    {state?.message && (
                        <div className="text-red-500 text-center">{state.message}</div>
                    )}

                    <button
                        type="submit"
                        disabled={isPending}
                        className="w-full bg-brand-blue text-white py-4 font-bold uppercase tracking-widest hover:bg-brand-burgundy transition-colors disabled:opacity-70"
                    >
                        {isPending ? 'Propagating...' : 'Create Product'}
                    </button>
                </form>
            </div>
        </div>
    );
}
