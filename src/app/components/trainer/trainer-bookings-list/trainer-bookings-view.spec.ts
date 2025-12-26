import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrainerBookingsView } from './trainer-bookings-view';

describe('TrainerBookingsView', () => {
  let component: TrainerBookingsView;
  let fixture: ComponentFixture<TrainerBookingsView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrainerBookingsView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrainerBookingsView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
