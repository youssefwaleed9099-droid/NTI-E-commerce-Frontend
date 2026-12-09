export interface IContact {
  _id: string;
  name: string;
  email: string
  message: string;
  isSeen: boolean;
  status: string;
  isDeleted: boolean;
  createdAt: Date
}
