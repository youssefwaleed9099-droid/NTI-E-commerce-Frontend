import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { env } from '../../../../../environment/env';
import { AuthService } from '../auth/auth-service';
import { IResponse } from '../../models/response.model';
import { ICart, ICartItem } from '../../models/cart.model';
import { of, tap } from 'rxjs';

@Service()
export class CartService {
  private _http = inject(HttpClient);
  private _apiURL = env.apiURL + 'cart';
  private _authService = inject(AuthService);

  getCart() {
    if (this._authService.checkIfLogedIn()) {
      return this._http.get<IResponse<ICart>>(this._apiURL);
    } else {
      const localCart = localStorage.getItem('guestCart');
      const parsedCart = localCart ? JSON.parse(localCart) : [];
      return of(parsedCart);
    }
  }

  addToCart(productId: string, quantity: number) {
    if (this._authService.checkIfLogedIn()) {
      return this._http.post(this._apiURL, { productId, quantity });
    } else {
      const localCartString = localStorage.getItem('guestCart');
      let localCart = localCartString ? JSON.parse(localCartString) : [];

      const existingItem = localCart.find((item: ICartItem) => item.product === productId);
      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        localCart.push({ product: productId, quantity });
      }

      localStorage.setItem('guestCart', JSON.stringify(localCart));
      return localCart;
    }
  }

  mergeCart() {
    const guestCartString = localStorage.getItem('guestCart');
    if (!guestCartString) return;
    const guestCart = JSON.parse(guestCartString);
    if (guestCart.length === 0) return of(null);
    return this._http
      .post(`${this._apiURL}/merge`, { items: guestCart })
      .pipe(tap(() => localStorage.removeItem('guestCart')));
  }

  updateCart(productId: string, quantity: number) {
    return this._http.put(this._apiURL, { productId, quantity });
  }

  removeFromCart(productId: string) {
    return this._http.delete(`${this._apiURL}/${productId}`);
  }
}
