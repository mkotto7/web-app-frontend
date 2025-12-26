import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookingDetailsUser } from './booking-details-user';

describe('BookingDetailsUser', () => {
  let component: BookingDetailsUser;
  let fixture: ComponentFixture<BookingDetailsUser>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookingDetailsUser]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookingDetailsUser);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
