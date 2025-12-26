import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MembershipView } from './membership-view';

describe('MembershipView', () => {
  let component: MembershipView;
  let fixture: ComponentFixture<MembershipView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MembershipView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MembershipView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
