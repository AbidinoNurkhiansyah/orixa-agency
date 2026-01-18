'use client';

import { useAuthStore } from '@/store';
import { useRouter } from 'next/navigation';

export function useAuth() {
    const { user, token, logout } = useAuthStore();
    const router = useRouter();

    const handleLogout = () => {
        logout();
        router.push('/auth/login');
    };

    return {
        user,
        token,
        isLoggedIn: !!user,
        role: user?.role,
        logout: handleLogout,
    };
}
