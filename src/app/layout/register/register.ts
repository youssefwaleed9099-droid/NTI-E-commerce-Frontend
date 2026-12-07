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
  userForm = new FormGroup({
    username: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    phone: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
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
