export interface ICartProduct {
  _id: string;
  name: string;
  price: number;
  img: string;
}

export interface IGuestCartItem {
  product: string;
  quantity: number;
  priceWhenAdded: number;
}

export interface ICartItem {
  product: ICartProduct;
  quantity: number;
  priceWhenAdded: number;
}

export interface ICart {
  _id: string;
  user: string;
  items: ICartItem[];
}
