import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VocationApartmentsComponent } from './vocation-apartments';

describe('VocationApartmentsComponent', () => {
  let component: VocationApartmentsComponent;
  let fixture: ComponentFixture<VocationApartmentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VocationApartmentsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(VocationApartmentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
