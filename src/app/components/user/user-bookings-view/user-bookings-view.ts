import {Component, computed, inject, OnInit, signal} from '@angular/core';
import {BookingService} from '../../../services/booking-service';
import {BookingPersonalData, BookingPublicData} from '../../../interfaces/booking-interface';
import {BookingDetailsUser} from '../../booking/booking-details-user/booking-details-user';
import {Page} from '../../../interfaces/trainer-details-interface';
import {FormsModule} from '@angular/forms';
import {TitleCasePipe} from '@angular/common';
import {BookingDetailsUserGeneral} from '../../booking/booking-details-user-general/booking-details-user-general';

@Component({
  selector: 'app-user-bookings-view',
  standalone: true,
  imports: [
    BookingDetailsUser,
    FormsModule,
    TitleCasePipe,
    BookingDetailsUserGeneral
  ],
  templateUrl: './user-bookings-view.html',
})
export class UserBookingsView implements OnInit {

  private readonly bookingService = inject(BookingService);

  bookings = signal<BookingPersonalData[]>([]);
  isLoading = signal(true);

  publicBookings = signal<BookingPublicData[]>([]);
  isLoadingPublic = signal(false);
  hasNextPage = signal(false);
  hasPreviousPage = signal(false);
  totalPages = signal(0);
  currentPage = signal(0);

  searchQuery = '';
  pageSize = 5;

  readonly SEARCH_TYPES = {
    trainerName: 'Name',
    type: 'Type'
  } as const;

  searchType = signal<keyof typeof this.SEARCH_TYPES>('trainerName');

  searchTypeLabel = computed(() =>
    this.SEARCH_TYPES[this.searchType()]
  );

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.bookingService.getUserBookings().subscribe({
      next: (data) => {
        this.bookings.set(data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  onRemoval(id: number) {
    this.bookings.update(list => list.filter(b => b.id !== id));
  }

  toggleSearchType() {
    this.searchType.update(v =>
      v === 'trainerName' ? 'type' : 'trainerName'
    );
  }

  onSearchPublicBookings(page: number = 0) {
    if (!this.searchQuery.trim()) return;

    this.isLoadingPublic.set(true);
    this.currentPage.set(page);

    const trainerName =
      this.searchType() === 'trainerName' ? this.searchQuery : '';

    const type =
      this.searchType() === 'type' ? this.searchQuery : '';

    this.bookingService
      .getBookings(trainerName, type, page, this.pageSize)
      .subscribe({
        next: (pageData: Page<BookingPublicData>) => {
          this.publicBookings.set(pageData.content ?? []);

          this.hasNextPage.set(!pageData.last);
          this.hasPreviousPage.set(!pageData.first);
          this.totalPages.set(pageData.totalPages);

          this.isLoadingPublic.set(false);
        },
        error: () => this.isLoadingPublic.set(false)
      });
  }

  onRemovalPublic(id: number) {
    this.publicBookings.update(list => list.filter(b => b.id !== id));
  }
}
