'use client';

import LoginNew from '@/layout/components/auth/LoginNew';
import { RootState } from '@/store';
import { setLoginModalState } from '@/store/modal/loginNewModalSlice';
import { getCookie } from '@/utils/common';
import { usePathname } from 'next/navigation';
import React, { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';

export default function LoginModalContainer() {
    const dispatch = useDispatch();
    const showLoginModal = useSelector((state: RootState) => state.loginNewModal.showLoginModal);
    const isUserAuthorized = getCookie('isUserAuthenticated');
    const timerRef = useRef<NodeJS.Timeout | null>(null);
    const pathname = usePathname();
    const layoutRoutes: string[] = ['/cart', '/guest', '/payment'];

    useEffect(() => {
        if (isUserAuthorized) return;

        // 🚫 Skip auto-open on cart page
        if (layoutRoutes.includes(pathname)) return;

        const alreadyShown = sessionStorage.getItem('loginModalShown');
        if (!alreadyShown) {
            timerRef.current = setTimeout(() => {
                dispatch(setLoginModalState(true));
                sessionStorage.setItem('loginModalShown', 'true');
            }, 10_000);

            return () => {
                if (timerRef.current) clearTimeout(timerRef.current);
            };
        }
    }, [dispatch, isUserAuthorized]);

    if (isUserAuthorized || !showLoginModal) return null;

    return <LoginNew />;
}