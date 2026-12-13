import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { AuthService } from '../../core/services/auth/auth-service';
import { OrderService } from '../../core/services/order/order-service';
import { IOrder, IOrderPayload } from '../../core/models/order.model';
import { CartService } from '../../core/services/cart/cart-service';
import { ICartItem } from '../../core/models/cart.model';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UsersService } from '../../core/services/users/users-service';
import { IAddress } from '../../core/models/user.model';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-checkout',
  styleUrl: './checkout.css',
  templateUrl: './checkout.html',
})
export class Checkout implements OnInit {
  private _authService = inject(AuthService);
  private _orderService = inject(OrderService);
  private _userServiec = inject(UsersService);
  private _cartService = inject(CartService);
  private _cdr = inject(ChangeDetectorRef);
  private _router = inject(Router);

  cartItems: ICartItem[] = [];
  orders: IOrder[] = [];
  orderForUser!: IOrder;
  selectedAddress: IAddress | null = null;
  userAddresses: IAddress[] = [];
  totalPrice = 0;

  checkoutForm: FormGroup = new FormGroup({
    label: new FormControl('', [Validators.required]),
    addressText: new FormControl('', [Validators.required]),
    phone: new FormControl('', [Validators.required]),
  });

  ngOnInit(): void {
    this.loadOrder();
    this._userServiec.getUserProfile().subscribe((res) => {
      const user = res.data;
      this.userAddresses = user.addresses
      const addressDefault = user.addresses.find((addr) => addr.isDefault === true);

      if (addressDefault) {
        this.selectedAddress = addressDefault;
        this.checkoutForm.patchValue({
          label: addressDefault.label,
          addressText: addressDefault.addressText,
          phone: addressDefault.phone,
        });
      }
    });
  }

  loadOrder() {
    this._cartService.getCart().subscribe({
      next: (res) => {
        this.cartItems = res;
        this.totalPrice = this.cartItems.reduce(
          (total, item) => total + (item.priceWhenAdded || item.product.price) * item.quantity,
          0,
        );
        this._cdr.detectChanges();
      },
      error: (err) => console.log(err),
    });
  }

  placeOrder() {
    if (this.checkoutForm.invalid) return;
    const payload: IOrderPayload = {
      addressSnapshot: {
        label: this.checkoutForm.value.label,
        addressText: this.checkoutForm.value.addressText,
        phone: this.checkoutForm.value.phone,
        isDefault: true,
      },
    };
    this._orderService.addOrder(payload).subscribe({
      next: () => {
        console.log('Order Added');
        this._router.navigate(['/profile']);
      },
    });
  }
}
