import authFetch from '@/api/auth/authFetch';
import { backendBaseUrl } from '@/helpers/baseUrl';
import {
  ICreateLinkSubfolderParams,
  ICreateLinkSubfolderResponse,
} from '@/interfaces/userFoldersInterface';
import { ApiResponse } from '@/types/apiTypes';

const createLinkSubfolder = async (
  params: ICreateLinkSubfolderParams,
): ApiResponse<ICreateLinkSubfolderResponse> => {
  const { userId, folderId, subfolderName, link } = params;

  const response = await authFetch<ICreateLinkSubfolderResponse>(
    `${backendBaseUrl}/folders/${userId}/link/${folderId}/${subfolderName}`,
    {
      method: 'POST',
      body: JSON.stringify(link),
    },
  );

  return response;
};

export default createLinkSubfolder;
