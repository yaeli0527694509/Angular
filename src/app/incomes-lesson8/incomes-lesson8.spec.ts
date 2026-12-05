import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IncomesLesson8 } from './incomes-lesson8';

describe('IncomesLesson8', () => {
  let component: IncomesLesson8;
  let fixture: ComponentFixture<IncomesLesson8>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IncomesLesson8],
    }).compileComponents();

    fixture = TestBed.createComponent(IncomesLesson8);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
