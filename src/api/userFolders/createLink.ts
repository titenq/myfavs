import authFetch from '@/api/auth/authFetch';
import { backendBaseUrl } from '@/helpers/baseUrl';
import { ICreateLinkResponse, ILinkBody } from '@/interfaces/userFoldersInterface';
import { ApiResponse } from '@/types/apiTypes';

const createLink = async (
  userId: string,
  link: ILinkBody,
  folderId: string,
): ApiResponse<ICreateLinkResponse> => {
  const response = await authFetch<ICreateLinkResponse>(
    `${backendBaseUrl}/folders/${userId}/link/${folderId}`,
    {
      method: 'POST',
      body: JSON.stringify(link),
    },
  );

  return response;
};

export default createLink;
