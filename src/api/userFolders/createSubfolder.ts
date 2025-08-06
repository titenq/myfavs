import authFetch from '@/api/auth/authFetch';
import { backendBaseUrl } from '@/helpers/baseUrl';
import {
  ICreateSubfolderParams,
  ICreateSubfolderResponse,
} from '@/interfaces/userFoldersInterface';
import { ApiResponse } from '@/types/apiTypes';

const createSubfolder = async (
  params: ICreateSubfolderParams,
): ApiResponse<ICreateSubfolderResponse> => {
  const { userId, folderId, subfolderName } = params;

  const response = await authFetch<ICreateSubfolderResponse>(
    `${backendBaseUrl}/folders/${userId}/subfolders/${folderId}`,
    {
      method: 'POST',
      body: JSON.stringify({ subfolderName }),
    },
  );

  return response;
};

export default createSubfolder;
