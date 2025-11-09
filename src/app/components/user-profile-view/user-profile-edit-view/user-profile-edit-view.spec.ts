import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserProfileEditView } from './user-profile-edit-view';

describe('UserProfileEditView', () => {
  let component: UserProfileEditView;
  let fixture: ComponentFixture<UserProfileEditView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserProfileEditView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserProfileEditView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
