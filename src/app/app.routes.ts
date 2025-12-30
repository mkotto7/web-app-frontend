import {Routes} from '@angular/router';
import {roleGuard} from './guards/role-guard';
import {GymView} from './components/gym/gym-list/gym-view';
import {GymDetails} from './components/gym/gym-details/gym-details';
import {UserProfileView} from './components/user/user-profile-view/user-profile-view';
import {LoginView} from './components/user/login/login-view';
import {Register} from './components/user/register/register';
import {MembershipView} from './components/general/membership/membership-view';
import {TrainerView} from './components/trainer/trainer-view/trainer-view';
import {TrainerProfile} from './components/trainer/trainer-profile/trainer-profile';
import {AdminView} from './components/admin/admin-view';
import {FrontPage} from './components/general/home-page/front-page';
import {authGuard} from './guards/auth.guard';
import {TrainerBookingsView} from './components/trainer/trainer-bookings-list/trainer-bookings-view';
import {UserBookingsView} from './components/user/user-bookings-view/user-bookings-view';
import {ApplyForTrainerView} from './components/user/apply-for-trainer-view/apply-for-trainer-view';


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
  {
    path: 'applyForTrainer',
    component: ApplyForTrainerView,
    title: 'Apply for trainer',
    canActivate: [authGuard]
  },
];
export default routeConfig;
