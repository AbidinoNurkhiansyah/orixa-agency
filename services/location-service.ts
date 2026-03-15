import { apiClient } from './api-client';

export interface LocationData {
  code: string;
  name: string;
}

export interface LocationResponse {
  status: string;
  message: string;
  data: LocationData[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export const locationService = {
  getProvinces: (search?: string): Promise<LocationResponse> => {
    let url = '/location/provinces?limit=100';
    if (search) url += `&search=${encodeURIComponent(search)}`;
    return apiClient<LocationResponse>(url);
  },
  getRegencies: (provinceId: string): Promise<LocationResponse> => {
    return apiClient<LocationResponse>(`/location/regencies/${provinceId}?limit=100`);
  },
  getDistricts: (regencyId: string): Promise<LocationResponse> => {
    return apiClient<LocationResponse>(`/location/districts/${regencyId}?limit=100`);
  },
  getVillages: (districtId: string): Promise<LocationResponse> => {
    return apiClient<LocationResponse>(`/location/villages/${districtId}?limit=100`);
  },
};
