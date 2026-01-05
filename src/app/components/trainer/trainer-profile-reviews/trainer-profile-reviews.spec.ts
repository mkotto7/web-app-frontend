import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrainerProfileReviews } from './trainer-profile-reviews';

describe('TrainerProfileReviews', () => {
  let component: TrainerProfileReviews;
  let fixture: ComponentFixture<TrainerProfileReviews>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrainerProfileReviews]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrainerProfileReviews);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
