import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { UsersService } from '../../core/services/users/users-service';
import { IUser } from '../../core/models/user.model';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-users',
  styleUrl: './users.css',
  templateUrl: './users.html',
})
export class Users implements OnInit {
  private _userService = inject(UsersService);
  private _cdr = inject(ChangeDetectorRef);
  usersList!: IUser[];

  isAddingAdmin: boolean = false;

  adminForm: FormGroup = new FormGroup({
    username: new FormControl('', [Validators.required, Validators.minLength(3)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    phone: new FormControl('', [Validators.required, Validators.pattern('^[0-9]{11}$')]),
  });

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {
    this._userService.getAllUsers().subscribe({
      next: (res) => {
        this.usersList = res.data;
        this._cdr.detectChanges();
        console.log(res.data);
      },
      error: (err) => console.log(err),
    });
  }

  deleteUser(id: string) {
    this._userService.deleteUser(id).subscribe({
      next: () => {
        console.log('User deleted');
        this._cdr.detectChanges();
      },
      error: (err) => console.log(err),
    });
  }

  toggleAdmin() {
    this.isAddingAdmin = !this.isAddingAdmin;
    this.adminForm.reset();
  }

  onSubmit() {
    if (this.adminForm.invalid) return;

    this._userService.addAdmin(this.adminForm.value).subscribe({
      next: () => {
        alert('Admin added successfully!');
        this.isAddingAdmin = false;
        this.adminForm.reset();
        this.loadUsers();
        this._cdr.detectChanges();
      },
      error: (err) => console.log(err),
    });
  }
}
