import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { env } from '../../../../../environment/env';
import { IResponse } from '../../models/response.model';
import { IOrder, IOrderPayload } from '../../models/order.model';

@Service()
export class OrderService {
  private _http = inject(HttpClient);
  private _apiURL = env.apiURL + 'order';

  getAllOrders() {
    return this._http.get<IResponse<IOrder[]>>(`${this._apiURL}/admin`);
  }

  getUserOrders() {
    return this._http.get<IResponse<IOrder[]>>(`${this._apiURL}/user`);
  }

  getOrderbyId(id: string) {
    return this._http.get<IResponse<IOrder>>(`${this._apiURL}/${id}`);
  }

  addOrder(order: IOrderPayload) {
    return this._http.post(`${this._apiURL}`, order);
  }

  updateOrder(id: string, status: string) {
    return this._http.put(`${this._apiURL}/${id}`, { status });
  }

  cancelOrderByUser(id: string) {
    return this._http.delete(`${this._apiURL}/${id}`);
  }
}
