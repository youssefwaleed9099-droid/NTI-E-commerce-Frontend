export interface IAddress {
  _id?: string;
  label: string;
  addressText: string;
  phone: string;
  isDefault: boolean;
}

export interface IUser {
  _id: string;
  username: string;
  email: string;
  password: string;
  phone: string;
  role: string;
  addresses: IAddress[];
  isDeleted: boolean;
}
