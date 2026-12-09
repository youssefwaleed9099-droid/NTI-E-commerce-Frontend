import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';
import { AuthService } from '../services/auth/auth-service';

export const matchGuardGuard: CanMatchFn = (route, segments) => {
  const _authService = inject(AuthService);
  const _router = inject(Router);
  if (_authService.checkIfLogedWithRole('user')) {
    return true;
  }
  _router.navigate(['/login']);
  return false;
};
