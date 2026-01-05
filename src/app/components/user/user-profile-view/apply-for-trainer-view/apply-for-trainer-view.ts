import {Component, inject} from '@angular/core';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {TrainerApplicationService} from '../../../../services/trainer-application-service';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-apply-for-trainer-view',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: `apply-for-trainer-view.html`
})
export class ApplyForTrainerView {
  private readonly fb = inject(FormBuilder);
  private readonly trainerAppService = inject(TrainerApplicationService);
  private readonly router = inject(Router);

  isSubmitting = false;
  successMessage = '';
  errorMessage = '';

  applyForm = this.fb.group({
    specialty: ['', [Validators.required, Validators.minLength(3)]]
  });

  onSubmit() {
    if (this.applyForm.invalid) return;

    this.isSubmitting = true;
    this.errorMessage = '';

    this.trainerAppService.applyForTrainer(this.applyForm.value.specialty!)
      .subscribe({
        next: () => {
          this.successMessage = 'Application submitted! An admin will review it.';
          this.isSubmitting = false;
          this.applyForm.disable();
          setTimeout(() => this.router.navigate(['/']), 3000);
        },
        error: (err) => {
          console.error(err);
          this.isSubmitting = false;
          if (err.status === 400) {
            this.errorMessage = 'You have already applied or are already a trainer.';
          } else {
            this.errorMessage = 'Something went wrong. Please try again later.';
          }
        }
      });
  }
}
