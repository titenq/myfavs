export interface ILink {
  _id?: string;
  url: string;
  picture?: string | null;
  description?: string | null;
  isPrivate: boolean;
}

export type ILinkBody = Omit<ILink, '_id'>;

export interface ILinkResponse extends ILinkBody {
  userId?: string;
  username?: string;
}

export interface IFolder {
  _id: string;
  name: string;
  links?: ILink[] | null;
  subfolders?: IFolder[] | null;
}

export interface IUserFolder {
  _id: string;
  userId: string;
  folders: IFolder[];
  createdAt: Date;
}

export interface ICardLinkProps {
  link: ILinkResponse;
  onDelete: VoidFunction;
  showDeleteIcon?: boolean;
}

export interface IDeleteLinkProps {
  folderId: string | null;
  subfolderName: string | null;
  linkId: string | null;
  linkUrl: string;
  linkPicture: string | null;
}

export interface IDeleteLinkParams {
  userId: string;
  deleteLinkProps: IDeleteLinkProps;
}

export interface IDeleteLinkResponse {
  ok: true;
}

export interface ICreateFolderResponse {
  ok: true;
}

export interface ICreateLinkResponse {
  ok: true;
}

export interface ICreateLinkSubfolderParams {
  userId: string;
  link: ILinkBody;
  folderId: string;
  subfolderName: string;
}

export interface ICreateLinkSubfolderResponse {
  picture: string;
}

export interface ICreateSubfolderParams {
  userId: string;
  subfolderName: string;
  folderId: string;
}
  
export interface ICreateSubfolderResponse {
  ok: true;
}

export interface IDeleteFolderParams {
  userId: string;
  deleteFolderId: string;
}

export interface IDeleteFolderResponse {
  ok: true;
}

export interface IDeleteSubfolderParams {
  userId: string;
  deleteFolderId: string;
  deleteSubfolderName: string;
}

export interface IDeleteSubfolderResponse {
  ok: true;
}

export interface IEditFolderParams {
  userId: string;
  editFolderId: string;
  editFolderName: string;
}

export interface IEditFolderResponse {
  ok: true;
}

export interface IEditSubfolderParams {
  userId: string;
  editFolderId: string;
  editSubfolderName: string;
  editOldSubfolderName: string;
}

export interface IEditSubfolderResponse {
  ok: true;
}
