export interface subcategory {
  _id: string;
  name: string;
  slug: string;
  category: string;
  isActive: boolean;
  isDeleted: boolean;
}

export interface IProduct {
  _id: string;
  name: string;
  desc: string;
  price: number;
  stockQty: number;
  img: string;
  subcategory: subcategory;
  isAvailable: boolean;
  season: string;
  isNewArrival: boolean;
  isBestSeller: boolean;
  isDeleted: false;
}

export interface IProductRes {
  message: string;
  data: IProduct[];
}
