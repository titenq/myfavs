import { IGenericError } from '@/interfaces/errorInterface';

export type ApiResponse<T> = Promise<T | IGenericError>;
