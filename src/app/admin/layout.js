import Link from 'next/link';
import LogoutButton from '@/components/LogoutButton';

export default function AdminLayout({ children }) {
    return (
        <div className="min-h-screen bg-stone-100 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-stone-900 text-stone-300 flex-shrink-0 hidden md:block">
                <div className="p-6">
                    <h2 className="text-2xl font-bold text-brand-gold mb-1">Omolola</h2>
                    <p className="text-xs uppercase tracking-widest text-stone-500">Admin Panel</p>
                </div>
                <nav className="mt-6">
                    <Link href="/admin" className="block px-6 py-3 hover:bg-stone-800 hover:text-white transition-colors">
                        Dashboard
                    </Link>
                    <Link href="/admin/products" className="block px-6 py-3 hover:bg-stone-800 hover:text-white transition-colors">
                        Products
                    </Link>
                    <Link href="/admin/orders" className="block px-6 py-3 hover:bg-stone-800 hover:text-white transition-colors">
                        Orders
                    </Link>
                    <div className="border-t border-stone-800 mt-6 pt-6 px-6">
                        <Link href="/" className="block py-2 text-sm hover:text-white">Back to Site</Link>
                        <LogoutButton className="block py-2 text-sm text-red-400 hover:text-red-300 mt-2" />
                    </div>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Mobile Header (visible only on small screens) */}
                <header className="bg-white border-b border-stone-200 p-4 md:hidden flex justify-between items-center">
                    <span className="font-bold">Admin</span>
                    <Link href="/" className="text-sm">Exit</Link>
                </header>

                <div className="flex-1 overflow-auto p-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
