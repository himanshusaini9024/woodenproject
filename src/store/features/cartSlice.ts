import { apiService } from '@/services/ApiService';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { getCookie, setCookie } from 'cookies-next';

// Safe parse function for cookies
export function getParsedCartItems(): any[] {
  try {
    // const raw = getCookie('woodenstreetCartItems') || '[]';
    const raw = localStorage.getItem('woodenstreetCartItems') || '[]';
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

export function getProductCount() {
  try {
    const count = Number(localStorage.getItem('pcount')) || 0;
    return count;
  } catch (error) {
    return 0;
  }
}

// Define the shape of the cart state
interface CartState {
  items: any[];
  userId?: string | null;
  cartCount: number;
}

// Define the initial state
const initialState: CartState = {
  items: typeof window !== 'undefined' ? getParsedCartItems() : [],
  userId:
    typeof window !== 'undefined'
      ? localStorage.getItem('woodenstreetCartUserId')
      : null,
  cartCount: getProductCount(),
};

export const getCartProducts = createAsyncThunk('getCartProducts', async () => {
  if (typeof window === 'undefined') return;

  const token = localStorage.getItem('woodenstreetUserAuthToken');
  const cartItemsRaw = localStorage.getItem('woodenstreetCartItems');
  const woodenstreetCartItems = cartItemsRaw ? JSON.parse(cartItemsRaw) : [];

  if (woodenstreetCartItems.length === 0)
    return { data: { data: { products: [] } } };

  const response = await apiService.post(`getAllProducts`, {}, !!token);
  return response;
});

export const addtoCart = createAsyncThunk(
  'addCartProduct',
  async (data: any, thunkAPI) => {
    const token = getCookie('woodenstreetUserAuthToken');
    if (token) {
      const response: any = await apiService.post(`addCartProduct`, data, true);
      const totalQuantity = response?.data?.data?.totalQuantity || 0;
      await thunkAPI.dispatch(updateCartSummary({ count: totalQuantity }));
      localStorage.setItem('pcount', totalQuantity);

      return response;
    }
  }
);

export const updateCart = createAsyncThunk(
  'updateCart',
  async (data: any, { dispatch }) => {
    const token = getCookie('woodenstreetUserAuthToken');
    if (token) {
      const response: any = await apiService.put(`updateCart`, '', data, true);
      const totalQuantity = response?.data?.data?.totalQuantity || 0;
      localStorage.setItem('pcount', totalQuantity);

      await dispatch(updateCartSummary({ count: totalQuantity }));

      return response;
    }
  }
);

export const removeFromCart = createAsyncThunk(
  'removeCartProduct',
  async (data: any, { dispatch }) => {
    const response: any = await apiService.post(
      `removeCartProduct`,
      data,
      true
    );
    const totalQuantity = response?.data?.data?.totalQuantity || 0;
    localStorage.setItem('pcount', totalQuantity);

    await dispatch(updateCartSummary({ count: totalQuantity }));

    return response;
  }
);

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // Add item to cart
    addItem(state: CartState, action: PayloadAction<any>) {
      if (action.payload.quantity > 10) {
        console.warn(
          'Cannot add more than 10 items of the same product to the cart.'
        );
        return;
      }
      if (!Array.isArray(state.items)) {
        state.items = [];
      }

      syncCartFromLocalStorage();

      const item = state.items.find(
        (item: any) => item.product_id === action.payload.product_id
      );

      const fbqData = {
        type: 'track',
        event: 'AddToCart',
        data: {
          content_name: action.payload.name,
          content_category: '',
          content_ids: action.payload.sku,
          content_type: '',
          value: action.payload.special_price,
          currency: 'INR',
          brand_name: 'Wooden Street',
        },
      };

      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'add_to_cart',
        ecommerce: {
          items: [
            {
              item_id: action.payload.product_id,
              item_name: action.payload.name,
              affiliation: 'woodenstreet',
              coupon: '', // Should be passed from config
              discount: action.payload.special_price,
              index: 0,
              item_brand: '',
              item_list_name: '',
              item_variant: '',
              location_id: '',
              price: action.payload.price,
              quantity: 1,
            },
          ],
        },
      });

      if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
        window.fbq(fbqData.type, fbqData.event, fbqData.data);
      }

      if (item) {
        item.quantity = Math.min(item.quantity + action.payload.quantity, 10);
      } else {
        const newItem = {
          ...action.payload,
          quantity: Math.min(action.payload.quantity, 10),
        };
        state.items.push(newItem);
      }
      // setCookie('woodenstreetCartItems', state.items, {
      //   maxAge: 60 * 60 * 24 * 30,
      // });
      localStorage.setItem(
        'woodenstreetCartItems',
        JSON.stringify(state.items)
      );
    },
    updateQuantity(state: CartState, action: PayloadAction<any>) {
      const item = state.items.find(
        (item: any) => item.product_id === action.payload.product_id
      );
      syncCartFromLocalStorage();
      if (item) {
        item.quantity = action.payload.quantity;
      }
      localStorage.setItem(
        'woodenstreetCartItems',
        JSON.stringify(state.items)
      );
    },
    // Remove item from cart
    removeItem(state: CartState, action: PayloadAction<number>) {
      state.items = state.items.filter(
        (item: any) => item.product_id !== action.payload
      );
      syncCartFromLocalStorage();
      localStorage.setItem(
        'woodenstreetCartItems',
        JSON.stringify(state.items)
      );
    },
    // Clear cart
    clearCart(state: CartState) {
      state.items = [];
      localStorage.setItem('woodenstreetCartItems', JSON.stringify([]));
    },
    // Set user ID (for logged-in users)
    setUserId(state: CartState, action: PayloadAction<string>) {
      state.userId = action.payload;
      setCookie('woodenstreetCartUserId', state.userId);
    },
    // Clear user ID (for logged-out users)
    clearUserId(state: CartState) {
      state.userId = undefined;
      setCookie('woodenstreetCartUserId', state.userId);
    },
    syncCartFromLocalStorage(state: CartState) {
      if (typeof window !== 'undefined') {
        const items = getParsedCartItems();
        state.items = items;
      }
    },
    updateCartSummary(state, action: PayloadAction<{ count: number }>) {
      state.cartCount = action.payload.count;
    },
    // addOrUpdateItem(state: CartState, action: PayloadAction<any>) {
    //   const currentCart = getParsedCartItems();

    //   const existingItemIndex = state.items.findIndex(
    //     (item) => item.product_id === action.payload.product_id
    //   );

    //   if (existingItemIndex !== -1) {
    //     // Item exists → update quantity
    //     state.items[existingItemIndex].quantity += action.payload.quantity ?? 1;
    //   } else {
    //     // New item → push to cart
    //     const newItem = {
    //       ...action.payload,
    //       quantity: action.payload.quantity ?? 1,
    //       comboId: action.payload.comboId ?? '0',
    //     };
    //     state.items.push(newItem);
    //   }

    //   // Sync cart count and localStorage
    //   state.cartCount = state.items.reduce(
    //     (sum, item) => sum + item.quantity,
    //     0
    //   );
    //   localStorage.setItem(
    //     'woodenstreetCartItems',
    //     JSON.stringify(state.items)
    //   );
    //   localStorage.setItem('pcount', state.cartCount.toString());
    // },
    // addOrUpdateItem(state: CartState, action: PayloadAction<any>) {
    //   const comboId = action.payload.comboId ?? '0';

    //   // Get latest cart from localStorage to avoid stale state/proxy issues
    //   const currentCart = getParsedCartItems();

    //   const existingIndex = currentCart.findIndex(
    //     (item) =>
    //       item.product_id === action.payload.product_id &&
    //       item.comboId === comboId
    //   );

    //   if (existingIndex !== -1) {
    //     currentCart[existingIndex].quantity += action.payload.quantity ?? 1;
    //   } else {
    //     currentCart.push({
    //       ...action.payload,
    //       quantity: action.payload.quantity ?? 1,
    //       comboId,
    //     });
    //   }

    //   // Save back to localStorage
    //   localStorage.setItem(
    //     'woodenstreetCartItems',
    //     JSON.stringify(currentCart)
    //   );
    //   const totalCount = currentCart.reduce(
    //     (acc, item) => acc + item.quantity,
    //     0
    //   );
    //   localStorage.setItem('pcount', totalCount.toString());

    //   // Sync Redux state from updated localStorage
    //   state.items = currentCart;
    //   state.cartCount = totalCount;
    // },
  },
  extraReducers: (builder) => {
    builder.addCase(getCartProducts.fulfilled, (state, action: any) => {
      const products = action.payload?.data?.data?.products;

      // ⚠️ Guard: if response is missing or empty, DO NOT overwrite localStorage
      if (!products || products.length === 0) {
        const token = localStorage.getItem('woodenstreetUserAuthToken');
        if (!token || token === 'undefined' || token === 'null') {
          console.warn(
            '[Guest] getCartProducts returned empty, skipping overwrite'
          );
          return;
        }
      }

      // ✅ Safe to hydrate cart
      state.items = products.map((product: any) => {
        product.product_id = product.product_id ?? product.productId;
        return product;
      });

      localStorage.setItem(
        'woodenstreetCartItems',
        JSON.stringify(state.items)
      );
    });
  },
});

export const {
  addItem,
  removeItem,
  clearCart,
  setUserId,
  clearUserId,
  updateQuantity,
  syncCartFromLocalStorage,
  updateCartSummary,
  // addOrUpdateItem,
} = cartSlice.actions;

export default cartSlice.reducer;
