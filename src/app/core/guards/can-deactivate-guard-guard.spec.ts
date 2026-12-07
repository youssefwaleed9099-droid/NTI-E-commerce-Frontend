import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';
import { canDeactivateGuardGuard } from './can-deactivate-guard-guard';

describe('canDeactivateGuardGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => canDeactivateGuardGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
