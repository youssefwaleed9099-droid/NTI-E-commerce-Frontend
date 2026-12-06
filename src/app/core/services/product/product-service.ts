import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { env } from '../../../../../environment/env';
import { IProduct } from '../../models/product.model';
import { IResponse } from '../../models/response.model';

@Service()
export class ProductService {
  private _http = inject(HttpClient);
  private _apiURL = env.apiURL + 'products';

  getAllProducts() {
    return this._http.get<IResponse<IProduct[]>>(this._apiURL);
  }

  getProductById(id: string) {
    return this._http.get<IResponse<IProduct>>(`${this._apiURL}/${id}`);
  }

  getProductByCategory(slug: string) {
    return this._http.get<IResponse<IProduct[]>>(`${this._apiURL}?category=${slug}`)
  }

  addProduct(productData: IProduct, id: string) {
    return this._http.post(`${this._apiURL}/${id}`, productData);
  }

  updateProduct(id: string, productData: IProduct) {
    return this._http.put(`${this._apiURL}/${id}`, productData);
  }

  deleteProduct(id: string) {
    return this._http.delete(`${this._apiURL}/${id}`);
  }
}
