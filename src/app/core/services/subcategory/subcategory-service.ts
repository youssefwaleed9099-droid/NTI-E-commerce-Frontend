import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { env } from '../../../../../environment/env';
import { IResponse } from '../../models/response.model';
import { ISubcategory } from '../../models/subcateogy.model';

@Service()
export class SubcategoryService {
  private _http = inject(HttpClient);
  private _apiURL = env.apiURL + 'subcategory';

  getAllSubcategories() {
    return this._http.get<IResponse<ISubcategory[]>>(this._apiURL);
  }

  getSubcategoryById(id: string) {
    return this._http.get<IResponse<ISubcategory>>(`${this._apiURL}/${id}`);
  }

  addSubcategory(subcategory: any) {
    const payload = {
      name: subcategory.name,
      slug: subcategory.slug,
      isActive: subcategory.isActive,
    };
    return this._http.post(`${this._apiURL}/${subcategory.category}/subcategories`, subcategory);
  }

  updateSubcategory(id: string, subcategory: ISubcategory) {
    return this._http.put(`${this._apiURL}/${id}`, subcategory);
  }

  deleteSubcategory(id: string) {
    return this._http.delete(`${this._apiURL}/${id}`);
  }
}
