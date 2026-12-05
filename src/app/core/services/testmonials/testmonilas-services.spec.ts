import { TestBed } from '@angular/core/testing';
import { TestmonilasServices } from './testmonilas-services';

describe('TestmonilasServices', () => {
  let service: TestmonilasServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TestmonilasServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
