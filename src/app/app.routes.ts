import {GymView} from './components/gym-view/gym-view';
import {Routes} from '@angular/router';
import {GymDetails} from './components/gym-details/gym-details';
import { TrainerView } from './components/trainer-view/trainer-view';
import {UserProfileView} from './components/user-profile-view/user-profile-view';
import {LoginView} from './components/login-view/login-view';
import {Register} from './components/register/register';
import {MembershipView} from './components/membership-view/membership-view';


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
    path: 'trainers',
    component: TrainerView,
    title: 'Trainers'
  },
  {
    path: 'profile',
    component: UserProfileView,
    title: 'Profile'
  },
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
  }
];
export default routeConfig;
