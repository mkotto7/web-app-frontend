import { Component, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { UserService } from '../../../services/user-service';
import { UserInfo } from '../../../interfaces/user-details-interface';
import { CommonModule } from '@angular/common';

interface Tier {
  name: string;
  shortDesc: string;
  benefits: string[];
  image: string;
}

@Component({
  selector: 'app-membership',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './membership-view.html',
})
export class MembershipView implements OnInit {
  userInfo = signal<UserInfo | null>(null);
  activeTier = signal<string | null>(null);
  statusMessage = signal<{type: 'success' | 'error', text: string} | null>(null);
  isLoading = signal(false);

  tiers: Tier[] = [
    {
      name: 'Basic',
      shortDesc: 'Perfect for beginners starting.',
      benefits: ['Access to one gym', '1 month free trial'],
      image: '/images/basic_image.avif'
    },
    {
      name: 'Premium',
      shortDesc: 'For those who want more.',
      benefits: ['All Basic benefits', 'Sauna access', '3 Personal trainings a week'],
      image: '/images/premium_image.avif'
    },
    {
      name: 'Luxury',
      shortDesc: 'Luxury, for the worthy.',
      benefits: ['Unlimited access to all gyms', 'Unlimited personal trainings', 'Free electrolyte water', 'Personalized service'],
      image: '/images/luxury_image.avif'
    }
  ];

  constructor(private readonly http: HttpClient, private readonly userService: UserService) {}

  ngOnInit(): void {
    this.loadUser();
  }

  loadUser() {
    this.userService.getUser().subscribe({
      next: (user) => this.userInfo.set(user),
      error: (err) => console.error('Failed to load user', err)
    });
  }

  toggleCard(tierName: string) {
    if (this.activeTier() === tierName) {
      this.activeTier.set(null);
    } else {
      this.activeTier.set(tierName);
      this.statusMessage.set(null);
    }
  }

  subscribe(tierName: string, event: Event) {
    event.stopPropagation();

    this.isLoading.set(true);
    this.statusMessage.set(null);

    const payload = { tier: tierName };

    this.http.put('/api/users/me/memberships', payload).subscribe({
      next: () => {
        this.isLoading.set(false);
        this.statusMessage.set({ type: 'success', text: `Successfully subscribed to ${tierName}!` });
        this.loadUser();
      },
      error: () => {
        this.isLoading.set(false);
        this.statusMessage.set({ type: 'error', text: 'Something went wrong. Please try again.' });
      },
    });
  }
}









