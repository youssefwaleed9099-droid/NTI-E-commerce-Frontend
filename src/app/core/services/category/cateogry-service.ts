import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { env } from '../../../../../environment/env';
import { ICategory } from '../../models/category.model';
import { IResponse } from '../../models/response.model';

@Service()
export class CateogryService {
  private _http = inject(HttpClient);
  private _apiURL = env.apiURL + 'category';

  getAllCategories() {
    return this._http.get<IResponse<ICategory[]>>(this._apiURL);
  }

  getCategoryBySlug(slug: string) {
    return this._http.get<IResponse<ICategory>>(`${this._apiURL}/${slug}`);
  }

  addCategory(categoryData: ICategory) {
    return this._http.post(`${this._apiURL}`, categoryData);
  }

  updateCategory(id: string, categoryData: ICategory) {
    return this._http.put<IResponse<ICategory>>(`${this._apiURL}/${id}`, categoryData);
  }

  deleteCategory(id: string) {
    return this._http.delete<IResponse<ICategory>>(`${this._apiURL}/${id}`);
  }
}
