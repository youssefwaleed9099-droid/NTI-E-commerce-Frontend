import { CanActivateFn } from '@angular/router';

export const canDeactivateGuardGuard: CanActivateFn = (route, state) => {
  return true;
};
