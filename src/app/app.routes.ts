import {Routes} from '@angular/router';
import {roleGuard} from './guards/role-guard';
import {GymView} from './components/gym-view/gym-view';
import {GymDetails} from './components/gym-details/gym-details';
import {UserProfileView} from './components/user-profile-view/user-profile-view';
import {LoginView} from './components/login-view/login-view';
import {Register} from './components/register/register';
import {MembershipView} from './components/membership-view/membership-view';
import {TrainerView} from './components/trainer-view/trainer-view';
import {TrainerProfile} from './components/trainer-profile/trainer-profile';
import {AdminView} from './components/admin-view/admin-view';
import {FrontPage} from './components/front-page/front-page';
import {authGuard} from './guards/auth.guard';
import {TrainerBookingsView} from './components/trainer-bookings-view/trainer-bookings-view';
import {UserBookingsView} from './components/user-bookings-view/user-bookings-view';


const routeConfig: Routes = [
  {
    path: '',
    component: FrontPage,
    title: 'Home page'
  },
  {
    path: 'register',
    component: Register,
    title: 'Register'
  },
  {
    path: 'login',
    component: LoginView,
    title: 'Login'
  },
  {
    path: 'gyms',
    component: GymView,
    title: 'Gyms',
    canActivate: [authGuard]
  },
  {
    path: 'gymDetails/:id',
    component: GymDetails,
    title: 'View gym details',
    canActivate: [authGuard]
  },
  {
    path: 'membership',
    component: MembershipView,
    title: 'Membership',
    canActivate: [authGuard]
  },
  {
    path: 'trainers',
    component: TrainerView,
    title: 'Trainers',
    canActivate: [authGuard]
  },
  {
    path: 'bookings/:trainerId',
    component: TrainerBookingsView,
    title: 'Bookings',
    canActivate: [authGuard]
  },
  {
    path: 'profile',
    component: UserProfileView,
    title: 'Profile',
    data: {
      roles: ['ROLE_USER']
    },
    canActivate: [roleGuard]
  },
  {
    path: 'me/bookings',
    component: UserBookingsView,
    title: 'My bookings',
    data: {
      roles: ['ROLE_USER', 'ROLE_TRAINER']
    },
    canActivate: [roleGuard]
  },
  {
    path: 'me/trainer',
    component: TrainerProfile,
    title: 'Trainer profile',
    data: {
      roles: ['ROLE_TRAINER'],
    },
    canActivate: [roleGuard]
  },
  {
    path: 'admin',
    component: AdminView,
    title: 'Admin board',
    data: {
      roles: ['ROLE_TRAINER']
    },
    canActivate: [roleGuard]
  },
];
export default routeConfig;
