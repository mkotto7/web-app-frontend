import {GymView} from './components/gym-view/gym-view';
import {Routes} from '@angular/router';
import {GymDetails} from './components/gym-details/gym-details';
import {TrainerView} from './components/trainer-view/trainer-view';
import {UserProfileView} from './components/user-profile-view/user-profile-view';
import {LoginView} from './components/login-view/login-view';
import {Register} from './components/register/register';
import {MembershipView} from './components/membership-view/membership-view';
import {TrainerProfile} from './components/trainer-profile/trainer-profile';
import {AdminView} from './components/admin-view/admin-view';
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
    path: 'trainers',
    component: TrainerView,
    title: 'trainersView'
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
    path: 'admin',
    component: AdminView,
    title: 'Admin Board',
    data: {
      roles: ['ROLE_TRAINER']
    },
    canActivate: [roleGuard]
  },
];
export default routeConfig;
