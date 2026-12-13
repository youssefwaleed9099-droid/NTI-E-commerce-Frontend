import { Component, inject } from '@angular/core';
import { UsersService } from '../../core/services/users/users-service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {
  private UsersService = inject(UsersService);
  userForm: FormGroup = new FormGroup({
    username: new FormControl('', [
      Validators.required,
      Validators.minLength(3)
    ]),
    password: new FormControl('', [
      Validators.required,
      Validators.minLength(6)
    ]),
    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),
    phone: new FormControl('', [
      Validators.required,
      Validators.pattern('^[0-9]{10,15}$') 
    ]),
  });

  onSubmit() {
    if (this.userForm.invalid) return;
    this.UsersService.register(this.userForm.value).subscribe({
      next: (res) => {
        console.log('User registered', res);
        this.userForm.reset({
          username: '',
          email: '',
          password: '',
          phone: '',
        });
      },
      error: (err) => console.log(err),
    });
  }
}
