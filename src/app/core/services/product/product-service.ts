import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { env } from '../../../../../environment/env';
import { IProduct } from '../../models/product.model';
import { IResponse } from '../../models/response.model';
import { AuthService } from '../auth/auth-service';

@Service()
export class ProductService {
  private _http = inject(HttpClient);
  private _apiURL = env.apiURL + 'products';
  private authService = inject(AuthService);

  getAllProducts(includeDeleted: boolean = false) {
    return this._http.get<IResponse<IProduct[]>>(
      `${this._apiURL}?includeDeleted=${includeDeleted}`,
    );
  }

  getProductById(id: string) {
    return this._http.get<IResponse<IProduct>>(`${this._apiURL}/${id}`);
  }

  getProductByCategory(slug: string) {
    return this._http.get<IResponse<IProduct[]>>(`${this._apiURL}?category=${slug}`);
  }

  addProduct(productData: FormData) {
    return this._http.post(`${this._apiURL}`, productData);
  }

  updateProduct(id: string, productData: FormData) {
    return this._http.put(`${this._apiURL}/${id}`, productData);
  }

  deleteProduct(id: string) {
    return this._http.delete(`${this._apiURL}/${id}`);
  }
}
