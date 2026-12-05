import { TestBed } from '@angular/core/testing';
import { PtcService } from './ptc-service';

describe('PtcService', () => {
  let service: PtcService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PtcService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
