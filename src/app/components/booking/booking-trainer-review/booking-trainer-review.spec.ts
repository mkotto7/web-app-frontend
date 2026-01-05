import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookingTrainerReview } from './booking-trainer-review';

describe('BookingTrainerReview', () => {
  let component: BookingTrainerReview;
  let fixture: ComponentFixture<BookingTrainerReview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookingTrainerReview]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookingTrainerReview);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
