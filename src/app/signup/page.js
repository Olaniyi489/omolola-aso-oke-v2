'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { signup } from '@/lib/actions';

const initialState = {
    message: '',
};

export default function SignupPage() {
    const [state, formAction, isPending] = useActionState(signup, initialState);

    return (
        <div className="min-h-screen flex items-center justify-center bg-stone-50 px-4">
            <div className="w-full max-w-md bg-white p-8 shadow-2xl border-t-4 border-brand-gold">
                <div className="text-center mb-10">
                    <h1 className="text-3xl font-bold text-brand-blue mb-2">Join Omolola</h1>
                    <p className="text-stone-500">Create your account</p>
                </div>

                <form action={formAction} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-stone-700 mb-1">Full Name</label>
                        <input
                            type="text"
                            name="name"
                            required
                            className="w-full border border-stone-300 px-4 py-3 focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-colors"
                            placeholder="Omolola Adebayo"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-stone-700 mb-1">Email Address</label>
                        <input
                            type="email"
                            name="email"
                            required
                            className="w-full border border-stone-300 px-4 py-3 focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-colors"
                            placeholder="you@example.com"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-stone-700 mb-1">Password</label>
                        <input
                            type="password"
                            name="password"
                            required
                            className="w-full border border-stone-300 px-4 py-3 focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-colors"
                            placeholder="••••••••"
                        />
                    </div>

                    {state?.message && (
                        <div className="text-red-600 text-sm text-center">{state.message}</div>
                    )}

                    <button
                        type="submit"
                        disabled={isPending}
                        className="w-full bg-brand-blue text-white py-3 font-semibold uppercase tracking-wider hover:bg-brand-burgundy transition-colors disabled:opacity-70"
                    >
                        {isPending ? 'Creating Account...' : 'Create Account'}
                    </button>
                </form>

                <div className="mt-8 text-center text-sm text-stone-600">
                    <p>Already have an account? <Link href="/login" className="text-brand-gold font-bold hover:underline">Sign In</Link></p>
                </div>
            </div>
        </div>
    );
}
