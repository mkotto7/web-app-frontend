import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GymView } from './gym-view';

describe('GymView', () => {
  let component: GymView;
  let fixture: ComponentFixture<GymView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GymView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GymView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
