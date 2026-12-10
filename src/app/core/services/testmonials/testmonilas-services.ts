import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { env } from '../../../../../environment/env';
import { IResponse } from '../../models/response.model';
import { ITestmonials } from '../../models/testmonials.model';

@Service()
export class TestmonilasServices {
  private _http = inject(HttpClient);
  private _apiURL = env.apiURL + 'testmonials';

  getAcceptedTestmonials() {
    return this._http.get<IResponse<ITestmonials[]>>(this._apiURL);
  }

  getAllTestmonials() {
    return this._http.get<IResponse<ITestmonials[]>>(this._apiURL + '/admin');
  }

  addTestmonial(testmonialData: Partial<ITestmonials>) {
    return this._http.post<IResponse<ITestmonials>>(this._apiURL, testmonialData);
  }

  updateTestmonial(id: string, status: string) {
    return this._http.put<IResponse<ITestmonials>>(`${this._apiURL}/admin/${id}`, { status });
  }
}
