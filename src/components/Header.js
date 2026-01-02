import Link from 'next/link';
import { getSession } from '@/lib/auth';
import LogoutButton from '@/components/LogoutButton';

export default async function Header() {
    const session = await getSession();

    return (
        <header className="bg-white border-b border-stone-100 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-20">

                {/* Logo */}
                <Link href="/" className="font-serif text-2xl font-bold text-stone-900 tracking-tighter">
                    Omolola<span className="text-brand-gold">.</span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-widest uppercase text-stone-600">
                    <Link href="/" className="hover:text-stone-900 transition-colors">Home</Link>
                    <Link href="/shop" className="hover:text-stone-900 transition-colors">Shop</Link>
                    <Link href="/about" className="hover:text-stone-900 transition-colors">Story</Link>
                </nav>

                {/* Actions */}
                <div className="flex items-center gap-6">
                    {session ? (
                        <div className="flex items-center gap-4 text-sm font-medium">
                            {session.role === 'admin' ? (
                                <Link href="/admin" className="text-brand-burgundy uppercase tracking-widest hover:underline">Admin</Link>
                            ) : (
                                <Link href="/orders" className="text-stone-600 hover:text-stone-900 uppercase tracking-widest">Orders</Link>
                            )}
                            <LogoutButton className="text-red-500 hover:text-red-700 uppercase tracking-widest ml-4" />
                        </div>
                    ) : (
                        <div className="flex items-center gap-4">
                            <Link href="/login" className="text-sm font-medium text-stone-600 hover:text-stone-900 uppercase tracking-widest">Login</Link>
                            <Link href="/signup" className="text-sm font-bold text-stone-900 bg-brand-gold px-4 py-2 hover:bg-stone-800 hover:text-white transition-colors uppercase tracking-widest">Sign Up</Link>
                        </div>
                    )}

                    <Link href="/cart" className="relative group">
                        <span className="sr-only">Cart</span>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 text-stone-800 group-hover:text-brand-gold transition-colors">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                        </svg>
                        {/* Client side cart count would be nice here using listener */}
                    </Link>
                </div>
            </div>
        </header>
    );
}
