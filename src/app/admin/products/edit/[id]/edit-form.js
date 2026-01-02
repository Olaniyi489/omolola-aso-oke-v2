'use client';

import { useActionState } from 'react';
import { updateProduct } from '@/lib/admin-actions';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const initialState = {
    message: '',
};

export default function EditProductPage({ params, product }) {
    // We need to bind the ID to the action
    const updateProductWithId = updateProduct.bind(null, params.id);
    const [state, formAction, isPending] = useActionState(updateProductWithId, initialState);
    const router = useRouter();

    if (!product) return <div>Loading...</div>;

    return (
        <div className="max-w-2xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold text-stone-800">Edit Product</h1>
                <button onClick={() => router.back()} className="text-stone-500 hover:text-stone-900">Cancel</button>
            </div>

            <div className="bg-white shadow-sm p-8">
                <form action={formAction} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-stone-700 mb-1">Product Name</label>
                        <input name="name" type="text" defaultValue={product.name} required className="w-full border border-stone-300 p-3 focus:border-brand-gold focus:outline-none" />
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-stone-700 mb-1">Price (₦)</label>
                            <input name="price" type="number" defaultValue={product.price} required min="0" className="w-full border border-stone-300 p-3 focus:border-brand-gold focus:outline-none" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-stone-700 mb-1">Stock Quantity</label>
                            <input name="stock" type="number" defaultValue={product.stock} required min="0" className="w-full border border-stone-300 p-3 focus:border-brand-gold focus:outline-none" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-stone-700 mb-1">Category</label>
                        <select name="category" defaultValue={product.category} required className="w-full border border-stone-300 p-3 focus:border-brand-gold focus:outline-none bg-white">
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
                        <textarea name="description" defaultValue={product.description} rows="5" required className="w-full border border-stone-300 p-3 focus:border-brand-gold focus:outline-none"></textarea>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-stone-700 mb-1">Image URLs (Comma separated)</label>
                        <input name="images" type="text" defaultValue={product.images?.join(', ')} placeholder="https://example.com/img1.jpg, https://example.com/img2.jpg" className="w-full border border-stone-300 p-3 focus:border-brand-gold focus:outline-none" />
                    </div>

                    {state?.message && (
                        <div className="text-red-500 text-center">{state.message}</div>
                    )}

                    <button
                        type="submit"
                        disabled={isPending}
                        className="w-full bg-brand-blue text-white py-4 font-bold uppercase tracking-widest hover:bg-brand-burgundy transition-colors disabled:opacity-70"
                    >
                        {isPending ? 'Updating...' : 'Update Product'}
                    </button>
                </form>
            </div>
        </div>
    );
}
