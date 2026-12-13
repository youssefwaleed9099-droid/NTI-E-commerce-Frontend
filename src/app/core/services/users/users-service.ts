import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { env } from '../../../../../environment/env';
import { IResponse } from '../../models/response.model';
import { IAddress, IUser } from '../../models/user.model';

@Service()
export class UsersService {
  private _http = inject(HttpClient);
  private _apiURL = env.apiURL + 'user';
  // ============ User CRUD ============
  register(userData: Partial<IUser>) {
    return this._http.post<IResponse<IUser>>(this._apiURL, userData);
  }

  addAdmin(AdminData: Partial<IUser>) {
    return this._http.post<IResponse<IUser>>(`${this._apiURL}/add-admin`, AdminData);
  }

  getAllUsers() {
    return this._http.get<IResponse<IUser[]>>(this._apiURL);
  }

  getUserById(id: string) {
    return this._http.get<IResponse<IUser>>(`${this._apiURL}/${id}`);
  }

  getUserProfile() {
    return this._http.get<IResponse<IUser>>(`${this._apiURL}/profile/me`);
  }

  updateUser(id: string, userData: Partial<IUser>) {
    return this._http.put<IResponse<IUser>>(`${this._apiURL}/${id}`, userData);
  }

  deleteUser(id: string) {
    return this._http.delete<IResponse<IUser>>(`${this._apiURL}/${id}`);
  }

  // ============ Address CRUD ============
  getUserAddress(userId: string) {
    return this._http.get<IResponse<IUser>>(`${this._apiURL}/${userId}/addresses`);
  }

  addUserAddress(userId: string, addressData: Partial<IAddress>) {
    return this._http.post<IResponse<IUser>>(`${this._apiURL}/${userId}/addresses`, addressData);
  }

  updateUserAddress(userId: string, addressId: string, addressData: Partial<IAddress>) {
    return this._http.put<IResponse<IUser>>(
      `${this._apiURL}/${userId}/addresses/${addressId}`,
      addressData,
    );
  }

  deleteUserAddress(userId: string, addressId: string) {
    return this._http.delete<IResponse<IUser>>(`${this._apiURL}/${userId}/addresses/${addressId}`);
  }
}
