import authFetch from '@/api/auth/authFetch';
import { backendBaseUrl } from '@/helpers/baseUrl';
import { ICreateFolderResponse } from '@/interfaces/userFoldersInterface';
import { ApiResponse } from '@/types/apiTypes';

const createFolder = async (
  userId: string,
  folderName: string
): ApiResponse<ICreateFolderResponse> => {
  const response = await authFetch<ICreateFolderResponse>(`${backendBaseUrl}/folders/${userId}`, {
    method: 'POST',
    body: JSON.stringify({ folderName }),
  });

  return response;
};

export default createFolder;
