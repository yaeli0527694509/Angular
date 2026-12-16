import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DirectiveLesson10 } from './directive-lesson10';

describe('DirectiveLesson10', () => {
  let component: DirectiveLesson10;
  let fixture: ComponentFixture<DirectiveLesson10>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DirectiveLesson10],
    }).compileComponents();

    fixture = TestBed.createComponent(DirectiveLesson10);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
