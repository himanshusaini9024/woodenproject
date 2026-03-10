import api from './api';

interface CategoryResponse {
  data: any;
}

export const getCaetgoryProducts = async (
  id: any,
  page = 1,
  limit = 15
): Promise<CategoryResponse> => {
  const response = await api.get<CategoryResponse>(
    `/category/productsList/${id}?page=${page}&limit=${limit}`
  );

  return response.data;
};
