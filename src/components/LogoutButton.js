'use client';

import { logoutAction } from '@/lib/logout-action';

export default function LogoutButton({ className }) {
    return (
        <button
            onClick={() => logoutAction()}
            className={`text-left w-full hover:bg-stone-800 hover:text-white transition-colors ${className}`}
        >
            Logout
        </button>
    );
}
