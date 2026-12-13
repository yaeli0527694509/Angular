import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApartmentsForSaleComponent } from './apartments-for-sale';

describe('ApartmentsForSaleComponent', () => {
  let component: ApartmentsForSaleComponent;
  let fixture: ComponentFixture<ApartmentsForSaleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApartmentsForSaleComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ApartmentsForSaleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
