import authFetch from '@/api/auth/authFetch';
import { backendBaseUrl } from '@/helpers/baseUrl';
import {
  IEditFolderParams,
  IEditFolderResponse,
} from '@/interfaces/userFoldersInterface';
import { ApiResponse } from '@/types/apiTypes';


const editFolder = async (
  params: IEditFolderParams,
): ApiResponse<IEditFolderResponse> => {
  const { userId, editFolderId, editFolderName } = params;

  const response = await authFetch<IEditFolderResponse>(
    `${backendBaseUrl}/folders/${userId}`,
    {
      method: 'PUT',
      body: JSON.stringify({ editFolderId, editFolderName }),
    },
  );

  return response;
};

export default editFolder;
