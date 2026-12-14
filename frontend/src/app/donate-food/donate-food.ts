
import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-donate-food',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './donate-food.html',
  styleUrl: './donate-food.css'
})
export class DonateFood {

  donation = {
    foodName: '',
    category: '',
    quantity: '',
    description: '',
    pickupAddress: '',
    expiryDate: ''
  };

  message = '';
  errorMessage = '';
  isLoading = false;

  private apiUrl = 'http://localhost:8080/api/donations';

  constructor(
  private http: HttpClient,
  private cdr: ChangeDetectorRef
) {}

  submitDonation() {

    this.message = '';
    this.errorMessage = '';

    const donorId = localStorage.getItem('userId');

    if (!donorId) {
      this.errorMessage = 'Please login before donating food.';
      return;
    }

    const donationData = {
      ...this.donation,
      donorId: Number(donorId)
    };

    this.isLoading = true;

    this.http.post<any>(this.apiUrl, donationData).subscribe({
      next: (response) => {
  this.isLoading = false;

  this.message = 'Food donation submitted successfully!';
  this.errorMessage = '';

  console.log('Donation saved:', response);

  this.donation = {
    foodName: '',
    category: '',
    quantity: '',
    description: '',
    pickupAddress: '',
    expiryDate: ''
  };

  this.cdr.detectChanges();
},

error: (error) => {
  this.isLoading = false;

  this.errorMessage = 'Unable to submit donation. Please try again.';

  console.error('Donation error:', error);

  this.cdr.detectChanges();
}

    });
  }
}