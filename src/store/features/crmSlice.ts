/* eslint-disable @typescript-eslint/no-unused-vars */
import { apiService } from '@/services/ApiService';
import { trackEvent, trackWebengageUser } from '@/utils/webEngage';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getCookie } from 'cookies-next';
import store from '..';
import { prepareLeadPost } from '@/utils/leadUtils';
 
interface CRMState {
  isMobile: boolean;
}
 
const initialState: CRMState = { isMobile: false };
 
export const addZendeskticket = createAsyncThunk(
  'createTicket',
  async (params: any) => {
    const { post, token } = await prepareLeadPost(params);
    const res = await apiService.post(`zendesk/createTicket`, post, !token);
    return res;
  }
);
 
// Store Page, Home Page Button
export const addRequestcallback = createAsyncThunk(
  'addRequestcallback',
  async (params: any) => {
    const { post, token } = await prepareLeadPost(params);
    const response = await apiService.post(
      `crm/addrequestcallback`,
      post,
      !token
    );
    return response;
  }
);
 
// Product Page
export const addPriseDropLeads = createAsyncThunk(
  'addPriseDropLeads',
  async (params: any) => {
    const { post, token } = await prepareLeadPost(params);
    const response = await apiService.post(
      `crm/addPriseDropLeads`,
      post,
      !token
    );
 
    if (typeof window.webengage !== 'undefined' && window.webengage) {
      try {
        trackWebengageUser({
          id: post.phone,
          phone: post.phone,
          firstname: post.name,
        });
        trackEvent('Add Price drop  Lead ', {
          name: post.name,
          phone: post.phone,
          customerRequestPrice: post.price,
          price: post.leadbaseprice,
          deviceType: post?.deviceType,
          pageSource: post?.pageSource,
          categoryId: post.categoryId,
          productId: post.productId,
        });
      } catch (error) {
        console.error('Web Engage Price drop error');
      }
    }
 
    return response;
  }
);
 
// Product page pin (if pin not available)
export const addProductPinLeads = createAsyncThunk(
  'addProductPinLeads',
  async (params: any) => {
    const { post, token } = await prepareLeadPost(params);
    const response = await apiService.post(
      `crm/addProductPinLeads`,
      post,
      !token
    );
    return response;
  }
);
 
export const addSignupLead = createAsyncThunk(
  'addSignupLead',
  async (params: any) => {
    const { post, token } = await prepareLeadPost(params);
    const response = await apiService.post(`crm/addSignupLead`, post, !token);
 
    if (typeof window.webengage !== 'undefined' && window.webengage) {
      try {
        trackWebengageUser({
          id: post.telephone,
          phone: post.telephone,
        });
        trackEvent('Add Sign up Lead ', {
          phone: post.telephone,
          deviceType: post?.deviceType,
          pageSource: post?.pageSource,
          pincode: post.pincode,
          city: post.city,
        });
      } catch (error) {
        console.error('Web Engage Pin code error');
      }
    }
 
    return response;
  }
);
export const addSignupLeads = createAsyncThunk(
  'addSignupLeads',
  async (params: any) => {
    const { post, token } = await prepareLeadPost(params);
    const response = await apiService.post(`crm/addSignupLeads`, post, !token);
 
    if (typeof window.webengage !== 'undefined' && window.webengage) {
      try {
        trackWebengageUser({
          id: post.phone,
          phone: post.phone,
        });
        trackEvent('Add Sign up Lead ', {
          phone: post.phone,
          pageSource: post?.pageSource,
          pincode: post.pincode,
          device: post?.deviceType,
          city: post.city,
        });
      } catch (error) {
        console.error('Web Engage Pin code error');
      }
    }
    return response;
  }
);
// Home page, Fast Delivery
export const addPincodeLead = createAsyncThunk(
  'addPincodeLead',
  async (params: any) => {
    const { post, token } = await prepareLeadPost(params);
    const response = await apiService.post(`crm/addPincodeLead`, post, !token);
 
    if (typeof window.webengage !== 'undefined' && window.webengage) {
      try {
        trackWebengageUser({
          id: post.mobile,
          phone: post.mobile,
        });
        trackEvent('Pincode Added ', {
          phone: post.mobile,
          pageSource: post.pageSource,
          pincode: post.pincode,
          device: post.deviceType,
        });
      } catch (error) {
        console.error('Web Engage Pin code error');
      }
    }
 
    return response;
  }
);
 
export const customerJourenyDetails = createAsyncThunk(
  'customerJourenyDetails',
  async (params: any) => {
    const post = { ...params };
    const response = await apiService.post(`crm/customerJourenyDetails`, post);
    return response;
  }
);
 
// Support form /support-form
export const supportForm = createAsyncThunk(
  'supportForm',
  async (params: any) => {
    const { post, token } = await prepareLeadPost(params);
    const response = await apiService.post(`crm/supportForm`, post, !token);
 
    if (typeof window.webengage !== 'undefined' && window.webengage) {
      try {
        trackWebengageUser({
          id: post.mobile,
          phone: post.mobile,
          email: post.email,
          firstname: post.fullname,
          Pincode: post.pincode,
        });
        trackEvent('Support form  Lead ', {
          firstname: post.fullname,
          phone: post.mobile,
          email: post.email,
          country: post.country,
          city: post.city,
          pageSource: post.pageSource,
          pincode: post.pincode,
          device: post.deviceType,
        });
      } catch (error) {
        console.error('Web Engage furniture Exporters error');
      }
    }
    return response;
  }
);
export const hotelFurnitureLead = createAsyncThunk(
  'hotelFurnitureLead',
  async (params: any) => {
    const { post, token } = await prepareLeadPost(params);
    const response = await apiService.post(
      `crm/hotelFurnitureLead`,
      post,
      !token
    );
 
    return response;
  }
);
// Support form /support-form
export const supportFormUnResolved = createAsyncThunk(
  'supportFormUnResolved',
  async (params: any) => {
    const { post, token } = await prepareLeadPost(params);
    const response = await apiService.post(
      `crm/supportFormUnResolved`,
      post,
      !token
    );
 
    return response;
  }
);
// Update Order
export const crmOrderConfirm = createAsyncThunk(
  'crmOrderConfirm',
  async (params: any) => {
    const { post, token } = await prepareLeadPost(params);
    const response = await apiService.post(`crm/orderConfirm`, post, !token);
 
    return response;
  }
);
// Product-Details
export const outOfStockLeads = createAsyncThunk(
  'outOfStockLeads',
  async (params: any) => {
    const { post, token } = await prepareLeadPost(params);
    const response = await apiService.post(`crm/outOfStock`, post, !token);
 
    if (
      typeof window.webengage !== 'undefined' &&
      window.webengage &&
      post.phone
    ) {
      try {
        trackWebengageUser({
          id: post.phone,
          phone: post.phone,
        });
        const { token, ...safePost } = post;
 
        trackEvent('Add Out of stock  Lead ', {
          ...safePost,
        });
      } catch (error) {
        console.error('Web Engage Out of stock error');
      }
    }
    return response;
  }
);
// Furniture-export
export const furnitureExporters = createAsyncThunk(
  'furnitureExporters',
  async (params: any) => {
    const { post, token } = await prepareLeadPost(params);
    const response = await apiService.post(
      `crm/furnitureExporters`,
      post,
      !token
    );
    if (typeof window.webengage !== 'undefined' && window.webengage) {
      try {
        trackWebengageUser({
          id: post.mobile,
          phone: post.mobile,
          email: post.email,
          firstname: post.fullname,
          Pincode: post.pincode,
        });
        trackEvent('furniture Exporters Lead ', {
          firstname: post.fullname,
 
          phone: post.mobile,
          email: post.email,
          country: post.country,
          city: post.city,
          pageSource: post.pageSource,
 
          pincode: post.pincode,
          device: post.deviceType,
        });
      } catch (error) {
        console.error('Web Engage furniture Exporters error');
      }
    }
    return response;
  }
);
export const sellOnWoodenstreet = createAsyncThunk(
  //sell-on-woodenstreet & footer
  'sellOnWoodenstreet',
  async (params: any) => {
    const { post, token } = await prepareLeadPost(params);
    const response = await apiService.post(
      `crm/sellOnWoodenstreet`,
      post,
      !token
    );
    if (typeof window.webengage !== 'undefined' && window.webengage) {
      try {
        trackWebengageUser({
          id: post.mobile,
          phone: post.mobile,
          email: post.email,
          firstname: post.firstname,
          lastname: post.lastname,
          Pincode: post.pincode,
        });
        trackEvent('Sell on wooden street Lead ', {
          firstname: post.firstname,
          lastname: post.lastname,
          phone: post.mobile,
          email: post.email,
          company: post.company,
          address: post.address,
          city: post.city,
          pageSource: post.pageSource,
          state: post.state,
          pincode: post.pincode,
          device: post.deviceType,
        });
      } catch (error) {
        console.error('Web Engage Sell on wooden street error');
      }
    }
    return response;
  }
);
// add Cart
export const addCartLead = createAsyncThunk(
  'addCartLead',
  async (params: any) => {
    const { post, token } = await prepareLeadPost(params);
    const response = await apiService.post(`crm/addCartLead`, post, !token);
    if (typeof window.webengage !== 'undefined' && window.webengage) {
      try {
        trackWebengageUser({
          id: post.telephone,
          phone: post.telephone,
          firstname: post.name,
          Pincode: post.pincode,
        });
        trackEvent('Add Cart Lead ', {
          name: post.name,
          phone: post.telephone,
          pincode: post.pincode,
          city: post.city,
          state: post.state,
          total: post.amountPaid,
          products: post.items,
          deviceType: post.deviceType,
          pageSource: post.pageSource,
        });
      } catch (error) {
        console.error('Web Engage cart  error');
      }
    }
    return response;
  }
);
// product store Visit modal
export const storeVisit = createAsyncThunk(
  'storeVisit',
  async (params: any) => {
    const { post, token } = await prepareLeadPost(params);
    const response = await apiService.post(`crm/storeVisit`, post, !token);
    if (typeof window.webengage !== 'undefined' && window.webengage) {
      try {
        trackWebengageUser({
          id: post.mobile,
          phone: post.phone,
          firstname: post.name,
          Pincode: post.pincode,
        });
        const parsedDate = new Date(post.date);
 
        trackEvent('Add store visit Lead ', {
          fullname: post.name,
          phone: post.phone,
          pincode: post.pincode,
          date: parsedDate,
          pageSource: post?.pageSource,
          city: post.city,
          device: post?.deviceType,
        });
      } catch (error) {
        console.error('Web Engage Pin code error');
      }
    }
    return response;
  }
);
 
 
export const instantExtraDiscount = createAsyncThunk(
  'instantExtraDiscount',
  async (params: any) => {
    const { post, token } = await prepareLeadPost(params);
    const response = await apiService.post(`crm/instantExtraDiscount`, post, !token);
    if (typeof window.webengage !== 'undefined' && window.webengage) {
      try {
        trackWebengageUser({
          id: post.mobile,
          phone: post.phone,
          firstname: post.name,
          Pincode: post.pincode,
        });
        const parsedDate = new Date(post.date);
 
        trackEvent('Add Instant Extra Discount Lead ', {
          fullname: post.name,
          phone: post.phone,
          pincode: post.pincode,
          date: parsedDate,
          pageSource: post?.pageSource,
          city: post.city,
          device: post?.deviceType,
        });
      } catch (error) {
        console.error('Web Engage Pin code error');
      }
    }
    return response;
  }
);
 
 
// Update Lead
export const setLeadsDetails = createAsyncThunk(
  'setLeadsDetails',
  async (params: any) => {
    const token = !getCookie('woodenstreetUserAuthToken');
    if (token) params.token = token;
    const response = await apiService.post(
      `crm/setLeadsDetails`,
      params,
      !token
    );
    return response;
  }
);
export const modularWardrobeForm = createAsyncThunk(
  'modularWardrobeForm',
  async (params: any) => {
    const { post, token } = await prepareLeadPost(params);
    const response = await apiService.post(
      `crm/modularWardrobeForm`,
      post,
      !token
    );
    if (typeof window.webengage !== 'undefined' && window.webengage) {
      try {
        trackWebengageUser({
          id: post.phone,
          phone: post.phone,
          email: post.email,
          firstname: post.fullname,
        });
        trackEvent('Add modular wardrobe designs  Lead ', {
          phone: post.phone,
          pageSource: post.pageSource,
          city: post.city,
          device: post.deviceType,
          email: post.email,
          fullname: post.fullname,
        });
      } catch (error) {
        console.error('Web Engage Pin code error');
      }
    }
    return response;
  }
);
export const InteriorDesignsForm = createAsyncThunk(
  'interiorDesignStudio',
  async (params: any) => {
    const { post, token } = await prepareLeadPost(params);
    const response = await apiService.post(
      `crm/interiorDesignStudio`,
      post,
      !token
    );
    console.log('ps', post);
    if (typeof window.webengage !== 'undefined' && window.webengage) {
      try {
        trackWebengageUser({
          id: post.telephone,
          phone: post.phone,
          firstname: post.name,
        });
        trackEvent('Interior Design  Lead ', {
          name: post.name,
          phone: post.telephone,
          deviceType: post?.deviceType,
          pageSource: post?.pageSource,
        });
      } catch (error) {
        console.error('Web Engage Price drop error');
      }
    }
    return response;
  }
);
 
const crmSlice = createSlice({
  name: 'crm',
  initialState,
  reducers: {
    setMobileScreen: (state, action) => {
      state.isMobile = action.payload;
    },
  },
  extraReducers: () => {},
});
export const { setMobileScreen } = crmSlice.actions;
export const getMobileScreen = ({ common }: { common: any }) =>
  common?.isMobile;
export default crmSlice.reducer;
 