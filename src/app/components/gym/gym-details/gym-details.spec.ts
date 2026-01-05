import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GymDetails } from './gym-details';

describe('GymDetails', () => {
  let component: GymDetails;
  let fixture: ComponentFixture<GymDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GymDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GymDetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
