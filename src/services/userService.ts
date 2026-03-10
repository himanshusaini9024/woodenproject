import store, { resetStore } from '@/store';
import {
  clearCart,
  getParsedCartItems,
  updateCartSummary,
} from '@/store/features/cartSlice';
import {
  resetUserDetails,
  setIsUserAuthorized,
  setUserDetails,
} from '@/store/features/userSlice';
import { sumValuesByKey } from '@/utils/common';
import { googleLogout } from '@react-oauth/google';
import axios from 'axios';
import { deleteCookie, getCookie, setCookie } from 'cookies-next';
import { apiService } from './ApiService';
const AUTO_LOGOUT_DURATION = 3 * 60 * 60 * 1000;
export const userService = {
  register,
  login,
  logout,
  checkOtp,
  loginWithOtp,
  verifyOtp,
  forgotWithEmail,
  verifyForgotOtp,
  loginWithSocial,
  checkTokenExpire,
  sendOtp,
  updateCustomerLogin,
  checkOtpWithOutDetail,
  saveBannerImpression,
};

async function register(formData: any) {
  const response = await apiService.post(`register`, formData);
  return response;
}

export function setLoggedUserDetails(response: any) {
  localStorage.setItem('loginTime', new Date().toISOString());
  const pincode = response?.data?.pincode;
  if (pincode) {
    setCookie('pincode', pincode);
    setCookie('state', response?.data?.state);
    setCookie('city', response?.data?.city);
  }
  store.dispatch(setUserDetails(response.data));
  setCookie('isUserAuthenticated', true, {
    maxAge: AUTO_LOGOUT_DURATION,
    path: '/',
  });
  setCookie('woodenstreetUserAuthToken', response.data.token, {
    maxAge: AUTO_LOGOUT_DURATION,
    path: '/',
  });
  store.dispatch(setIsUserAuthorized(true));
  const productInfo =
    response?.data?.cart &&
    response?.data.cart !== '' &&
    response?.data.cart !== '[]'
      ? JSON.parse(response?.data.cart)
      : [];
  const countProduct = Array.isArray(productInfo) ? productInfo : [];
  const totalQty = sumValuesByKey(countProduct, 'quantity');
  localStorage.setItem('pcount', totalQty);
  store.dispatch(updateCartSummary({ count: totalQty }));

  checkTokenExpire();
}

async function login(formData: any) {
  const response = await apiService.post(`login`, formData);
  if (response.code == 200) {
    setLoggedUserDetails(response);
    await syncCartWithServer();
  }
  return response;
}

async function sendOtp(formData: any) {
  const response = await apiService.post(`sendOtp`, formData);
  return response;
}

async function loginWithOtp(formData: any) {
  const response = await apiService.post(`loginWithOtp`, formData);
  return response;
}

async function forgotWithEmail(formData: any) {
  const response = await apiService.post(`forgotPassword`, formData);
  return response;
}

function logout() {
  delete axios.defaults.headers.common.Authorization;
  store.dispatch(clearCart());
  store.dispatch(resetUserDetails());
  store.dispatch(setIsUserAuthorized(false));
  deleteCookie('woodenstreetUserAuthToken');
  deleteCookie('isUserAuthenticated');
  deleteCookie('first-order-discount');
  sessionStorage.removeItem('appliedCoupon');
  localStorage.removeItem('cartLead');
  localStorage.removeItem('loginTime');
  localStorage.removeItem('customerDetails');
  localStorage.removeItem('woodenstreetCartItems');
  localStorage.removeItem('pcount');
  sessionStorage.removeItem('appliedCoupondiscount');

  googleLogout();
  if (typeof window !== 'undefined') {
    (window as any).FB?.getLoginStatus((response: any) => {
      if (response.status === 'connected') {
        (window as any).FB.logout();
      }
    });
  }
  // Router.push('/');
  window.location.replace('/');
  resetStore();
}

async function checkOtp(formData: any) {
  const response = await apiService.post(`checkOtp`, formData);
  if (response.code == 200) {
    setLoggedUserDetails(response);
    await syncCartWithServer();
  }
  return response;
}

async function verifyOtp(formData: any) {
  const response = await apiService.post(`verifyOtp`, formData);
  if (response.code == 200) {
    setLoggedUserDetails(response);
    await syncCartWithServer();
  }
  return response;
}

async function verifyForgotOtp(formData: any) {
  const response = await apiService.post(`verifyForgotPasswordOtp`, formData);
  return response;
}

async function loginWithSocial(formData: any) {
  const response = await apiService.post(`socialLogin`, formData);
  if (response.code == 200) {
    setLoggedUserDetails(response);
    await syncCartWithServer();
  }
  return response;
}

function checkTokenExpire() {
  const checkSession = () => {
    const loginTime = localStorage.getItem('loginTime');

    if (loginTime) {
      const elapsed = new Date().getTime() - new Date(loginTime).getTime();
      if (elapsed > AUTO_LOGOUT_DURATION) {
        userService.logout();
      }
    }
  };
  let intervalId: any = '';
  if (getCookie('isUserAuthenticated')) {
    intervalId = setInterval(checkSession, 60 * 1000);
  } else {
    clearInterval(intervalId);
  }
}

export async function syncCartWithServer() {
  const cartCookieraw = getParsedCartItems();
  if (cartCookieraw?.length) {
    const cartCookie = cartCookieraw.map((item) => ({
      quantity: String(item.quantity),
      productId: String(item.product_id),
      comboId: String(item.comboId ?? 0),
    }));

    const result: any = await apiService.post(
      'loginAddCartProduct',
      cartCookie,
      true
    );
    const totalQty = result?.data?.data?.totalQuantity;
    localStorage.setItem('pcount', totalQty);
    store.dispatch(updateCartSummary({ count: totalQty }));
  }
}

async function updateCustomerLogin(formData: any) {
  const response = await apiService.post(`updateCustomerLogin`, formData);
  const formDataOtp = {
    type: 'sendOtp',
    otp: formData.live_id,
    identifier: formData.telephone,
  };

  await checkOtp(formDataOtp);
  return response;
}

async function checkOtpWithOutDetail(formData: any) {
  const response = await apiService.post(`checkOtp`, formData);
  return response;
}

async function saveBannerImpression(formData: any) {
  console.log("🚀 ~ saveBannerImpression ~ formData:", formData)
  const response = await apiService.post(`banner-impression`, formData);
  return response;
}