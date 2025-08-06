import authFetch from '@/api/auth/authFetch';
import { backendBaseUrl } from '@/helpers/baseUrl';
import { ILogoutResponse } from '@/interfaces/authInterface';
import { ApiResponse } from '@/types/apiTypes';

const authLogout = async (): ApiResponse<ILogoutResponse> => {
  const response = await authFetch<ILogoutResponse>(`${backendBaseUrl}/auth/logout`, {
    method: 'POST',
  });

  return response;
};

export default authLogout;
