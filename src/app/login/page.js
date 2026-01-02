'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { loginAction } from '@/lib/actions';

const initialState = {
    message: '',
};

export default function LoginPage() {
    const [state, formAction, isPending] = useActionState(loginAction, initialState);

    return (
        <div className="min-h-screen flex items-center justify-center bg-stone-50 px-4">
            <div className="w-full max-w-md bg-white p-8 shadow-2xl border-t-4 border-brand-gold">
                <div className="text-center mb-10">
                    <h1 className="text-3xl font-bold text-brand-blue mb-2">Welcome Back</h1>
                    <p className="text-stone-500">Sign in to your account</p>
                </div>

                <form action={formAction} className="space-y-6">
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
                        {isPending ? 'Signing In...' : 'Sign In'}
                    </button>
                </form>

                <div className="mt-8 text-center text-sm text-stone-600">
                    <p>Don't have an account? <Link href="/signup" className="text-brand-gold font-bold hover:underline">Create one</Link></p>
                </div>
            </div>
        </div>
    );
}
