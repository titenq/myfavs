import authFetch from '@/api/auth/authFetch';
import { backendBaseUrl } from '@/helpers/baseUrl';
import {
  IDeleteFolderParams,
  IDeleteFolderResponse,
} from '@/interfaces/userFoldersInterface';
import { ApiResponse } from '@/types/apiTypes';

const deleteFolder = async (
  params: IDeleteFolderParams,
): ApiResponse<IDeleteFolderResponse> => {
  const { userId, deleteFolderId } = params;

  const response = await authFetch<IDeleteFolderResponse>(
    `${backendBaseUrl}/folders/${userId}`,
    {
      method: 'DELETE',
      body: JSON.stringify({ deleteFolderId }),
    },
  );

  return response;
};

export default deleteFolder;
