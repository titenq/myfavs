import authFetch from '@/api/auth/authFetch';
import { backendBaseUrl } from '@/helpers/baseUrl';
import { IResendLinkResponse, IResetPasswordData } from '@/interfaces/authInterface';
import { ApiResponse } from '@/types/apiTypes';

const resetPassword = async (
  resetPasswordData: IResetPasswordData
): ApiResponse<IResendLinkResponse> => {
  const response = await authFetch<IResendLinkResponse>(`${backendBaseUrl}/auth/reset-password`, {
    method: 'POST',
    body: JSON.stringify(resetPasswordData),
  });

  return response;
};

export default resetPassword;
