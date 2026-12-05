import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TestmonilasManagement } from './testmonilas-management';

describe('TestmonilasManagement', () => {
  let component: TestmonilasManagement;
  let fixture: ComponentFixture<TestmonilasManagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestmonilasManagement],
    }).compileComponents();

    fixture = TestBed.createComponent(TestmonilasManagement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
