import { ISubcategory } from './subcateogy.model';

export interface IProduct {
  _id: string;
  name: string;
  desc: string;
  price: number;
  stockQty: number;
  img: string;
  subcategory: ISubcategory;
  isAvailable: boolean;
  season: string;
  isNewArrival: boolean;
  isBestSeller: boolean;
  isDeleted: boolean;
}

export interface IProductPayload {
  _id: string;
  name: string;
  desc: string;
  price: number;
  stockQty: number;
  img: string;
  subcategory: ISubcategory;
  isAvailable: boolean;
  season: string;
  isNewArrival: boolean;
  isBestSeller: boolean;
   isDeleted: boolean;
}
