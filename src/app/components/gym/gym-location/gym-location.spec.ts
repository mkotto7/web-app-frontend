import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GymLocation } from './gym-location';

describe('GymLocation', () => {
  let component: GymLocation;
  let fixture: ComponentFixture<GymLocation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GymLocation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GymLocation);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
