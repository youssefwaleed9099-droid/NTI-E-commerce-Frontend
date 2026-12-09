import { ChangeDetectorRef, Component, Inject, inject } from '@angular/core';
import { AuthService } from '../../core/services/auth/auth-service';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private authService = inject(AuthService);

  onSubmit(loginForm: NgForm) {
    console.log(loginForm.value);
    this.authService.login(loginForm.value).subscribe({
      next: (res) => {},
      error: (err) => {
        console.log(err);
      },
    });
  }
}
