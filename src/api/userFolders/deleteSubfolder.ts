import authFetch from '@/api/auth/authFetch';
import { backendBaseUrl } from '@/helpers/baseUrl';
import {
  IDeleteSubfolderParams,
  IDeleteSubfolderResponse,
} from '@/interfaces/userFoldersInterface';
import { ApiResponse } from '@/types/apiTypes';

const deleteSubfolder = async (
  params: IDeleteSubfolderParams,
): ApiResponse<IDeleteSubfolderResponse> => {
  const { userId, deleteFolderId, deleteSubfolderName } = params;

  const response = await authFetch<IDeleteSubfolderResponse>(
    `${backendBaseUrl}/subfolders/${userId}`,
    {
      method: 'DELETE',
      body: JSON.stringify({ deleteFolderId, deleteSubfolderName }),
    },
  );

  return response;
};

export default deleteSubfolder;
