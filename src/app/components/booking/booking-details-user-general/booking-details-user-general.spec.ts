import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookingDetailsUserGeneral } from './booking-details-user-general';

describe('BookingDetailsUserGeneral', () => {
  let component: BookingDetailsUserGeneral;
  let fixture: ComponentFixture<BookingDetailsUserGeneral>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookingDetailsUserGeneral]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookingDetailsUserGeneral);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
