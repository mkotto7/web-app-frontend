import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, FormsModule } from '@angular/forms';
import { AdminService } from '../../services/admin-service';
import {
  AdminGymDto,
  AdminTrainerDto,
  AdminReviewDto,
  AdminUserDto,
  TrainerApplicationDto
} from '../../interfaces/admin-interface';

@Component({
  selector: 'app-admina',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './admin-view.html',
})
export class AdminView implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly adminService = inject(AdminService);

  activeTab: 'gyms' | 'trainers' | 'users' | 'reviews' | 'applications' = 'gyms';

  pendingApplications: TrainerApplicationDto[] = [];

  adminGyms: AdminGymDto[] = [];
  adminTrainers: AdminTrainerDto[] = [];
  adminGymReviews: AdminReviewDto[] = [];
  adminTrainerReviews: AdminReviewDto[] = [];
  adminUsers: AdminUserDto[] = [];

  createGymForm: FormGroup;
  updateGymForm: FormGroup;
  createTrainerForm: FormGroup;
  updateTrainerForm: FormGroup;

  deleteGymId: number | null = null;
  deleteTrainerId: number | null = null;
  deleteGymReviewId: number | null = null;
  deleteTrainerReviewId: number | null = null;
  userIdToDelete: number | null = null;

  selectedFile: File | null = null;

  constructor() {
    this.createGymForm = this.fb.group({
      location: ['', Validators.required],
    });

    this.updateGymForm = this.fb.group({
      id: [null, Validators.required],
      location: ['', Validators.required]
    });

    this.createTrainerForm = this.fb.group({
      userId: [null, [Validators.required, Validators.min(1)]],
      specialty: ['', Validators.required]
    });

    this.updateTrainerForm = this.fb.group({
      id: [null, Validators.required],
      specialty: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.loadData();
  }

  setTab(tab: 'gyms' | 'trainers' | 'users' | 'reviews' | 'applications') {
    this.activeTab = tab;
    this.loadData();
  }

  loadData() {
    switch (this.activeTab) {
      case 'gyms':
        this.adminService.getAllAdminGyms().subscribe(data => this.adminGyms = data);
        break;
      case 'trainers':
        this.adminService.getAllAdminTrainers().subscribe(data => this.adminTrainers = data);
        break;
      case 'reviews':
        this.adminService.getAllAdminGymReviews().subscribe(data => this.adminGymReviews = data);
        this.adminService.getAllAdminTrainerReviews().subscribe(data => this.adminTrainerReviews = data);
        break;
      case 'users':
        this.adminService.getAllAdminUsers().subscribe(data => this.adminUsers = data);
        break;
      case 'applications':
        this.adminService.getPendingApplications().subscribe(data => this.pendingApplications = data);
        break;
    }
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  onCreateGym() {
    if (this.createGymForm.invalid) return;
    this.adminService.createGym(this.createGymForm.value, this.selectedFile || undefined).subscribe({
      next: () => {
        alert('Gym created successfully');
        this.createGymForm.reset();
        this.selectedFile = null;
        this.loadData();
      },
      error: err => console.error('Gym creation failed:', err)
    });
  }

  onUpdateGym() {
    if (this.updateGymForm.invalid) return;
    const { id, location } = this.updateGymForm.value;
    this.adminService.updateGym(id, { location }).subscribe({
      next: () => {
        alert(`Gym ID ${id} updated successfully.`);
        this.updateGymForm.reset();
        this.loadData(); // Refresh list
      },
      error: err => console.error('Gym update failed:', err)
    });
  }

  onDeleteGym() {
    if (!this.deleteGymId) return;
    if(confirm(`Are you sure you want to delete Gym ID ${this.deleteGymId}?`)) {
      this.adminService.deleteGym(this.deleteGymId).subscribe({
        next: () => {
          alert(`Gym ID ${this.deleteGymId} deleted.`);
          this.deleteGymId = null;
          this.loadData(); // Refresh list
        },
        error: err => console.error('Gym deletion failed:', err)
      });
    }
  }

  onCreateTrainer() {
    if (this.createTrainerForm.invalid) return;
    this.adminService.createTrainer(this.createTrainerForm.value).subscribe({
      next: () => {
        alert('Trainer created successfully');
        this.createTrainerForm.reset();
        this.loadData();
      },
      error: err => console.error('Trainer creation failed:', err)
    });
  }

  onUpdateTrainer() {
    if (this.updateTrainerForm.invalid) return;
    const { id, specialty } = this.updateTrainerForm.value;
    this.adminService.updateTrainer(id, { specialty }).subscribe({
      next: () => {
        alert(`Trainer ID ${id} updated successfully.`);
        this.updateTrainerForm.reset();
        this.loadData();
      },
      error: err => console.error('Trainer update failed:', err)
    });
  }

  onDeleteTrainer() {
    if (!this.deleteTrainerId) return;
    if(confirm(`Are you sure you want to delete Trainer ID ${this.deleteTrainerId}?`)) {
      this.adminService.deleteTrainer(this.deleteTrainerId).subscribe({
        next: () => {
          alert(`Trainer ID ${this.deleteTrainerId} deleted.`);
          this.deleteTrainerId = null;
          this.loadData();
        },
        error: err => console.error('Trainer deletion failed:', err)
      });
    }
  }

  onDeleteGymReview() {
    if (!this.deleteGymReviewId) return;
    if(confirm(`Are you sure you want to delete Gym Review ID ${this.deleteGymReviewId}?`)) {
      this.adminService.deleteGymReview(this.deleteGymReviewId).subscribe({
        next: () => {
          alert(`Gym Review ID ${this.deleteGymReviewId} deleted.`);
          this.deleteGymReviewId = null;
          this.loadData();
        },
        error: err => console.error('Gym Review deletion failed:', err)
      });
    }
  }

  onDeleteTrainerReview() {
    if (!this.deleteTrainerReviewId) return;
    if(confirm(`Are you sure you want to delete Trainer Review ID ${this.deleteTrainerReviewId}?`)) {
      this.adminService.deleteTrainerReview(this.deleteTrainerReviewId).subscribe({
        next: () => {
          alert(`Trainer Review ID ${this.deleteTrainerReviewId} deleted.`);
          this.deleteTrainerReviewId = null;
          this.loadData();
        },
        error: err => console.error('Trainer Review deletion failed:', err)
      });
    }
  }

  onDeleteUser() {
    if (!this.userIdToDelete) return;
    if(confirm(`Are you sure you want to delete User ID ${this.userIdToDelete}?`)) {
      this.adminService.deleteUser(this.userIdToDelete).subscribe({
        next: () => {
          alert(`User ID ${this.userIdToDelete} deleted.`);
          this.userIdToDelete = null;
          this.loadData();
        },
        error: err => console.error('User deletion failed:', err)
      });
    }
  }

  onApproveApplication(id: number) {
    this.adminService.approveApplication(id).subscribe({
      next: () => {
        alert('Application Approved!');
        this.loadData();
      },
      error: (err) => console.error('Approval failed', err)
    });
  }

  onRejectApplication(id: number) {
    if(!confirm('Reject this application?')) return;
    this.adminService.rejectApplication(id).subscribe({
      next: () => {
        alert('Application Rejected');
        this.loadData();
      },
      error: (err) => console.error('Rejection failed', err)
    });
  }
}
