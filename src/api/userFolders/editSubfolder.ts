import authFetch from '@/api/auth/authFetch';
import { backendBaseUrl } from '@/helpers/baseUrl';
import {
  IEditSubfolderParams,
  IEditSubfolderResponse,
} from '@/interfaces/userFoldersInterface';
import { ApiResponse } from '@/types/apiTypes';

const editSubfolder = async (
  params: IEditSubfolderParams,
): ApiResponse<IEditSubfolderResponse> => {
  const {
    userId,
    editFolderId,
    editSubfolderName,
    editOldSubfolderName,
  } = params;

  const response = await authFetch<IEditSubfolderResponse>(
    `${backendBaseUrl}/subfolders/${userId}/${editOldSubfolderName}`,
    {
      method: 'PUT',
      body: JSON.stringify({ editFolderId, editSubfolderName }),
    },
  );

  return response;
};

export default editSubfolder;
