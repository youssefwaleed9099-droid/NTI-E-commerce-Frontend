import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Ptc } from './ptc';

describe('Ptc', () => {
  let component: Ptc;
  let fixture: ComponentFixture<Ptc>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ptc],
    }).compileComponents();

    fixture = TestBed.createComponent(Ptc);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
