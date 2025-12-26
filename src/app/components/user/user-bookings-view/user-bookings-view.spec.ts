import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserBookingsView } from './user-bookings-view';

describe('UserBookingsView', () => {
  let component: UserBookingsView;
  let fixture: ComponentFixture<UserBookingsView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserBookingsView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserBookingsView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
