import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { UsersService } from '../../core/services/users/users-service';
import { IAddress, IUser } from '../../core/models/user.model';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../core/services/auth/auth-service';
import { TestmonilasServices } from '../../core/services/testmonials/testmonilas-services';
import { OrderService } from '../../core/services/order/order-service';
import { IOrder } from '../../core/models/order.model';
import { DatePipe, NgClass } from '@angular/common';

@Component({
  imports: [ReactiveFormsModule, DatePipe, NgClass],
  selector: 'app-user-profile',
  styleUrl: './user-profile.css',
  templateUrl: './user-profile.html',
})
export class UserProfile implements OnInit {
  private _userService = inject(UsersService);
  private _authService = inject(AuthService);
  private _testmonialService = inject(TestmonilasServices);
  private _orderService = inject(OrderService);
  private _cdr = inject(ChangeDetectorRef);
  user: IUser | null = null;
  userId: string = '';
  userAddresses: IAddress[] = [];
  editAddressById: string | null = null;
  userOrders!: IOrder[];

  addressForm: FormGroup = new FormGroup({
    label: new FormControl('', [Validators.required]),
    addressText: new FormControl('', [Validators.required]),
    phone: new FormControl('', [Validators.required]),
    isDefault: new FormControl(false),
  });

  userForm: FormGroup = new FormGroup({
    username: new FormControl(''),
    email: new FormControl(''),
    phone: new FormControl(''),
  });

  // ================ User ================

  ngOnInit(): void {
    this.loadUserProfile();

    this._authService.getUserData().subscribe((data) => {
      if (data) {
        this.userId = data.id;
        this.loadUserAddress(this.userId);
      }
    });

    this._orderService.getUserOrders().subscribe({
      next: (res) => {
        this.userOrders = res.data;
        this._cdr.detectChanges();
      },
      error: (err) => console.log(err),
    });
  }

  cancelOrder(orderId: string) {
    this._orderService.cancelOrderByUser(orderId).subscribe({
      next: () => {
        this._orderService.getUserOrders().subscribe({
          next: (res) => {
            this.userOrders = res.data;
            this._cdr.detectChanges();
          },
        });
      },
      error: (err) => console.log(err),
    });
  }

  loadUserProfile() {
    this._userService.getUserProfile().subscribe({
      next: (res) => {
        this.user = res.data;
        this.userForm.patchValue({
          username: res.data.username,
          email: res.data.email,
          phone: res.data.phone,
        });
      },
      error: (err) => console.log(err),
    });
  }

  onSubmitUser() {
    if (this.userForm.invalid) return;

    if (this.userId) {
      this._userService.updateUser(this.userId, this.userForm.value).subscribe({
        next: () => {
          this.loadUserProfile();
          this.cancelUserEdit();
          this._cdr.detectChanges();
        },
        error: (err) => console.log(err),
      });
    }
  }

  cancelUserEdit() {
    this.loadUserProfile();
  }

  // ================ Address ================

  loadUserAddress(userId: string) {
    this._userService.getUserAddress(userId).subscribe({
      next: (res) => {
        this.userAddresses = res.data.addresses || [];
        this._cdr.detectChanges();
      },
      error: (err) => console.log(err),
    });
  }

  onSubmitAddress() {
    if (this.addressForm.invalid) return;

    if (this.editAddressById) {
      this._userService
        .updateUserAddress(this.userId, this.editAddressById, this.addressForm.value)
        .subscribe({
          next: () => {
            this.loadUserAddress(this.userId);
            this.cancelAddressEdit();
            this._cdr.detectChanges();
            this.addressForm.reset();
          },
          error: (err) => console.log(err),
        });
    } else {
      this._userService.addUserAddress(this.userId, this.addressForm.value).subscribe({
        next: () => {
          this.loadUserAddress(this.userId);
          this._cdr.detectChanges();
          this.addressForm.reset();
        },
        error: (err) => console.log(err),
      });
    }
  }

  editUserAddress(address: IAddress) {
    this.editAddressById = address._id ?? null;
    this.addressForm.patchValue({
      label: address.label,
      addressText: address.addressText,
      phone: address.phone,
    });
  }

  cancelAddressEdit() {
    this.loadUserAddress(this.userId);
    this.addressForm.reset();
  }

  // =============== Testimonial ===============
  testimonialForm: FormGroup = new FormGroup({
    rank: new FormControl(5, [Validators.required, Validators.min(1), Validators.max(5)]),
    message: new FormControl('', [Validators.required]),
  });

  addTestimonial() {
    if (this.testimonialForm.invalid) return;
    this._testmonialService.addTestmonial(this.testimonialForm.value).subscribe({
      next: () => {
        this.testimonialForm.reset({ rank: 5, message: '' });
        this._cdr.detectChanges();
      },
      error: (err) => console.log(err),
    });
  }
}
