import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth/auth-service';

export const adminGuardGuard: CanActivateFn = (route, state) => {
  const _authService = inject(AuthService);
  const _router = inject(Router);
  if (_authService.checkIfLogedWithRole('admin')) {
    return true;
  }
  _router.navigate(['/login']);
  return false;
};
