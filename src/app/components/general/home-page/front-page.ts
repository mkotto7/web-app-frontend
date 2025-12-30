import {Component, inject, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import {RouterLink} from '@angular/router';
import {AuthService} from '../../../services/auth.service';

interface FeatureCard {
  title: string;
  description: string;
  image: string;
  action: string;
  queryParams?: any;
  btnText: string;
}

@Component({
  selector: 'home-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './front-page.html',
})
export class FrontPage {
  auth = inject(AuthService);

  features = signal<FeatureCard[]>([
    {
      title: 'Explore Gyms Near You',
      description: 'View available gym locations and see live member counts before you go.',
      image: '/images/explore.jpg',
      action: '/gyms',
      btnText: 'Find a Gym'
    },
    {
      title: 'Book Trainers Anytime',
      description: 'Browse certified personal trainers and schedule sessions that fit your life.',
      image: '/images/book.jpg',
      action: '/trainers',
      btnText: 'Book Now'
    },
    {
      title: 'Memberships Made Easy',
      description: 'Buy, upgrade, or pause your gym membership tiers with a single click.',
      image: '/images/membership.jpg',
      action: '/membership',
      btnText: 'View Plans'
    },
    {
      title: 'Become a Trainer',
      description: 'Are you a pro? Apply to join our network or upgrade your account to trainer mode.',
      image: '/images/trainer.jpg',
      action: '/profile',
      queryParams: { apply: 'true' },
      btnText: 'Apply Now'
    }
  ]);
}
