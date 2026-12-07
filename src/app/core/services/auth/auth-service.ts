import { inject, Service } from '@angular/core';
import { BehaviorSubject, tap } from 'rxjs';
import { IDecodedToekn, ILoginData } from '../../models/auth.model';
import { env } from '../../../../../environment/env';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { IResponse } from '../../models/response.model';

@Service()
export class AuthService {
  private loginData = new BehaviorSubject<IDecodedToekn | null>(null);
  private _apiURL = env.apiURL + 'auth/login';
  private _http = inject(HttpClient);
  private _router = inject(Router);
  private tokenKey = 'token';

  constructor() {
    this.checkIfLogedIn();
  }

  private getToken() {
    return localStorage.getItem(this.tokenKey);
  }

  private storeToken(token: string) {
    localStorage.setItem(this.tokenKey, token);
  }
  private deleteToken() {
    localStorage.removeItem(this.tokenKey);
  }

  private decodeToken(token: string): IDecodedToekn | null {
    try {
      const decoded = jwtDecode<IDecodedToekn>(token);
      return decoded;
    } catch (err) {
      console.log(err);
      return null;
    }
  }

  private setLoginData(data: IDecodedToekn | null) {
    this.loginData.next(data);
  }

  login(loginData: ILoginData) {
    return this._http.post<IResponse<string>>(this._apiURL, loginData).pipe(
      tap((res) => {
        const token = res.data;
        this.storeToken(token);
        const decoded = this.decodeToken(token);
        if (decoded) {
          this.setLoginData(decoded);
          if (decoded.role === 'admin') {
            this._router.navigate(['/dashboard']);
          } else {
            this._router.navigate(['/']);
          }
        }
      }),
    );
  }

  logout() {
    this.deleteToken();
    this.loginData.next(null);
    this._router.navigate(['/login']);
  }

  getUserData() {
    return this.loginData.asObservable();
  }

  checkIfLogedWithRole(role: string) {
    const token = this.getToken();
    if (token) {
      const decoded = this.decodeToken(token);
      if (decoded && decoded.exp * 1000 > Date.now()) {
        return role === decoded.role;
      }
    }
    return false;
  }

  checkIfLogedIn(): boolean {
    const token = this.getToken();
    if (token) {
      const decoded = this.decodeToken(token);

      if (decoded && decoded.exp * 1000 > Date.now()) {
        this.loginData.next(decoded);
        return true;
      }
    }
    return false;
  }

  public getValidToken() {
    const token = this.getToken();
    if (token) {
      const decoded = this.decodeToken(token);
      if (decoded) {
        if (decoded.exp * 1000 > Date.now()) {
          return token;
        }
      }
    }
    return null;
  }
}
