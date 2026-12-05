import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CustomersLesson8 } from './customers-lesson8';

describe('CustomersLesson8', () => {
  let component: CustomersLesson8;
  let fixture: ComponentFixture<CustomersLesson8>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomersLesson8],
    }).compileComponents();

    fixture = TestBed.createComponent(CustomersLesson8);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
