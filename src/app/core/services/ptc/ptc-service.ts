import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { env } from '../../../../../environment/env';
import { IResponse } from '../../models/response.model';
import { IPtc } from '../../models/ptc.model';

@Service()
export class PtcService {
  private _http = inject(HttpClient);
  private _apiURL = env.apiURL + 'ptc';

  getAllPtc() {
    return this._http.get<IResponse<IPtc[]>>(this._apiURL);
  }

  getPtcBySlug(slug: string) {
    return this._http.get<IResponse<IPtc>>(`${this._apiURL}/${slug}`);
  }

  addPtc(ptcData: IPtc) {
    return this._http.post(this._apiURL, ptcData);
  }

  updatePtc(id: string, ptcData: IPtc) {
    return this._http.put(`${this._apiURL}/${id}`, ptcData);
  }

  deletePtc(id: string) {
    return this._http.delete(`${this._apiURL}/${id}`);
  }
}
