import {GymView} from './components/gym-view/gym-view';
import {Routes} from '@angular/router';
import {GymDetails} from './components/gym-details/gym-details';
import {TrainerView} from './components/trainer-view/trainer-view';
import {UserProfileView} from './components/user-profile-view/user-profile-view';
import {LoginView} from './components/login-view/login-view';
import {Register} from './components/register/register';
import {MembershipView} from './components/membership-view/membership-view';
import {UserProfileEditView} from './components/user-profile-view/user-profile-edit-view/user-profile-edit-view';
import {TrainerProfile} from './components/trainer-profile/trainer-profile';
import {roleGuard} from './guards/role-guard';


const routeConfig: Routes = [
  {
    path: '',
    component: GymView,
    title: 'Home page',
  },
  {
    path: 'gymDetails/:id',
    component: GymDetails,
    title: 'Specific gym details'
  },
  {
    path: 'trainer',
    component: TrainerProfile,
    title: 'trainerProfile',
    data: {
      roles: ['ROLE_TRAINER'],
    },
    canActivate: [roleGuard]},
  {
    path: 'profile',
    component: UserProfileView,
    title: 'Profile',
    data: {
      roles: ['ROLE_USER']
    },
    canActivate: [roleGuard]},

  {
    path: 'login',
    component: LoginView,
    title: 'Profile'
  },
  {
    path: 'register',
    component: Register,
    title: 'register'
  },
  {
    path: 'membership',
    component: MembershipView,
    title: 'membership'
  },
  {
    path: 'user-profile-edit',
    component: UserProfileEditView,
    title: 'user-profile-edit'
  },
];
export default routeConfig;
