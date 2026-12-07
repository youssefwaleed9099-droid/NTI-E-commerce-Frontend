import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { UsersService } from '../../core/services/users/users-service';
import { IUser } from '../../core/models/user.model';

@Component({
  imports: [],
  selector: 'app-users',
  styleUrl: './users.css',
  templateUrl: './users.html',
})
export class Users implements OnInit {
  private _userService = inject(UsersService);
  private _cdr = inject(ChangeDetectorRef);
  usersList!: IUser[];

  ngOnInit(): void {
    this._userService.getAllUsers().subscribe({
      next: (res) => {
        this.usersList = res.data;
        this._cdr.detectChanges();
        console.log(res.data);
      },
      error: (err) => console.log(err),
    });
  }
}
