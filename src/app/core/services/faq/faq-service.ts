import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { env } from '../../../../../environment/env';
import { IResponse } from '../../models/response.model';
import { IFaq } from '../../models/faq.model';

@Service()
export class FaqService {
  private _http = inject(HttpClient);
  private _apiURL = env.apiURL + 'faq';

  getAllFaq() {
    return this._http.get<IResponse<IFaq[]>>(this._apiURL);
  }

  addFaq(faqData: IFaq) {
    return this._http.post(this._apiURL, faqData);
  }

  updateFaq(id: string, faqData: IFaq) {
    return this._http.put(`${this._apiURL}/${id}`, faqData);
  }

  deleteFaq(id: string) {
    return this._http.delete(`${this._apiURL}/${id}`);
  }
}
