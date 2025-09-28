import {GymView} from './components/gym-view/gym-view';
import {Routes} from '@angular/router';
import {GymDetails} from './components/gym-details/gym-details';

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
  }
];
export default routeConfig;
