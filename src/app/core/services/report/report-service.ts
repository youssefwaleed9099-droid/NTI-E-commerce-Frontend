import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { env } from '../../../../../environment/env';
import { IResponse } from '../../models/response.model';
import { IReport } from '../../models/report.model';

@Service()
export class ReportService {
  private _http = inject(HttpClient);
  private _apiURL = env.apiURL + 'report';

  getSalesReport(startDate: string, endDate: string) {
    let params = new HttpParams();
    if (startDate) params = params.set('start Date', startDate);
    if (endDate) params = params.set('end date', endDate);

    return this._http.get<IResponse<IReport[]>>(
      `${this._apiURL}?startDate=${startDate}&endDate=${endDate}`,
    );
  }
}
