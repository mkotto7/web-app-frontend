import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {RouterLink} from '@angular/router';

interface FeatureCard {
  title: string;
  description: string;
  image: string;
  action: string;
  btnText: string;
}

@Component({
  selector: 'front-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './front-page.html',
})
export class FrontPage {

  features = signal<FeatureCard[]>([
    {
      title: 'Explore Gyms Near You',
      description: 'View available gym locations and see live member counts before you go.',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop',
      action: '/gyms',
      btnText: 'Find a Gym'
    },
    {
      title: 'Book Trainers Anytime',
      description: 'Browse certified personal trainers and schedule sessions that fit your life.',
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1470&auto=format&fit=crop',
      action: '/trainers',
      btnText: 'Book Now'
    },
    {
      title: 'Memberships Made Easy',
      description: 'Buy, upgrade, or pause your gym membership tiers with a single click.',
      image: 'https://images.unsplash.com/photo-1554284126-aa88f22d8b74?q=80&w=1594&auto=format&fit=crop',
      action: '/membership',
      btnText: 'View Plans'
    },
    {
      title: 'Become a Trainer',
      description: 'Are you a pro? Apply to join our network or upgrade your account to trainer mode.',
      image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1470&auto=format&fit=crop',
      action: '/apply-trainer',
      btnText: 'Apply Now'
    }
  ]);
}
