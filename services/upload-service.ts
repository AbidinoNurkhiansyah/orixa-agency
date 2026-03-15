import { apiClient } from './api-client';

export interface UploadResponse {
  status: string;
  url: string;
  path: string;
}

export const uploadService = {
  uploadFile: async (file: File, folder: string = 'uploads'): Promise<UploadResponse> => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', folder);

    return apiClient<UploadResponse>('/upload', {
      method: 'POST',
      body: formData,
    });
  },
};
