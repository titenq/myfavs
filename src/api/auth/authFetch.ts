import { IGenericError } from '@/interfaces/errorInterface';
import { ApiResponse } from '@/types/apiTypes';

const authFetch = async<T>(
  input: RequestInfo,
  init ?: RequestInit
): Promise<ApiResponse<T>> => {
  const hasBody = !!init?.body;

  const response = await fetch(input, {
    ...init,
    credentials: 'include',
    headers: {
      ...(hasBody ? { 'Content-Type': 'application/json; charset=utf-8' } : {}),
      ...(init?.headers || {}),
    },
  });

  if (!response.ok) {
    let errorData: IGenericError;

    try {
      errorData = await response.json();
    } catch {
      errorData = {
        error: true,
        message: 'Erro inesperado',
        statusCode: response.status,
      };
    }

    return errorData;
  }

  return (await response.json()) as T;
};

export default authFetch;
