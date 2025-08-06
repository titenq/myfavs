import authFetch from '@/api/auth/authFetch';
import { backendBaseUrl } from '@/helpers/baseUrl';
import { IUserResponse } from '@/interfaces/userInterface';
import { ApiResponse } from '@/types/apiTypes';

const getUserById = async (
  userId: string,
): ApiResponse<IUserResponse> => {
  const response = await authFetch<IUserResponse>(`${backendBaseUrl}/users/username/${userId}`);

  return response;
};

export default getUserById;
