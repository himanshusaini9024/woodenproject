import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setLoginModalState } from '@/store/modal/loginNewModalSlice'
import { getIsUserAuthorized } from '@/store/features/userSlice'

export default function NewCustomerCTA() {
    const isLoggedIn = useSelector(getIsUserAuthorized);

    const dispatch = useDispatch();

    const handleLogin = async () => {
        // setCookie('login-redirect', '/');
        dispatch(setLoginModalState({
            leadsourceId: 110,
            notes: 'Category Footer New Customer Lead',
        }));
    };
    if (isLoggedIn) {
        return null;
    }
    return (
        <div className="w-full bg-white text-center py-6 border border-secondary200 rounded-sm my-4">
            <p className="text-lg md:text-xl capitalize font-redhatMedium text-secondarytext tracking-wide  mb-4">See personalized recommendations</p>

            <div onClick={() => handleLogin()}>
                <button className="bg-primaryBg hover:bg-primary700 text-white font-redhatMedium tracking-wide text-base px-6 py-2 rounded-full transition">
                    Sign in
                </button>
            </div>

            <div className="mt-2 text-sm">
                <span
                    onClick={() => handleLogin()}
                    className="text-primaryBg text-sm font-redhatRegular  cursor-pointer"
                >
                    New customer? Start here.
                </span>
            </div>
        </div >
    )
}
