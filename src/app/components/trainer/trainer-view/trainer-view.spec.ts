import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrainerView } from './trainer-view';

describe('TrainerView', () => {
  let component: TrainerView;
  let fixture: ComponentFixture<TrainerView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrainerView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrainerView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
