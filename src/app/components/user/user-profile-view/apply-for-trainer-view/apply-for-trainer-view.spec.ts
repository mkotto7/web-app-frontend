import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApplyForTrainerView } from './apply-for-trainer-view';

describe('ApplyForTrainerView', () => {
  let component: ApplyForTrainerView;
  let fixture: ComponentFixture<ApplyForTrainerView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApplyForTrainerView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ApplyForTrainerView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
