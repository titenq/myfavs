import authFetch from '@/api/auth/authFetch';
import { backendBaseUrl } from '@/helpers/baseUrl';
import { IUserFolder } from '@/interfaces/userFoldersInterface';
import { ApiResponse } from '@/types/apiTypes';

const getFoldersByUserId = async (
  userId: string,
): ApiResponse<IUserFolder> => {
  const response = await authFetch<IUserFolder>(`${backendBaseUrl}/folders/${userId}`);

  return response;
};

export default getFoldersByUserId;
