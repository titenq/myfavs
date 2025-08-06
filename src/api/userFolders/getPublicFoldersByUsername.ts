import authFetch from '@/api/auth/authFetch';
import { backendBaseUrl } from '@/helpers/baseUrl';
import { IUserFolder } from '@/interfaces/userFoldersInterface';
import { ApiResponse } from '@/types/apiTypes';

const getPublicFoldersByUsername = async (
  username: string,
): ApiResponse<IUserFolder> => {
  const response = await authFetch<IUserFolder>(`${backendBaseUrl}/folders/public/${username}`);

  return response;
};

export default getPublicFoldersByUsername;
