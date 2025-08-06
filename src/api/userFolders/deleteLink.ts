import authFetch from '@/api/auth/authFetch';
import { backendBaseUrl } from '@/helpers/baseUrl';
import {
  IDeleteLinkParams,
  IDeleteLinkResponse,
} from '@/interfaces/userFoldersInterface';
import { ApiResponse } from '@/types/apiTypes';

const deleteLink = async (
  params: IDeleteLinkParams,
): ApiResponse<IDeleteLinkResponse> => {
  const { userId, deleteLinkProps } = params;

  const response = await authFetch<IDeleteLinkResponse>(
    `${backendBaseUrl}/folders/${userId}/link`,
    {
      method: 'DELETE',
      body: JSON.stringify(deleteLinkProps),
    },
  );

  return response;
};

export default deleteLink;
