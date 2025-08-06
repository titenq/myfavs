import authFetch from '@/api/auth/authFetch';
import { backendBaseUrl } from '@/helpers/baseUrl';
import { IVerifyEmailData } from '@/interfaces/authInterface';
import { IUserResponse } from '@/interfaces/userInterface';
import { ApiResponse } from '@/types/apiTypes';

const verifyEmail = async (
  verifyEmailData: IVerifyEmailData,
): ApiResponse<IUserResponse> => {
  const response = await authFetch<IUserResponse>(`${backendBaseUrl}/auth/verify-email`, {
    method: 'POST',
    body: JSON.stringify(verifyEmailData),
  });

  return response;
};

export default verifyEmail;
