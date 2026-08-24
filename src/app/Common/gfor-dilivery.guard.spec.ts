import { TestBed } from '@angular/core/testing';

import { GforDiliveryGuard } from './gfor-dilivery.guard';

describe('GforDiliveryGuard', () => {
  let guard: GforDiliveryGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    guard = TestBed.inject(GforDiliveryGuard);
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });
});
