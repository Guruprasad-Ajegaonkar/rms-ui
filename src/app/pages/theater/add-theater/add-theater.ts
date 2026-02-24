import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TheaterService } from '../../../services/theater';
import { ScreenService } from '../../../services/screen';

@Component({
  selector: 'app-add-theater',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-theater.html',
  styleUrls: ['./add-theater.css']
})
export class AddTheaterComponent {

  theaterForm!: FormGroup;
  isSubmitting = false;

  toastMessage = '';
  toastType: 'success' | 'error' | '' = '';


  constructor(
    private fb: FormBuilder,
    private theaterService: TheaterService,
    private screenService: ScreenService
  ) {
    this.createForm();
  }

  createForm() {
    this.theaterForm = this.fb.group({
      name: ['', Validators.required],
      city: ['', Validators.required],
      address: ['', Validators.required],
      screens: this.fb.array([])
    });

    this.addScreen(); // At least one screen
  }

  get screens(): FormArray {
    return this.theaterForm.get('screens') as FormArray;
  }

  addScreen() {
    this.screens.push(
      this.fb.group({
        screenName: ['', Validators.required],
        totalSeats: [null, [Validators.required, Validators.min(1)]]
      })
    );
  }

  removeScreen(index: number) {
    this.screens.removeAt(index);
  }

  submit() {
    if (this.theaterForm.invalid) {
      this.theaterForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;

    const theaterPayload = {
      name: this.theaterForm.value.name,
      city: this.theaterForm.value.city,
      address: this.theaterForm.value.address
    };

    // 1️⃣ Save Theater
    this.theaterService.saveTheater(theaterPayload).subscribe({
      next: (theater) => {
        const theaterId = theater.theaterId;

        // 2️⃣ Save Screens
        const screenRequests = this.theaterForm.value.screens.map((screen: any) => ({
          theaterId,
          screenName: screen.screenName,
          totalSeats: screen.totalSeats
        }));

        this.screenService.saveScreens(screenRequests).subscribe({
          next: () => {
            this.showSuccess('Theater and Screens saved successfully');
            this.theaterForm.reset();
            this.screens.clear();
            this.addScreen();
            this.isSubmitting = false;
          },
          error: () => {
           this.showError('Failed to save screens');
            this.isSubmitting = false;
          }
        });
      },
      error: () => {
        this.showError('Failed to save theater')
        this.isSubmitting = false;
      }
    });
  }

  // alerts
  showSuccess(message: string) {
    this.toastMessage = message;
    this.toastType = 'success';
    setTimeout(() => this.clearToast(), 3000);
  }

  showError(message: string) {
    this.toastMessage = message;
    this.toastType = 'error';
    setTimeout(() => this.clearToast(), 3000);
  }

  clearToast() {
    this.toastMessage = '';
    this.toastType = '';
  }

}
