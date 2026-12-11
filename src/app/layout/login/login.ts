import { ChangeDetectorRef, Component, Inject, inject } from '@angular/core';
import { AuthService } from '../../core/services/auth/auth-service';
import { FormsModule, NgForm } from '@angular/forms';
import { CartService } from '../../core/services/cart/cart-service';
import { Router } from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private authService = inject(AuthService);
  private _cartService = inject(CartService);
  private _router = inject(Router);

  onSubmit(loginForm: NgForm) {
    console.log(loginForm.value);
    this.authService.login(loginForm.value).subscribe({
      next: () => {
        this._cartService.mergeCart().subscribe({
          next: () => {
            this._router.navigate(['/']);
          },
          error: (err: any) => console.log(err),
        });
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
