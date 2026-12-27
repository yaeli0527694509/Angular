import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CateringMenuLesson11 } from './catering-menu-lesson11';

describe('CateringMenuLesson11', () => {
  let component: CateringMenuLesson11;
  let fixture: ComponentFixture<CateringMenuLesson11>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CateringMenuLesson11],
    }).compileComponents();

    fixture = TestBed.createComponent(CateringMenuLesson11);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
