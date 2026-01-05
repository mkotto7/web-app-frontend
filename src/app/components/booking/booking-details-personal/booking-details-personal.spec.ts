import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookingDetailsPersonal } from './booking-details-personal';

describe('BookingDetailsPersonal', () => {
  let component: BookingDetailsPersonal;
  let fixture: ComponentFixture<BookingDetailsPersonal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookingDetailsPersonal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookingDetailsPersonal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
