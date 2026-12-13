import { IAddress, IUser } from './user.model';

export interface IOrderProduct {
  _id: string;
  name: string;
  price: number;
  img: string;
}

export interface IOrderItems {
  product: IOrderProduct;
  quantity: number;
  price: number;
}

export interface IOrderPayload {
  addressSnapshot: IAddress;
}

export interface IOrder {
  _id: string;
  user: IUser;
  items: IOrderItems[];
  adderss_Snapshot: IAddress;
  total: number;
  status: string;
  createdAt: string;
}
