import { CanActivateFn } from '@angular/router';

export const matchGuardGuard: CanActivateFn = (route, state) => {
  return true;
};
